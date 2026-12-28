import { getSessionRole, readJsonBody, sendJson } from "../_auth.js";
import {
  MAX_GROUPS,
  MAX_PLAYERS,
  MAX_TEAMS,
  PRESET_PAIRINGS,
  createDefaultState,
  createGroup,
  generateCustomMatches,
  makeEmptyMatch,
  sanitizeMatch,
  sanitizePlayers,
  sanitizeTeam,
  updateState
} from "../_store.js";

function sanitizeMeta(raw, fallback) {
  return {
    teamA: String(raw?.teamA ?? fallback.teamA).trim().slice(0, 40) || "Mannschaft A",
    teamB: String(raw?.teamB ?? fallback.teamB).trim().slice(0, 40) || "Mannschaft B",
    date: String(raw?.date ?? fallback.date).slice(0, 20),
    time: String(raw?.time ?? fallback.time).slice(0, 50),
    location: String(raw?.location ?? fallback.location).slice(0, 60),
    klasse: String(raw?.klasse ?? fallback.klasse).slice(0, 30),
    staffel: String(raw?.staffel ?? fallback.staffel).slice(0, 20)
  };
}

function sanitizeRules(raw, fallback) {
  const next = {
    setsToWin: Number(raw?.setsToWin ?? fallback.setsToWin) === 1 ? 1 : 2,
    target: Math.max(5, Math.min(21, Number(raw?.target ?? fallback.target) || 11)),
    winBy: Math.max(1, Math.min(5, Number(raw?.winBy ?? fallback.winBy) || 2)),
    maxPoints: Math.max(5, Math.min(30, Number(raw?.maxPoints ?? fallback.maxPoints) || 15)),
    strict: (raw?.strict ?? fallback.strict) !== false
  };
  if (next.maxPoints < next.target) next.maxPoints = next.target;
  return next;
}

function reindexMatchesByCourt(matches, preset, courtCount, courtStart) {
  const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
  const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
  if (preset === "liga4" || preset === "freundschaft6") {
    const base = PRESET_PAIRINGS[preset];
    return base.map((p, idx) => {
      const prev = matches?.[idx];
      const baseRound = Math.floor(idx / cc) + 1;
      const baseCourt = cs + (idx % cc);
      if (prev) return sanitizeMatch({ ...prev, round: baseRound, court: baseCourt, a: [p[0], p[1]], b: [p[2], p[3]] }, idx + 1);
      return makeEmptyMatch(idx + 1, baseRound, baseCourt, [p[0], p[1]], [p[2], p[3]]);
    });
  }
  return (matches || []).map((m, idx) =>
    sanitizeMatch({ ...m, round: Math.floor(idx / cc) + 1, court: cs + (idx % cc) }, idx + 1, m)
  );
}

function clonePlayers(players) {
  return sanitizePlayers((players || []).map((p) => ({ ...p })));
}

function shortClubLabel(name) {
  const clean = String(name || "").trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2 && /^(SG|WSV|TV|TC|TSV|VfL|VfB|FC|SV|SC|BSV|DJK|MTV|TuS|TG|SSV|FSV|SKG|PSV|USC|ASC|BC|RV|EV)$/i.test(parts[0])) {
    return parts.slice(1).join(" ");
  }
  return clean;
}

export default async function handler(req, res) {
  if ((req.method || "GET").toUpperCase() !== "PUT") {
    return sendJson(res, 405, { error: "Method not allowed" });
  }

  const role = getSessionRole(req);
  if (!role) return sendJson(res, 401, { error: "Authentication required" });
  if (role !== "admin") return sendJson(res, 403, { error: "Only Admin role can modify roster and settings" });

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: "Invalid JSON body" });
  }

  const base = createDefaultState();

  let saved;
  try {
    saved = await updateState((current) => {
      if (body.action === "resetScores") {
        return {
          ...current,
          groups: current.groups.map((g) => ({
            ...g,
            matches: g.matches.map((m) => makeEmptyMatch(m.id, m.round, m.court, m.a, m.b))
          }))
        };
      }
      if (body.action === "resetAll") return { ...base };

      const nextShowDupr = body.showDupr !== undefined ? Boolean(body.showDupr) : current.showDupr !== false;
      let nextTeams = current.teams.slice();
      let nextGroups = current.groups.slice();
      const nextMeta = body.meta && typeof body.meta === "object" ? sanitizeMeta(body.meta, current.meta) : { ...current.meta };
      const nextRules = body.rules && typeof body.rules === "object" ? sanitizeRules(body.rules, current.rules) : current.rules;

      const findTeam = (id) => nextTeams.find((tm) => tm.id === id) || nextTeams[0];

      // Add a new club/guest team
      if (body.action === "addTeam") {
        if (nextTeams.length >= MAX_TEAMS) return current;
        const used = new Set(nextTeams.map((tm) => tm.id));
        let n = nextTeams.length + 1;
        while (used.has(`t${n}`)) n++;
        const name = String(body.name || `Gastteam ${nextTeams.length}`).trim().slice(0, 40) || `Gastteam ${nextTeams.length}`;
        nextTeams.push(sanitizeTeam({ id: `t${n}`, name }, `t${n}`, name));
        return { ...current, teams: nextTeams };
      }

      // Remove a team (must keep >= 2 teams; reassign dangling group refs)
      if (body.action === "removeTeam" && body.teamId) {
        if (nextTeams.length <= 2) return current;
        const targetId = String(body.teamId);
        nextTeams = nextTeams.filter((tm) => tm.id !== targetId);
        const keepA = nextTeams[0].id;
        const keepB = nextTeams[1].id;
        nextGroups = nextGroups.filter((g) => !(g.teamAId === targetId || g.teamBId === targetId));
        if (!nextGroups.length) {
          nextGroups = [createGroup({ id: "g1", name: "Gruppe A", teamAId: keepA, teamBId: keepB, playersA: clonePlayers(nextTeams[0].players), playersB: clonePlayers(nextTeams[1].players) })];
        }
        nextMeta.teamA = nextTeams[0].name;
        nextMeta.teamB = nextTeams[1].name;
        return { ...current, meta: nextMeta, teams: nextTeams, groups: nextGroups };
      }

      // Generate Round-Robin ties across all teams (Alle gegen Alle)
      if (body.action === "generateRoundRobin") {
        if (nextTeams.length < 2) return current;
        const preset = ["liga4", "freundschaft6", "custom"].includes(body.preset) ? body.preset : "liga4";
        const courtCount = Math.max(1, Math.min(6, Number(body.courtCount) || 2));
        const built = [];
        let gid = 1;
        let pairIdx = 0;
        for (let i = 0; i < nextTeams.length; i++) {
          for (let j = i + 1; j < nextTeams.length; j++) {
            if (built.length >= MAX_GROUPS) break;
            const tA = nextTeams[i];
            const tB = nextTeams[j];
            const courtStart = 1 + (pairIdx % 2) * courtCount; // wave courts neatly (e.g. C1-2, C3-4, C1-2)
            const name = `${shortClubLabel(tA.name)} vs ${shortClubLabel(tB.name)}`.slice(0, 36);
            built.push(createGroup({
              id: `g${gid++}`,
              name,
              teamAId: tA.id,
              teamBId: tB.id,
              preset,
              courtCount,
              courtStart: nextTeams.length <= 2 ? 1 : courtStart,
              playersA: clonePlayers(tA.players),
              playersB: clonePlayers(tB.players)
            }));
            pairIdx++;
          }
        }
        nextMeta.teamA = nextTeams[0].name;
        nextMeta.teamB = nextTeams[1].name;
        return { ...current, meta: nextMeta, teams: nextTeams, groups: built };
      }

      if (body.action === "addGroup") {
        if (nextGroups.length >= MAX_GROUPS) return current;
        const last = nextGroups[nextGroups.length - 1];
        const nextCourtStart = last ? Math.min(6, last.courtStart + last.courtCount) : 1;
        const preset = ["liga4", "freundschaft6", "custom"].includes(body.preset) ? body.preset : "liga4";
        const usedIds = new Set(nextGroups.map((g) => g.id));
        let n = nextGroups.length + 1;
        while (usedIds.has(`g${n}`)) n++;
        const letter = String.fromCharCode(65 + nextGroups.length);
        const tAId = nextTeams.some((tm) => tm.id === body.teamAId) ? body.teamAId : nextTeams[0].id;
        const tBId = nextTeams.some((tm) => tm.id === body.teamBId) ? body.teamBId : (nextTeams[1]?.id || nextTeams[0].id);
        const tA = findTeam(tAId);
        const tB = findTeam(tBId);
        nextGroups.push(createGroup({
          id: `g${n}`,
          name: body.name || `Gruppe ${letter}`,
          teamAId: tA.id,
          teamBId: tB.id,
          preset,
          courtCount: Math.max(1, Math.min(6, Number(body.courtCount) || 2)),
          courtStart: nextCourtStart,
          playerCountA: Number(body.playerCountA) || (preset === "freundschaft6" ? 6 : 4),
          playerCountB: Number(body.playerCountB) || (preset === "freundschaft6" ? 6 : 4),
          matchesPerPlayer: Number(body.matchesPerPlayer) || 3,
          playersA: clonePlayers(tA.players),
          playersB: clonePlayers(tB.players)
        }));
        return { ...current, showDupr: nextShowDupr, meta: nextMeta, rules: nextRules, groups: nextGroups };
      }

      if (body.action === "removeGroup" && body.groupId) {
        if (nextGroups.length <= 1) return current;
        nextGroups = nextGroups.filter((g) => g.id !== String(body.groupId));
        return { ...current, groups: nextGroups };
      }

      if (body.action === "regenerateMatches" && body.groupId) {
        const gIdx = nextGroups.findIndex((g) => g.id === String(body.groupId));
        if (gIdx === -1) return current;
        const g = nextGroups[gIdx];
        const rebuilt = g.preset === "custom"
          ? generateCustomMatches({
              playerCountA: g.playerCountA, playerCountB: g.playerCountB,
              courtCount: g.courtCount, courtStart: g.courtStart,
              matchesPerPlayer: g.matchesPerPlayer, playersA: g.playersA, playersB: g.playersB
            })
          : reindexMatchesByCourt([], g.preset, g.courtCount, g.courtStart);
        nextGroups[gIdx] = { ...g, matches: rebuilt };
        return { ...current, groups: nextGroups };
      }

      if (body.action === "updatePairing" && body.groupId && body.matchId) {
        const gIdx = nextGroups.findIndex((g) => g.id === String(body.groupId));
        if (gIdx === -1) return current;
        const g = nextGroups[gIdx];
        const mIdx = g.matches.findIndex((m) => m.id === Number(body.matchId));
        if (mIdx === -1) return current;
        const existing = g.matches[mIdx];
        const maxA = g.playerCountA || MAX_PLAYERS;
        const maxB = g.playerCountB || MAX_PLAYERS;
        const a1 = Math.max(1, Math.min(maxA, Number(body.a?.[0]) || existing.a[0]));
        const a2 = Math.max(1, Math.min(maxA, Number(body.a?.[1]) || existing.a[1]));
        const b1 = Math.max(1, Math.min(maxB, Number(body.b?.[0]) || existing.b[0]));
        const b2 = Math.max(1, Math.min(maxB, Number(body.b?.[1]) || existing.b[1]));
        if (a1 === a2 || b1 === b2) {
          const err = new Error("Duplicate player in same pair");
          err.statusCode = 400;
          throw err;
        }
        const nextMatches = g.matches.slice();
        nextMatches[mIdx] = { ...existing, a: [a1, a2], b: [b1, b2], court: Math.max(1, Math.min(12, Number(body.court) || existing.court)), round: Math.max(1, Math.min(24, Number(body.round) || existing.round)) };
        nextGroups[gIdx] = { ...g, matches: nextMatches };
        return { ...current, groups: nextGroups };
      }

      // Full save: teams[] + groups[]
      if (Array.isArray(body.teams) && body.teams.length >= 2) {
        nextTeams = body.teams.slice(0, MAX_TEAMS).map((tm, idx) => {
          const prev = current.teams.find((x) => x.id === tm.id);
          return sanitizeTeam({ id: tm.id || prev?.id || `t${idx + 1}`, name: tm.name ?? prev?.name, players: tm.players ?? prev?.players }, `t${idx + 1}`, `Team ${idx + 1}`);
        });
      } else if (body.meta) {
        // Keep teams[0]/teams[1] names synced with 2-team meta inputs
        if (nextTeams[0]) nextTeams[0] = { ...nextTeams[0], name: nextMeta.teamA };
        if (nextTeams[1]) nextTeams[1] = { ...nextTeams[1], name: nextMeta.teamB };
      }
      const validTeamIds = new Set(nextTeams.map((tm) => tm.id));
      nextMeta.teamA = nextTeams[0].name;
      nextMeta.teamB = nextTeams[1]?.name || nextMeta.teamB;

      if (Array.isArray(body.groups) && body.groups.length > 0) {
        nextGroups = body.groups.slice(0, MAX_GROUPS).map((incoming, idx) => {
          const prev = current.groups.find((g) => g.id === incoming.id) || current.groups[idx] || null;
          const safePreset = ["liga4", "freundschaft6", "custom"].includes(incoming.preset) ? incoming.preset : (prev?.preset || "liga4");
          const teamAId = validTeamIds.has(incoming.teamAId) ? incoming.teamAId : (validTeamIds.has(prev?.teamAId) ? prev.teamAId : nextTeams[0].id);
          const teamBId = validTeamIds.has(incoming.teamBId) ? incoming.teamBId : (validTeamIds.has(prev?.teamBId) ? prev.teamBId : (nextTeams[1]?.id || nextTeams[0].id));
          const courtCount = Math.max(1, Math.min(6, Number(incoming.courtCount ?? prev?.courtCount) || 2));
          const courtStart = Math.max(1, Math.min(12, Number(incoming.courtStart ?? prev?.courtStart) || (idx * 2 + 1)));
          const nA = safePreset === "liga4" ? 4 : safePreset === "freundschaft6" ? 6 : Math.max(2, Math.min(MAX_PLAYERS, Number(incoming.playerCountA ?? prev?.playerCountA) || 4));
          const nB = safePreset === "liga4" ? 4 : safePreset === "freundschaft6" ? 6 : Math.max(2, Math.min(MAX_PLAYERS, Number(incoming.playerCountB ?? prev?.playerCountB) || 4));
          const mpp = Math.max(1, Math.min(6, Number(incoming.matchesPerPlayer ?? prev?.matchesPerPlayer) || 3));
          const playersA = sanitizePlayers(incoming.playersA, prev?.playersA || []);
          const playersB = sanitizePlayers(incoming.playersB, prev?.playersB || []);

          let matches = prev ? prev.matches : [];
          if (incoming.regenerate || !prev || prev.preset !== safePreset) {
            matches = safePreset === "custom"
              ? generateCustomMatches({ playerCountA: nA, playerCountB: nB, courtCount, courtStart, matchesPerPlayer: mpp, playersA, playersB })
              : reindexMatchesByCourt(prev && prev.preset === safePreset ? prev.matches : [], safePreset, courtCount, courtStart);
          } else if (Array.isArray(incoming.matches) && incoming.matches.length) {
            matches = incoming.matches.slice(0, 24).map((m, mi) => {
              const live = prev.matches.find((lm) => lm.id === Number(m.id)) || prev.matches[mi];
              return sanitizeMatch({ ...(live || {}), a: m.a || live?.a, b: m.b || live?.b, round: m.round || live?.round, court: m.court || live?.court }, mi + 1, live);
            });
          } else if (prev.courtCount !== courtCount || prev.courtStart !== courtStart) {
            matches = reindexMatchesByCourt(prev.matches, safePreset, courtCount, courtStart);
          }

          return createGroup({
            id: incoming.id || prev?.id || `g${idx + 1}`,
            name: incoming.name || prev?.name || `Gruppe ${String.fromCharCode(65 + idx)}`,
            teamAId, teamBId, preset: safePreset,
            courtCount, courtStart, playerCountA: nA, playerCountB: nB, matchesPerPlayer: mpp,
            playersA, playersB, matches, notes: prev?.notes ?? ""
          });
        });

        // Also update club master roster templates from the edited group if provided
        if (body.syncTeamRosterGroupId) {
          const srcG = nextGroups.find((g) => g.id === body.syncTeamRosterGroupId);
          if (srcG) {
            const iA = nextTeams.findIndex((tm) => tm.id === srcG.teamAId);
            const iB = nextTeams.findIndex((tm) => tm.id === srcG.teamBId);
            if (iA !== -1) nextTeams[iA] = { ...nextTeams[iA], players: clonePlayers(srcG.playersA) };
            if (iB !== -1) nextTeams[iB] = { ...nextTeams[iB], players: clonePlayers(srcG.playersB) };
          }
        }
      }

      return { ...current, showDupr: nextShowDupr, meta: nextMeta, rules: nextRules, teams: nextTeams, groups: nextGroups };
    });
  } catch (err) {
    return sendJson(res, err.statusCode || 500, { error: err.message || "Update failed" });
  }

  return sendJson(res, 200, { ok: true, state: saved });
}
