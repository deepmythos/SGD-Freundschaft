(() => {
  "use strict";

  const STORAGE_KEY = "sgd-freundschaft-ui-prefs-v1";
  const POLL_MS = 6000;
  const MAX_PLAYERS = 12;
  const MAX_GROUPS = 12;
  const MAX_TEAMS = 8;
  const MAX_MATCHES_PER_GROUP = 24;

  const PRESET_PAIRINGS = {
    liga4: [
      [1, 3, 1, 3],
      [2, 4, 2, 4],
      [1, 4, 2, 3],
      [2, 3, 1, 4],
      [3, 4, 3, 4],
      [1, 2, 1, 2]
    ],
    freundschaft6: [
      [1, 2, 1, 2],
      [3, 4, 3, 4],
      [5, 6, 5, 6],
      [1, 3, 1, 3],
      [2, 5, 2, 5],
      [4, 6, 4, 6]
    ]
  };

  const I18N = {
    de: {
      tabMatches: "Spiele",
      tabLineup: "Aufstellung",
      tabProtocol: "Ergebnisse",
      printBtn: "Drucken",
      loginBtn: "Login",
      logoutBtn: "Logout",
      roleScorer: "Ghi điểm",
      roleAdmin: "Admin",
      authTitle: "Anmelden",
      authSubmit: "Anmelden",
      passwordLabel: "Passwort",
      authWrongPw: "Falsches Passwort.",
      authNotConfigured: "Passwort für diese Rolle fehlt in .env.",
      authRateLimited: "Zu viele Fehlversuche. Bitte kurz warten.",
      authNetworkErr: "Server nicht erreichbar (node server.mjs starten).",
      saveAdminBtn: "Speichern",
      adminOnlyNotice: "Nur Admin kann Spielernamen, DUPR, Format und Regeln bearbeiten.",
      scorerOnlyToast: "Nur die Rolle Ghi điểm darf Ergebnisse eintragen.",
      adminSavedToast: "Aufstellung & Gruppen gespeichert",
      filterAll: "Alle",
      groupAll: "Gesamt",
      groupsTitle: "Gruppen & Courts",
      teamsAndGroupsTitle: "Teams & Gruppen",
      addTeamBtn: "+ Team",
      addGroupBtn: "+ Begegnung",
      removeGroupBtn: "Begegnung löschen",
      rrLabel: "Mehrere Gastteams:",
      generateRrBtn: "Alle gegen Alle erzeugen",
      confirmRoundRobin: "Alle Begegnungen (Alle gegen Alle) neu erzeugen?",
      confirmRemoveTeam: "Team löschen? Begegnungen mit diesem Team werden entfernt.",
      clubStandingsTitle: "Vereinstabelle",
      standingsRuleHint: "Sieg 2 Pkt. · Remis 1 Pkt. · Spiele, Sätze, Bälle",
      colTiePlayed: "Beg.",
      colPts: "Pkt.",
      confirmRemoveGroup: "Diese Gruppe wirklich löschen?",
      splitDuprLabel: "Nach DUPR aufteilen:",
      splitTopBtn: "Leistung (Top/Bottom)",
      splitSnakeBtn: "Ausgeglichen (Snake)",
      toastSplitDone: "Spieler nach DUPR aufgeteilt (Speichern nicht vergessen)",
      toastMovedPlayer: "Spieler verschoben (Speichern nicht vergessen)",
      groupNameLabel: "Gruppenname",
      courtCountLabel: "Anzahl Courts",
      courtStartLabel: "Start-Court",
      playerCountALabel: "Spieler A",
      playerCountBLabel: "Spieler B",
      mppLabel: "Spiele / Spieler",
      regenerateBtn: "Spielplan neu erzeugen",
      confirmRegenerate: "Spielplan dieser Gruppe neu erzeugen? Vorhandene Ergebnisse in dieser Gruppe werden gelöscht.",
      toastRegenerated: "Neuer Spielplan erstellt",
      toastRemoteUpdated: "Live-Stand aktualisiert",
      pairingEditHint: "Ersatzspieler direkt pro Spiel wählbar",
      colAct: "Aktiv",
      roundLabel: "Runde",
      statMatches: "Spiele",
      statSets: "Sätze",
      statPoints: "Bälle",
      statWinner: "Stand",
      venueLabel: "Austragungsort",
      stateOpen: "Offen",
      stateLive: "Live",
      stateDone: "Beendet",
      matchesHeading: "Spielplan",
      nextOpenBtn: "Nächstes Spiel",
      lineupHeading: "Aufstellung & DUPR",
      lineupHint: "Namen, Gruppen, Courts und DUPR werden vom Admin gepflegt.",
      swapTeams: "A/B tauschen",
      presetTitle: "Spielformat",
      presetFriendly: "6 Spieler",
      presetLiga: "4 Spieler",
      presetCustom: "Flexibel (Auto)",
      allowSixLabel: "6 Spieler-Modus anzeigen",
      showDuprLabel: "DUPR-Punkte anzeigen",
      teamALabel: "Mannschaft A",
      teamBLabel: "Mannschaft B",
      dateLabel: "Datum",
      timeLabel: "Uhrzeit",
      locationLabel: "Ort",
      clearNames: "Leeren",
      rulesTitle: "Spielmodus",
      ruleSetsLabel: "Gewinnsätze",
      ruleTargetLabel: "Zielpunkte",
      ruleWinByLabel: "Vorsprung",
      ruleMaxLabel: "Maximal",
      ruleStrictLabel: "Punktregel streng prüfen (bei Cap reicht 1 Punkt Vorsprung)",
      pairingPreviewTitle: "Paarungsübersicht",
      protocolHeading: "Ergebnisse",
      protocolHint: "Gesamtwertung, Spielerbilanz mit DUPR und A4-Druckbogen.",
      summaryTableTitle: "Spielübersicht",
      playerStatsTitle: "Spielerbilanz",
      noteTitle: "Bemerkung",
      statusScheduled: "Offen",
      statusLive: "Läuft",
      statusFinal: "Beendet",
      matchNoteLabel: "Notiz",
      clearMatch: "Löschen",
      cancel: "Abbrechen",
      save: "Speichern",
      undo: "Rückgängig",
      matchLabel: "Spiel",
      setLabel: "Satz",
      playerFallback: "Spieler",
      tieLabel: "Unentschieden",
      leadsSuffix: "führt",
      winnerPrefix: "Sieger",
      noDataYet: "Noch offen",
      tapToScore: "Ergebnis eintragen",
      ruleSummaryBo3: "Best of 3 (2 Gewinnsätze) · bis {t} (+{w}), max. {m}. Bei {capMinus}:{capMinus} nächster Punkt.",
      ruleSummaryBo1: "1 Satz · bis {t} (+{w}), max. {m}. Bei {capMinus}:{capMinus} nächster Punkt.",
      valInt: "Nur ganze Zahlen ab 0 erlaubt.",
      valHalf: "Bitte beide Punktzahlen eingeben.",
      valNoDraw: "Unentschieden ist in einem Satz nicht erlaubt.",
      valBelowTarget: "Zielpunktzahl {t} noch nicht erreicht.",
      valOverMax: "Maximal {m} Punkte erlaubt.",
      valNeedMargin: "Sieg mit mindestens {w} Punkten Abstand nötig.",
      valExactMargin: "Ab {t} Punkten exakt {w} Punkte Abstand nötig.",
      valCapAllowed: "Bei {m} Punkten ist {m}:{l1} oder {m}:{l2} gültig.",
      valSetOk: "Gültig: {team} gewinnt {set} ({a}:{b}).",
      valSetLive: "Zwischenstand {set}: {a}:{b}.",
      valMatchDecided: "Entschieden nach 2 Sätzen ({sa}:{sb}). Satz 3 optional.",
      toastSaved: "Spiel {id} gespeichert ({sa}:{sb})",
      toastCleared: "Spiel {id} gelöscht",
      toastUndone: "Änderung rückgängig gemacht",
      toastSwappedTeams: "Mannschaft A und B getauscht (Speichern nicht vergessen)",
      toastLoggedIn: "Angemeldet als {role}",
      toastLoggedOut: "Abgemeldet",
      confirmClearNames: "Alle Spielernamen dieser Mannschaft leeren?",
      colNo: "#",
      colCourt: "Court",
      colSets: "Sätze",
      colGames: "Spiele",
      colSum: "Summe",
      colPlayer: "Spieler",
      colDiff: "Diff.",
      printBallsLabel: "Bälle",
      dupPairToast: "Ein Spieler kann nicht zweimal im selben Doppel stehen.",
      shareTitle: "App teilen",
      copyLinkBtn: "Kopieren",
      linkCopiedToast: "Link kopiert",
      copyFailedToast: "Kopieren fehlgeschlagen",
      versionLabel: "Version",
      updateAvailable: "Neue Version verfügbar",
      updateBtn: "Aktualisieren",
      qrLogoAria: "QR-Code und App-Version anzeigen"
    },
    vi: {
      tabMatches: "Trận đấu",
      tabLineup: "Đội hình",
      tabProtocol: "Kết quả",
      printBtn: "In A4",
      loginBtn: "Login",
      logoutBtn: "Logout",
      roleScorer: "Ghi điểm",
      roleAdmin: "Admin",
      authTitle: "Đăng nhập",
      authSubmit: "Đăng nhập",
      passwordLabel: "Mật khẩu",
      authWrongPw: "Sai mật khẩu.",
      authNotConfigured: "Chưa cấu hình mật khẩu trong .env.",
      authRateLimited: "Nhập sai quá nhiều lần. Vui lòng đợi.",
      authNetworkErr: "Không kết nối được server.",
      saveAdminBtn: "Lưu",
      adminOnlyNotice: "Chỉ Admin mới chỉnh sửa được đội hình, DUPR, bảng và luật.",
      scorerOnlyToast: "Chỉ vai trò Ghi điểm mới được nhập tỷ số.",
      adminSavedToast: "Đã lưu đội hình & bảng đấu",
      filterAll: "Tất cả",
      groupAll: "Tổng hợp",
      groupsTitle: "Bảng đấu & Sân",
      teamsAndGroupsTitle: "Đội bóng & Bảng đấu",
      addTeamBtn: "+ Thêm đội",
      addGroupBtn: "+ Cặp đấu",
      removeGroupBtn: "Xóa cặp đấu",
      rrLabel: "Nhiều đội Gast:",
      generateRrBtn: "Tạo lịch vòng tròn (Alle gegen Alle)",
      confirmRoundRobin: "Tạo lại toàn bộ các cặp đấu vòng tròn?",
      confirmRemoveTeam: "Xóa đội này? Các cặp đấu có đội này sẽ bị gỡ bỏ.",
      clubStandingsTitle: "Bảng xếp hạng đội",
      standingsRuleHint: "Thắng 2đ · Hòa 1đ · Trận, Set, Điểm",
      colTiePlayed: "Lượt",
      colPts: "Điểm",
      confirmRemoveGroup: "Chắc chắn xóa bảng đấu này?",
      splitDuprLabel: "Chia theo DUPR:",
      splitTopBtn: "Theo trình độ (Top/Bottom)",
      splitSnakeBtn: "Cân bằng (Snake)",
      toastSplitDone: "Đã chia VĐV theo DUPR (bấm Lưu)",
      toastMovedPlayer: "Đã chuyển VĐV sang bảng khác (bấm Lưu)",
      groupNameLabel: "Tên bảng",
      courtCountLabel: "Số sân",
      courtStartLabel: "Sân bắt đầu",
      playerCountALabel: "Số VĐV A",
      playerCountBLabel: "Số VĐV B",
      mppLabel: "Trận / VĐV",
      regenerateBtn: "Tạo lại lịch đấu",
      confirmRegenerate: "Tạo lại lịch đấu cho bảng này? Tỷ số đã nhập trong bảng này sẽ bị xóa.",
      toastRegenerated: "Đã tạo lịch đấu mới",
      toastRemoteUpdated: "Đã cập nhật tỷ số mới",
      pairingEditHint: "Đổi VĐV dự bị trực tiếp theo từng trận",
      colAct: "Đấu",
      roundLabel: "Vòng",
      statMatches: "Trận",
      statSets: "Set",
      statPoints: "Điểm",
      statWinner: "Tình trạng",
      venueLabel: "Địa điểm",
      stateOpen: "Chưa đấu",
      stateLive: "Đang đấu",
      stateDone: "Hoàn tất",
      matchesHeading: "Lịch đấu",
      nextOpenBtn: "Trận tiếp theo",
      lineupHeading: "Đội hình & DUPR",
      lineupHint: "Admin quản lý tên VĐV, chia bảng, sân đấu và điểm DUPR.",
      swapTeams: "Đổi A/B",
      presetTitle: "Thể thức",
      presetFriendly: "6 VĐV",
      presetLiga: "4 VĐV",
      presetCustom: "Linh hoạt (Auto)",
      allowSixLabel: "Hiển thị chế độ 6 VĐV",
      showDuprLabel: "Hiển thị điểm DUPR",
      teamALabel: "Đội A",
      teamBLabel: "Đội B",
      dateLabel: "Ngày",
      timeLabel: "Giờ đấu",
      locationLabel: "Địa điểm",
      clearNames: "Xóa tên",
      rulesTitle: "Luật tính điểm",
      ruleSetsLabel: "Số set thắng",
      ruleTargetLabel: "Điểm đích",
      ruleWinByLabel: "Cách biệt",
      ruleMaxLabel: "Tối đa",
      ruleStrictLabel: "Kiểm tra chặt luật (mốc tối đa chỉ cần hơn 1 điểm)",
      pairingPreviewTitle: "Danh sách cặp đấu",
      protocolHeading: "Kết quả",
      protocolHint: "Tổng điểm, thống kê VĐV kèm DUPR và bản in A4.",
      summaryTableTitle: "Tổng hợp trận đấu",
      playerStatsTitle: "Thống kê VĐV",
      noteTitle: "Ghi chú",
      statusScheduled: "Chưa đấu",
      statusLive: "Đang đấu",
      statusFinal: "Xong",
      matchNoteLabel: "Ghi chú trận",
      clearMatch: "Xóa điểm",
      cancel: "Hủy",
      save: "Lưu",
      undo: "Hoàn tác",
      matchLabel: "Trận",
      setLabel: "Set",
      playerFallback: "VĐV",
      tieLabel: "Hòa",
      leadsSuffix: "đang dẫn",
      winnerPrefix: "Thắng",
      noDataYet: "Chưa có điểm",
      tapToScore: "Nhập điểm",
      ruleSummaryBo3: "Best of 3 (thắng 2 set) · chạm {t} (+{w}), tối đa {m}. Hòa {capMinus}:{capMinus} đánh điểm quyết định.",
      ruleSummaryBo1: "1 set · chạm {t} (+{w}), tối đa {m}. Hòa {capMinus}:{capMinus} đánh điểm quyết định.",
      valInt: "Chỉ nhập số nguyên từ 0.",
      valHalf: "Vui lòng nhập đủ cả 2 điểm.",
      valNoDraw: "Set đấu không được hòa.",
      valBelowTarget: "Chưa chạm mốc {t} điểm.",
      valOverMax: "Tối đa {m} điểm.",
      valNeedMargin: "Cần cách biệt ít nhất {w} điểm.",
      valExactMargin: "Từ {t} điểm cần cách biệt đúng {w} điểm.",
      valCapAllowed: "Ở mốc {m} chỉ hợp lệ {m}:{l1} hoặc {m}:{l2}.",
      valSetOk: "Hợp lệ: {team} thắng {set} ({a}:{b}).",
      valSetLive: "Đang đấu {set}: {a}:{b}.",
      valMatchDecided: "Đã xong sau 2 set ({sa}:{sb}). Set 3 không bắt buộc.",
      toastSaved: "Đã lưu trận {id} ({sa}:{sb})",
      toastCleared: "Đã xóa điểm trận {id}",
      toastUndone: "Đã hoàn tác",
      toastSwappedTeams: "Đã đổi Đội A và Đội B (bấm Lưu)",
      toastLoggedIn: "Đã đăng nhập: {role}",
      toastLoggedOut: "Đã đăng xuất",
      confirmClearNames: "Xóa toàn bộ tên VĐV của đội này?",
      colNo: "#",
      colCourt: "Sân",
      colSets: "Set",
      colGames: "Trận",
      colSum: "Tổng",
      colPlayer: "VĐV",
      colDiff: "Hiệu",
      printBallsLabel: "Bälle",
      dupPairToast: "Một VĐV không thể đứng 2 lần trong cùng một cặp.",
      shareTitle: "Chia sẻ ứng dụng",
      copyLinkBtn: "Sao chép",
      linkCopiedToast: "Đã sao chép đường dẫn",
      copyFailedToast: "Không sao chép được",
      versionLabel: "Phiên bản",
      updateAvailable: "Đã có phiên bản mới",
      updateBtn: "Cập nhật",
      qrLogoAria: "Xem mã QR và phiên bản ứng dụng"
    }
  };

  function getTomorrowIso() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function makeDefaultPlayers(count = MAX_PLAYERS) {
    return Array.from({ length: count }, (_, idx) => ({
      slot: idx + 1,
      pos: String(idx + 1),
      name: "",
      dupr: "",
      active: true
    }));
  }

  function makeEmptyMatch(id, round, court, a, b) {
    return {
      id,
      round,
      court,
      a,
      b,
      status: "scheduled",
      sets: [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }],
      note: "",
      snapshotA: null,
      snapshotB: null
    };
  }

  function buildPresetMatches(preset, courtCount = 2, courtStart = 1) {
    const base = preset === "freundschaft6" ? PRESET_PAIRINGS.freundschaft6 : PRESET_PAIRINGS.liga4;
    const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
    const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
    return base.map((p, idx) => makeEmptyMatch(idx + 1, Math.floor(idx / cc) + 1, cs + (idx % cc), [p[0], p[1]], [p[2], p[3]]));
  }

  function generateCustomMatches({ playerCountA = 4, playerCountB = 4, courtCount = 2, courtStart = 1, matchesPerPlayer = 3, playersA = [], playersB = [] }) {
    const nA = Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountA) || 4));
    const nB = Math.max(2, Math.min(MAX_PLAYERS, Number(playerCountB) || 4));
    const cc = Math.max(1, Math.min(6, Number(courtCount) || 2));
    const cs = Math.max(1, Math.min(12, Number(courtStart) || 1));
    const mpp = Math.max(1, Math.min(6, Number(matchesPerPlayer) || 3));

    const activeA = [];
    for (let i = 1; i <= nA; i++) if (playersA[i - 1]?.active !== false) activeA.push(i);
    const activeB = [];
    for (let i = 1; i <= nB; i++) if (playersB[i - 1]?.active !== false) activeB.push(i);
    if (activeA.length < 2) for (let i = 1; i <= nA; i++) if (!activeA.includes(i)) activeA.push(i);
    if (activeB.length < 2) for (let i = 1; i <= nB; i++) if (!activeB.includes(i)) activeB.push(i);

    const maxPerRound = Math.max(1, Math.min(cc, Math.floor(activeA.length / 2), Math.floor(activeB.length / 2)));
    const targetMatches = Math.max(1, Math.min(MAX_MATCHES_PER_GROUP, Math.ceil((Math.max(activeA.length, activeB.length) * mpp) / 2)));

    const countA = new Map(activeA.map((s) => [s, 0]));
    const countB = new Map(activeB.map((s) => [s, 0]));
    const partnerA = new Map();
    const partnerB = new Map();
    const opp = new Map();
    const pk = (x, y) => (x < y ? `${x}-${y}` : `${y}-${x}`);
    const ok = (a, b) => `${a}-${b}`;

    const pickPair = (pool, counts, partners, used) => {
      const avail = pool.filter((s) => !used.has(s));
      if (avail.length < 2) return null;
      let best = null;
      let bestScore = Infinity;
      for (let i = 0; i < avail.length; i++) {
        for (let j = i + 1; j < avail.length; j++) {
          const x = avail[i]; const y = avail[j];
          const cSum = (counts.get(x) || 0) + (counts.get(y) || 0);
          const cMax = Math.max(counts.get(x) || 0, counts.get(y) || 0);
          const pRep = partners.get(pk(x, y)) || 0;
          const score = cMax * 100 + cSum * 10 + pRep * 40 + (x * 0.01 + y * 0.001);
          if (score < bestScore) { bestScore = score; best = [x, y]; }
        }
      }
      return best;
    };

    const pickMatchB = (pairA, usedB) => {
      const avail = activeB.filter((s) => !usedB.has(s));
      if (avail.length < 2) return null;
      let best = null;
      let bestScore = Infinity;
      for (let i = 0; i < avail.length; i++) {
        for (let j = i + 1; j < avail.length; j++) {
          const x = avail[i]; const y = avail[j];
          const cSum = (countB.get(x) || 0) + (countB.get(y) || 0);
          const cMax = Math.max(countB.get(x) || 0, countB.get(y) || 0);
          const pRep = partnerB.get(pk(x, y)) || 0;
          const oRep =
            (opp.get(ok(pairA[0], x)) || 0) + (opp.get(ok(pairA[0], y)) || 0) +
            (opp.get(ok(pairA[1], x)) || 0) + (opp.get(ok(pairA[1], y)) || 0);
          const score = cMax * 100 + cSum * 10 + pRep * 40 + oRep * 12 + (x * 0.01 + y * 0.001);
          if (score < bestScore) { bestScore = score; best = [x, y]; }
        }
      }
      return best;
    };

    const matches = [];
    let round = 1;
    while (matches.length < targetMatches && round <= MAX_MATCHES_PER_GROUP) {
      const usedA = new Set();
      const usedB = new Set();
      let placed = 0;
      for (let c = 0; c < maxPerRound && matches.length < targetMatches; c++) {
        const pA = pickPair(activeA, countA, partnerA, usedA);
        if (!pA) break;
        const pB = pickMatchB(pA, usedB);
        if (!pB) break;
        usedA.add(pA[0]); usedA.add(pA[1]);
        usedB.add(pB[0]); usedB.add(pB[1]);
        countA.set(pA[0], (countA.get(pA[0]) || 0) + 1);
        countA.set(pA[1], (countA.get(pA[1]) || 0) + 1);
        countB.set(pB[0], (countB.get(pB[0]) || 0) + 1);
        countB.set(pB[1], (countB.get(pB[1]) || 0) + 1);
        partnerA.set(pk(pA[0], pA[1]), (partnerA.get(pk(pA[0], pA[1])) || 0) + 1);
        partnerB.set(pk(pB[0], pB[1]), (partnerB.get(pk(pB[0], pB[1])) || 0) + 1);
        for (const sa of pA) for (const sb of pB) opp.set(ok(sa, sb), (opp.get(ok(sa, sb)) || 0) + 1);
        matches.push(makeEmptyMatch(matches.length + 1, round, cs + c, pA, pB));
        placed++;
      }
      if (!placed) break;
      round++;
    }
    return matches;
  }

  function createDefaultGroup() {
    return {
      id: "g1",
      name: "Gruppe A",
      teamAId: "t1",
      teamBId: "t2",
      preset: "liga4",
      courtCount: 2,
      courtStart: 1,
      playerCountA: 4,
      playerCountB: 4,
      matchesPerPlayer: 3,
      playersA: makeDefaultPlayers(),
      playersB: makeDefaultPlayers(),
      matches: buildPresetMatches("liga4", 2, 1),
      notes: ""
    };
  }

  function createDefaultState() {
    return {
      schemaVersion: 4,
      rev: 0,
      showDupr: true,
      meta: {
        teamA: "SG Dietzenbach",
        teamB: "Gastteam",
        date: getTomorrowIso(),
        time: "Einlass 13:00 · Start 14:00",
        location: "Halle Dietzenbach",
        klasse: "",
        staffel: ""
      },
      rules: { setsToWin: 2, target: 11, winBy: 2, maxPoints: 15, strict: true },
      teams: [
        { id: "t1", name: "SG Dietzenbach", players: makeDefaultPlayers() },
        { id: "t2", name: "Gastteam", players: makeDefaultPlayers() }
      ],
      groups: [createDefaultGroup()]
    };
  }

  function loadPrefs() {
    try {
      const p = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return { lang: p.lang === "vi" ? "vi" : "de", theme: p.theme === "dark" ? "dark" : "light" };
    } catch {
      return { lang: "de", theme: "light" };
    }
  }

  function savePrefs() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs)); } catch {}
  }

  let prefs = loadPrefs();
  let state = createDefaultState();
  let authRole = "viewer"; // "viewer" | "scorer" | "admin"
  let activeGroupId = "all"; // "all" or group.id (auto-collapses to g[0].id when 1 group)
  let adminGroupId = "g1";
  let courtFilter = "all"; // "all" or String(courtNumber)
  let activeView = "matches";
  let statsSort = { key: "order", dir: "asc" };
  let adminDirty = false;
  let toastTimer = null;
  let undoPayload = null;
  let pollTimer = null;

  // Score modal draft state
  let modalGroupId = null;
  let modalMatchId = null;
  let modalActiveSet = 0;
  let modalDraft = null;
  let modalStatusManual = false;
  let lastTriggerEl = null;

  const $ = (id) => document.getElementById(id);

  function t(key, vars = {}) {
    let str = I18N[prefs.lang]?.[key] ?? I18N.de[key] ?? key;
    for (const [k, v] of Object.entries(vars)) str = str.replaceAll(`{${k}}`, String(v));
    return str;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function normalizeDuprValue(raw) {
    if (raw === null || raw === undefined || raw === "") return "";
    const n = Number(String(raw).trim().replace(",", "."));
    if (!Number.isFinite(n) || n < 1 || n > 8) return "";
    return n.toFixed(2);
  }

  /* Team & Group Helpers */
  function getTeams() {
    if (Array.isArray(state.teams) && state.teams.length >= 2) return state.teams;
    return [
      { id: "t1", name: state.meta.teamA || "SG Dietzenbach", players: makeDefaultPlayers() },
      { id: "t2", name: state.meta.teamB || "Gastteam", players: makeDefaultPlayers() }
    ];
  }

  function getTeamById(id) {
    const teams = getTeams();
    return teams.find((tm) => tm.id === id) || teams[0];
  }

  function getGroupTeamName(g, side) {
    const tm = getTeamById(side === "a" ? g.teamAId : g.teamBId);
    return tm?.name || (side === "a" ? "Mannschaft A" : "Mannschaft B");
  }

  function computeClubStandings() {
    const teams = getTeams();
    const map = new Map(teams.map((tm) => [tm.id, {
      id: tm.id, name: tm.name, ties: 0, won: 0, draw: 0, lost: 0, pts: 0,
      mWon: 0, mLost: 0, sWon: 0, sLost: 0, bFor: 0, bAgainst: 0
    }]));
    for (const g of getGroups()) {
      const a = map.get(g.teamAId);
      const b = map.get(g.teamBId);
      if (!a || !b || a.id === b.id) continue;
      const sum = computeSummaryForGroups([g]);
      a.mWon += sum.matchesA; a.mLost += sum.matchesB;
      b.mWon += sum.matchesB; b.mLost += sum.matchesA;
      a.sWon += sum.setsA; a.sLost += sum.setsB;
      b.sWon += sum.setsB; b.sLost += sum.setsA;
      a.bFor += sum.ballsA; a.bAgainst += sum.ballsB;
      b.bFor += sum.ballsB; b.bAgainst += sum.ballsA;
      if (sum.allDone || sum.completed === sum.total) {
        if (sum.total > 0) {
          a.ties++; b.ties++;
          if (sum.matchesA > sum.matchesB) { a.won++; a.pts += 2; b.lost++; }
          else if (sum.matchesB > sum.matchesA) { b.won++; b.pts += 2; a.lost++; }
          else { a.draw++; b.draw++; a.pts += 1; b.pts += 1; }
        }
      }
    }
    return [...map.values()].sort((x, y) =>
      (y.pts - x.pts) ||
      ((y.mWon - y.mLost) - (x.mWon - x.mLost)) ||
      ((y.sWon - y.sLost) - (x.sWon - x.sLost)) ||
      ((y.bFor - y.bAgainst) - (x.bFor - x.bAgainst)) ||
      x.name.localeCompare(y.name, "de")
    );
  }

  /* Group Helpers */
  function getGroups() {
    return Array.isArray(state.groups) && state.groups.length ? state.groups : [createDefaultGroup()];
  }

  function getGroupById(id) {
    const groups = getGroups();
    return groups.find((g) => g.id === id) || groups[0];
  }

  function getVisibleGroups() {
    const groups = getGroups();
    if (groups.length === 1 || activeGroupId === "all") return groups;
    const hit = groups.find((g) => g.id === activeGroupId);
    return hit ? [hit] : groups;
  }

  function getAdminGroup() {
    const groups = getGroups();
    const hit = groups.find((g) => g.id === adminGroupId);
    if (hit) return hit;
    adminGroupId = groups[0].id;
    return groups[0];
  }

  function getGroupShortTag(g) {
    const raw = String(g.name || "").trim();
    if (/\bvs\b/i.test(raw)) {
      const idx = getGroups().findIndex((x) => x.id === g.id);
      return idx >= 0 ? `B${idx + 1}` : "B";
    }
    const m = raw.match(/(?:^|\s)([A-Z0-9])$/i);
    return m ? m[1].toUpperCase() : raw.slice(0, 2).toUpperCase();
  }

  function getPlayerCount(g, side) {
    if (g.preset === "liga4") return 4;
    if (g.preset === "freundschaft6") return 6;
    return Math.max(2, Math.min(MAX_PLAYERS, Number(side === "a" ? g.playerCountA : g.playerCountB) || 4));
  }

  function getPlayer(g, side, slot) {
    const list = side === "a" ? g.playersA : g.playersB;
    return list[slot - 1] || { slot, pos: String(slot), name: "", dupr: "", active: true };
  }

  function getPlayerName(g, side, slot) {
    const p = getPlayer(g, side, slot);
    return p.name?.trim() || `${t("playerFallback")} ${slot}`;
  }

  function getPairDisplay(g, side, slots, match = null) {
    if (match && match.status === "final") {
      const snap = side === "a" ? match.snapshotA : match.snapshotB;
      if (snap) return snap;
    }
    return slots.map((s) => getPlayerName(g, side, s)).join(" + ");
  }

  function getPairCode(side, slots) {
    const pre = side === "a" ? "A" : "B";
    return `${pre}${slots[0]} + ${pre}${slots[1]}`;
  }

  function getPairAvgDupr(g, side, slots) {
    const vals = slots.map((s) => Number(normalizeDuprValue(getPlayer(g, side, s).dupr))).filter((n) => Number.isFinite(n) && n > 0);
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function getTeamAvgDupr(g, side) {
    const count = getPlayerCount(g, side);
    const vals = [];
    for (let i = 1; i <= count; i++) {
      const p = getPlayer(g, side, i);
      if (p.active === false) continue;
      const d = Number(normalizeDuprValue(p.dupr));
      if (Number.isFinite(d) && d > 0) vals.push(d);
    }
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function getAvgDuprAcross(groups, side) {
    const vals = [];
    for (const g of groups) {
      const count = getPlayerCount(g, side);
      for (let i = 1; i <= count; i++) {
        const p = getPlayer(g, side, i);
        if (p.active === false) continue;
        const d = Number(normalizeDuprValue(p.dupr));
        if (Number.isFinite(d) && d > 0) vals.push(d);
      }
    }
    if (!vals.length) return null;
    return vals.reduce((a, b) => a + b, 0) / vals.length;
  }

  function getActiveCourts(groups) {
    const set = new Set();
    for (const g of groups) for (const m of g.matches) set.add(Number(m.court));
    return [...set].filter((n) => Number.isFinite(n)).sort((a, b) => a - b);
  }

  function getMaxSets() {
    return Number(state.rules.setsToWin) === 1 ? 1 : 2 * Number(state.rules.setsToWin) - 1;
  }

  function validateSetScore(aRaw, bRaw, rules = state.rules) {
    const aEmpty = aRaw === null || aRaw === undefined || aRaw === "";
    const bEmpty = bRaw === null || bRaw === undefined || bRaw === "";
    if (aEmpty && bEmpty) return { valid: true, empty: true, winner: null };
    if (aEmpty || bEmpty) return { valid: false, empty: false, code: "valHalf" };
    const a = Number(aRaw);
    const b = Number(bRaw);
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) return { valid: false, empty: false, code: "valInt" };
    if (a === b) return { valid: false, empty: false, code: "valNoDraw" };

    const target = Math.max(1, Number(rules.target) || 11);
    const winBy = Math.max(1, Number(rules.winBy) || 2);
    const maxPts = Math.max(target, Number(rules.maxPoints) || 15);
    const hi = Math.max(a, b);
    const lo = Math.min(a, b);
    const winner = a > b ? "a" : "b";
    if (!rules.strict) return { valid: true, empty: false, winner, a, b };
    if (hi < target) return { valid: false, empty: false, code: "valBelowTarget", vars: { t: target } };
    if (hi > maxPts) return { valid: false, empty: false, code: "valOverMax", vars: { m: maxPts } };
    if (hi === target && hi - lo < winBy) return { valid: false, empty: false, code: "valNeedMargin", vars: { w: winBy } };
    if (hi > target && hi < maxPts && hi - lo !== winBy) return { valid: false, empty: false, code: "valExactMargin", vars: { t: target, w: winBy } };
    if (hi === maxPts && lo < maxPts - winBy) return { valid: false, empty: false, code: "valCapAllowed", vars: { m: maxPts, l1: maxPts - 1, l2: maxPts - winBy } };
    return { valid: true, empty: false, winner, a, b };
  }

  function computeMatchStats(match) {
    const maxSets = getMaxSets();
    let setsA = 0, setsB = 0, ballsA = 0, ballsB = 0, playedSets = 0;
    for (let i = 0; i < maxSets; i++) {
      const s = match.sets[i];
      if (!s || (s.a === null && s.b === null)) continue;
      const a = Number(s.a) || 0;
      const b = Number(s.b) || 0;
      ballsA += a;
      ballsB += b;
      const check = validateSetScore(s.a, s.b);
      if (check.valid && !check.empty) {
        playedSets++;
        if (check.winner === "a") setsA++;
        else setsB++;
      }
    }
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    let winner = null;
    if (setsA >= setsToWin && setsA > setsB) winner = "a";
    else if (setsB >= setsToWin && setsB > setsA) winner = "b";
    return { setsA, setsB, ballsA, ballsB, playedSets, winner };
  }

  function computeSummaryForGroups(groups) {
    let matchesA = 0, matchesB = 0, setsA = 0, setsB = 0, ballsA = 0, ballsB = 0, completed = 0, live = 0, total = 0;
    for (const g of groups) {
      for (const m of g.matches) {
        total++;
        const st = computeMatchStats(m);
        setsA += st.setsA; setsB += st.setsB;
        ballsA += st.ballsA; ballsB += st.ballsB;
        if (m.status === "final") {
          completed++;
          if (st.winner === "a") matchesA++;
          else if (st.winner === "b") matchesB++;
        } else if (m.status === "live") {
          live++;
        }
      }
    }
    let leader = null;
    if (matchesA !== matchesB) leader = matchesA > matchesB ? "a" : "b";
    else if (setsA !== setsB) leader = setsA > setsB ? "a" : "b";
    else if (ballsA !== ballsB) leader = ballsA > ballsB ? "a" : "b";
    return { matchesA, matchesB, setsA, setsB, ballsA, ballsB, completed, live, total, leader, allDone: total > 0 && completed === total };
  }

  function computePlayerStatsForGroups(groups) {
    const map = new Map();
    const multiGroup = getGroups().length >= 2;
    const multiTeam = getTeams().length >= 3;
    for (const g of groups) {
      const gtag = getGroupShortTag(g);
      const ensure = (side, slot) => {
        const tmId = side === "a" ? g.teamAId : g.teamBId;
        const tmName = getGroupTeamName(g, side);
        const p = getPlayer(g, side, slot);
        const pName = p.name?.trim() || `${t("playerFallback")} ${slot}`;
        // In multi-team Gesamt mode, aggregate same named player across all ties of their club!
        const key = multiTeam && activeGroupId === "all" && p.name?.trim()
          ? `club-${tmId}-${p.name.trim().toLowerCase()}`
          : `${g.id}-${side}-${slot}`;
        const teamIdx = multiTeam && activeGroupId === "all"
          ? Math.max(0, getTeams().findIndex((tm) => tm.id === tmId))
          : -1;
        const badgeCode = teamIdx >= 0
          ? `${String.fromCharCode(65 + teamIdx)}${slot}`
          : `${side === "a" ? "A" : "B"}${slot}`;
        const badgeTone = teamIdx >= 0
          ? (teamIdx === 0 ? "a" : teamIdx === 1 ? "b" : "c")
          : side;
        if (!map.has(key)) {
          map.set(key, {
            key,
            groupId: g.id,
            groupTag: gtag,
            multiGroup: multiGroup && !multiTeam,
            side,
            badgeTone,
            slot,
            code: badgeCode,
            name: pName,
            team: tmName,
            dupr: normalizeDuprValue(p.dupr),
            played: 0, won: 0, setsWon: 0, setsLost: 0, ballsFor: 0, ballsAgainst: 0
          });
        }
        return map.get(key);
      };
      for (let i = 1; i <= getPlayerCount(g, "a"); i++) ensure("a", i);
      for (let i = 1; i <= getPlayerCount(g, "b"); i++) ensure("b", i);

      for (const m of g.matches) {
        const st = computeMatchStats(m);
        if (!st.playedSets && m.status !== "final") continue;
        for (const s of m.a) {
          const p = ensure("a", s);
          if (m.status === "final") { p.played++; if (st.winner === "a") p.won++; }
          p.setsWon += st.setsA; p.setsLost += st.setsB; p.ballsFor += st.ballsA; p.ballsAgainst += st.ballsB;
        }
        for (const s of m.b) {
          const p = ensure("b", s);
          if (m.status === "final") { p.played++; if (st.winner === "b") p.won++; }
          p.setsWon += st.setsB; p.setsLost += st.setsA; p.ballsFor += st.ballsB; p.ballsAgainst += st.ballsA;
        }
      }
    }
    return [...map.values()];
  }

  /* Sliding thumb geometry (GPU translateX only) */
  function positionSegThumb(trackEl, instant = false) {
    if (!trackEl) return;
    const thumb = trackEl.querySelector(".seg-thumb");
    const tabs = Array.from(trackEl.querySelectorAll(".seg-tab")).filter((btn) => !btn.hidden && btn.offsetParent !== null);
    if (!thumb || !tabs.length) return;
    const activeIdx = Math.max(0, tabs.findIndex((btn) => btn.classList.contains("active")));
    const innerWidth = trackEl.clientWidth - 8;
    if (innerWidth <= 0) return;
    const tabW = innerWidth / tabs.length;
    thumb.style.width = `${tabW}px`;
    if (instant) {
      thumb.style.transition = "none";
      thumb.style.transform = `translateX(${activeIdx * tabW}px)`;
      void thumb.offsetWidth;
      thumb.style.transition = "";
    } else {
      thumb.style.transform = `translateX(${activeIdx * tabW}px)`;
    }
  }

  function refreshAllSegThumbs(instant = false) {
    document.querySelectorAll(".seg-track").forEach((el) => positionSegThumb(el, instant));
  }

  /* Server API Helpers */
  async function apiFetch(url, opts = {}) {
    const res = await fetch(url, { credentials: "same-origin", headers: { "Content-Type": "application/json", ...(opts.headers || {}) }, ...opts });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  const APP_VERSION_FALLBACK = "1.1.0";
  const VIEW_TO_HASH = { matches: "#spiele", lineup: "#aufstellung", protocol: "#ergebnisse" };
  const HASH_TO_VIEW = {
    "#spiele": "matches",
    "#aufstellung": "lineup",
    "#ergebnisse": "protocol",
    "#matches": "matches",
    "#lineup": "lineup",
    "#protocol": "protocol"
  };

  let loadedVersion = { app: APP_VERSION_FALLBACK, buildId: null, shortSha: "" };
  let showCommitSha = false;

  function readViewFromHash() {
    const h = String(window.location.hash || "").toLowerCase();
    return HASH_TO_VIEW[h] || "matches";
  }

  function formatVersionLabel(v, includeSha = false) {
    const ver = v?.app || APP_VERSION_FALLBACK;
    const sha = includeSha && v?.shortSha ? ` · ${v.shortSha}` : "";
    return `v${ver}${sha}`;
  }

  function updateShareVersionText() {
    const el = $("shareVersionText");
    if (!el) return;
    el.textContent = formatVersionLabel(loadedVersion, showCommitSha);
    el.setAttribute("aria-expanded", showCommitSha ? "true" : "false");
  }

  function checkAppVersion(incomingVersion) {
    if (!incomingVersion || !incomingVersion.buildId) return;
    if (!loadedVersion.buildId) {
      loadedVersion = { ...loadedVersion, ...incomingVersion };
      updateShareVersionText();
      return;
    }
    if (incomingVersion.buildId !== loadedVersion.buildId) {
      const banner = $("updateBanner");
      const tag = $("updateVersionTag");
      if (tag) tag.textContent = formatVersionLabel(incomingVersion, false);
      if (banner) banner.hidden = false;
    }
  }

  function getAppShareUrl() {
    return window.location.origin;
  }

  function renderShareQr() {
    const box = $("shareQrBox");
    const urlText = $("shareUrlText");
    const url = getAppShareUrl();
    if (urlText) urlText.textContent = url;
    updateShareVersionText();
    if (!box) return;
    if (typeof window.qrcode === "function") {
      try {
        const qr = window.qrcode(0, "M");
        qr.addData(url);
        qr.make();
        let svg = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
        svg = svg.replace(/fill="black"/g, 'fill="#062147"').replace(/fill="white"/g, 'fill="#FFFFFF"');
        box.innerHTML = svg;
        return;
      } catch {
        /* fallback below */
      }
    }
    box.textContent = url;
  }

  function openShareModal() {
    showCommitSha = false;
    renderShareQr();
    const modal = $("shareModal");
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeShareModal() {
    const modal = $("shareModal");
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  async function copyAppUrl() {
    const url = getAppShareUrl();
    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        copied = false;
      }
    }
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        copied = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }
    showToast(copied ? t("linkCopiedToast") : t("copyFailedToast"));
  }

  async function refreshSessionAndState(silent = false) {
    const prevRev = state.rev;
    const [authRes, stateRes] = await Promise.all([apiFetch("/api/auth"), apiFetch("/api/state")]);
    if (authRes.ok && authRes.data.role) authRole = authRes.data.role;
    if (stateRes.ok && stateRes.data.version) checkAppVersion(stateRes.data.version);
    if (stateRes.ok && stateRes.data.state) {
      const incoming = stateRes.data.state;
      const shouldSkip = adminDirty && activeView === "lineup" && authRole === "admin";
      if (!shouldSkip && !modalMatchId) {
        state = incoming;
        if (activeGroupId !== "all" && !getGroups().some((g) => g.id === activeGroupId)) activeGroupId = "all";
        if (!getGroups().some((g) => g.id === adminGroupId)) adminGroupId = getGroups()[0].id;
        renderAll();
        if (silent && prevRev > 0 && incoming.rev > prevRev) {
          showToast(t("toastRemoteUpdated"));
        }
      } else if (!silent) {
        applyRoleClass();
      }
    } else if (!silent) {
      applyRoleClass();
    }
  }

  /* Role UI */
  function applyRoleClass() {
    document.body.classList.remove("role-viewer", "role-scorer", "role-admin");
    document.body.classList.add(`role-${authRole}`);
    const roleBtn = $("roleAuthBtn");
    roleBtn.classList.remove("is-scorer", "is-admin");
    if (authRole === "scorer") {
      roleBtn.classList.add("is-scorer");
      $("roleAuthLabel").textContent = t("logoutBtn");
      roleBtn.title = t("roleScorer");
      roleBtn.setAttribute("aria-label", `${t("logoutBtn")} (${t("roleScorer")})`);
    } else if (authRole === "admin") {
      roleBtn.classList.add("is-admin");
      $("roleAuthLabel").textContent = t("logoutBtn");
      roleBtn.title = t("roleAdmin");
      roleBtn.setAttribute("aria-label", `${t("logoutBtn")} (${t("roleAdmin")})`);
    } else {
      $("roleAuthLabel").textContent = t("loginBtn");
      roleBtn.title = t("loginBtn");
      roleBtn.setAttribute("aria-label", t("loginBtn"));
    }
    if ($("scoreActionBtn")) $("scoreActionBtn").style.display = authRole === "scorer" ? "" : "none";
  }

  function applyI18nStatic() {
    document.documentElement.lang = prefs.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === prefs.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", prefs.theme === "dark" ? "dark" : "light");
  }

  /* Group Switcher Bar (hidden cleanly when only 1 group exists!) */
  function renderGroupBar() {
    const bar = $("groupBar");
    if (!bar) return;
    const groups = getGroups();
    if (groups.length < 2 || (activeView === "lineup" && authRole === "admin")) {
      bar.hidden = true;
      bar.innerHTML = "";
      return;
    }
    bar.hidden = false;
    const cur = activeView === "lineup" ? adminGroupId : activeGroupId;
    const tabs = [];
    if (activeView !== "lineup") {
      tabs.push(`<button type="button" role="tab" aria-selected="${cur === "all"}" class="group-tab ${cur === "all" ? "active" : ""}" data-select-group="all">${t("groupAll")}</button>`);
    }
    for (const g of groups) {
      tabs.push(`<button type="button" role="tab" aria-selected="${cur === g.id}" class="group-tab ${cur === g.id ? "active" : ""}" data-select-group="${escapeHtml(g.id)}">${escapeHtml(g.name)}</button>`);
    }
    bar.innerHTML = tabs.join("");
  }

  function renderHeaderMeta() {
    const parts = [];
    if (state.meta.date) {
      const d = state.meta.date.split("-");
      parts.push(d.length === 3 ? `${d[2]}.${d[1]}.${d[0]}` : state.meta.date);
    }
    if (state.meta.time) parts.push(state.meta.time);
    $("heroLocationName").textContent = state.meta.location || "Dietzenbach";
    $("heroMetaRow").textContent = parts.join(" · ");

    const groups = getVisibleGroups();
    const courts = getActiveCourts(groups);
    const totalA = groups.reduce((acc, g) => acc + getPlayerCount(g, "a"), 0);
    const totalB = groups.reduce((acc, g) => acc + getPlayerCount(g, "b"), 0);
    const playerLabel = totalA === totalB ? `${totalA} ${t("colPlayer")}` : `${totalA} vs ${totalB}`;
    $("heroFormatTag").textContent = groups.length > 1
      ? `${groups.length} ${prefs.lang === "vi" ? "bảng" : "Gruppen"} · ${courts.length} Courts`
      : `${playerLabel} · ${courts.length} ${courts.length === 1 ? "Court" : "Courts"}`;
  }

  function renderScoreboard() {
    const groups = getVisibleGroups();
    const sum = computeSummaryForGroups(groups);
    const teams = getTeams();
    const showStandings = teams.length >= 3 && activeGroupId === "all";
    const singleG = groups[0];
    const nameA = showStandings ? teams[0].name : getGroupTeamName(singleG, "a");
    const nameB = showStandings ? teams[1].name : getGroupTeamName(singleG, "b");

    if ($("scoreboardPanel")) $("scoreboardPanel").hidden = showStandings;
    if ($("standingsHero")) $("standingsHero").hidden = !showStandings;

    $("heroNameA").textContent = nameA;
    $("heroNameB").textContent = nameB;
    const showDupr = state.showDupr !== false;
    document.body.classList.toggle("hide-dupr", !showDupr);
    const da = getAvgDuprAcross(groups, "a");
    const db = getAvgDuprAcross(groups, "b");
    $("heroDuprA").textContent = showDupr && da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
    $("heroDuprB").textContent = showDupr && db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";

    $("heroMatchesA").textContent = String(sum.matchesA);
    $("heroMatchesB").textContent = String(sum.matchesB);
    $("heroMatchesA").classList.toggle("is-leading", sum.matchesA > sum.matchesB);
    $("heroMatchesB").classList.toggle("is-leading", sum.matchesB > sum.matchesA);

    $("statMatchesDone").textContent = `${sum.completed} / ${sum.total}`;
    $("statSets").textContent = `${sum.setsA} : ${sum.setsB}`;
    $("statBalls").textContent = `${sum.ballsA} : ${sum.ballsB}`;
    if ($("mStatMatchesDone")) $("mStatMatchesDone").textContent = `${sum.completed} / ${sum.total}`;
    if ($("mStatSets")) $("mStatSets").textContent = `${sum.setsA} : ${sum.setsB}`;
    if ($("mStatBalls")) $("mStatBalls").textContent = `${sum.ballsA} : ${sum.ballsB}`;

    const courts = getActiveCourts(groups);
    const liveBadge = $("liveCourtsBadge");
    if (liveBadge) {
      liveBadge.classList.remove("is-live", "is-done");
      if (sum.allDone) { liveBadge.textContent = t("stateDone"); liveBadge.classList.add("is-done"); }
      else if (sum.live > 0) { liveBadge.textContent = `${t("stateLive")} · ${sum.live} ${sum.live === 1 ? "Court" : "Courts"}`; liveBadge.classList.add("is-live"); }
      else { liveBadge.textContent = `${courts.length} ${courts.length === 1 ? "Court" : "Courts"}`; }
    }

    const stateTag = $("heroStateTag");
    const stText = sum.allDone ? t("stateDone") : (sum.live > 0 || sum.completed > 0) ? (sum.live > 0 ? `${t("stateLive")} (${sum.live})` : t("stateLive")) : t("stateOpen");
    stateTag.classList.remove("is-live", "is-done");
    if (sum.allDone) stateTag.classList.add("is-done");
    else if (sum.live > 0 || sum.completed > 0) stateTag.classList.add("is-live");
    stateTag.textContent = stText;

    if (showStandings && $("clubStandingsTable")) {
      const sTag = $("standingsStateTag");
      sTag.className = stateTag.className;
      sTag.textContent = stText;
      $("standingsFormatTag").textContent = `${teams.length} Teams · ${getGroups().length} ${prefs.lang === "vi" ? "lượt" : "Beg."}`;
      const rows = computeClubStandings();
      $("clubStandingsTable").innerHTML = `
        <thead>
          <tr>
            <th class="st-col-team">Team</th>
            <th>${t("colTiePlayed")}</th>
            <th>${t("colGames")}</th>
            <th>${t("colSets")}</th>
            <th>${t("colPts")}</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((r, i) => `
            <tr>
              <td class="st-col-team"><span class="st-rank">${i + 1}</span>${escapeHtml(r.name)}</td>
              <td>${r.ties}</td>
              <td>${r.mWon}:${r.mLost}</td>
              <td>${r.sWon}:${r.sLost}</td>
              <td class="st-pts">${r.pts}</td>
            </tr>
          `).join("")}
        </tbody>
      `;
    }

    const winEl = $("statWinner");
    winEl.classList.remove("is-team-a", "is-team-b");
    if (sum.completed === 0 && sum.setsA === 0 && sum.setsB === 0) winEl.textContent = t("noDataYet");
    else if (!sum.leader) winEl.textContent = t("tieLabel");
    else {
      const name = sum.leader === "a" ? nameA : nameB;
      winEl.textContent = sum.allDone ? `${t("winnerPrefix")}: ${name}` : `${name} ${t("leadsSuffix")}`;
      winEl.classList.add(sum.leader === "a" ? "is-team-a" : "is-team-b");
    }

    const r = state.rules;
    $("matchesRuleSummary").textContent = r.setsToWin === 1
      ? t("ruleSummaryBo1", { t: r.target, w: r.winBy, m: r.maxPoints, capMinus: r.maxPoints - 1 })
      : t("ruleSummaryBo3", { t: r.target, w: r.winBy, m: r.maxPoints, capMinus: r.maxPoints - 1 });
  }

  function renderMobileCourtStrip(groups) {
    const strip = $("mobileCourtStrip");
    if (!strip) return;
    const courts = getActiveCourts(groups);
    strip.classList.toggle("is-many", courts.length > 2);
    strip.style.gridTemplateColumns = courts.length <= 2 ? `repeat(${Math.max(1, courts.length)}, minmax(0, 1fr))` : "";

    strip.innerHTML = courts.map((courtNo) => {
      const entries = [];
      for (const g of groups) for (const m of g.matches) if (m.court === courtNo) entries.push({ g, m });
      const liveE = entries.find((x) => x.m.status === "live");
      const openE = entries.find((x) => x.m.status !== "final");
      const active = liveE || openE || entries[entries.length - 1];
      const st = active ? computeMatchStats(active.m) : { playedSets: 0, setsA: 0, setsB: 0 };
      const dotCls = active?.m.status === "live" ? "is-live" : active?.m.status === "final" ? "is-final" : "";
      const activeCls = courtFilter === String(courtNo) ? "is-selected" : "";
      const gTag = getGroups().length >= 2 && active ? `${getGroupShortTag(active.g)} · ` : "";
      const subText = active ? `${gTag}R${active.m.round}${st.playedSets ? ` · ${st.setsA}:${st.setsB}` : ""}` : "";
      return `
        <button type="button" class="mcs-item ${activeCls}" data-mcs-court="${courtNo}" aria-label="Court ${courtNo}">
          <span class="mcs-top">
            <span class="mcs-title">Court ${courtNo}</span>
            <span class="mcs-sq ${dotCls}" aria-hidden="true"></span>
          </span>
          <span class="mcs-sub tabular">${subText}</span>
        </button>
      `;
    }).join("");
  }

  function renderMatchesList() {
    const groups = getVisibleGroups();
    const courts = getActiveCourts(groups);
    if (courtFilter !== "all" && !courts.includes(Number(courtFilter))) courtFilter = "all";

    const pillsEl = $("courtFilterPills");
    if (pillsEl) {
      pillsEl.innerHTML = [
        `<button type="button" class="court-pill ${courtFilter === "all" ? "active" : ""}" data-court-filter="all">${t("filterAll")}</button>`,
        ...courts.map((c) => `<button type="button" class="court-pill ${courtFilter === String(c) ? "active" : ""}" data-court-filter="${c}">Court ${c}</button>`)
      ].join("");
    }
    renderMobileCourtStrip(groups);

    const canScore = authRole === "scorer";
    const showDupr = state.showDupr !== false;
    const maxSets = getMaxSets();
    const multiGroup = groups.length > 1;

    $("matchesList").innerHTML = groups.map((g) => {
      const rounds = [...new Set(g.matches.map((m) => m.round))].sort((a, b) => a - b);
      const groupSum = computeSummaryForGroups([g]);
      const groupHead = multiGroup
        ? `<div class="group-section-head"><span class="group-section-title">${escapeHtml(g.name)}</span><span class="group-section-meta tabular">${groupSum.matchesA} : ${groupSum.matchesB} · ${groupSum.completed}/${groupSum.total}</span></div>`
        : "";

      const roundsHtml = rounds.map((roundNo) => {
        const roundMatches = g.matches.filter((m) => m.round === roundNo && (courtFilter === "all" || String(m.court) === courtFilter));
        if (!roundMatches.length) return "";
        const roundLive = roundMatches.some((m) => m.status === "live");
        const roundAllDone = roundMatches.every((m) => m.status === "final");
        const roundBadgeCls = roundLive ? "round-badge is-live" : roundAllDone ? "round-badge is-done" : "round-badge";
        const roundBadgeText = roundLive ? t("stateLive") : roundAllDone ? t("stateDone") : t("stateOpen");

        const cardsHtml = roundMatches.map((m) => {
          const st = computeMatchStats(m);
          const duprA = getPairAvgDupr(g, "a", m.a);
          const duprB = getPairAvgDupr(g, "b", m.b);
          const cardCls = ["court-card", canScore ? "is-interactive" : "is-readonly"];
          if (m.status === "live") cardCls.push("is-live");
          if (m.status === "final") cardCls.push("is-final");

          const setChips = [];
          for (let i = 0; i < maxSets; i++) {
            const s = m.sets[i];
            if (s && s.a !== null && s.b !== null) {
              const check = validateSetScore(s.a, s.b);
              const cls = check.valid && !check.empty ? (check.winner === "a" ? "is-a" : "is-b") : "";
              setChips.push(`<span class="set-chip ${cls}">${s.a}:${s.b}</span>`);
            }
          }
          const statusCls = m.status === "final" ? "is-final" : m.status === "live" ? "is-live" : "";
          const statusText = m.status === "final" ? t("statusFinal") : m.status === "live" ? t("statusLive") : t("statusScheduled");
          const metaA = [getPairCode("a", m.a), showDupr && duprA !== null ? `DUPR ${duprA.toFixed(2)}` : ""].filter(Boolean).join(" · ");
          const metaB = [getPairCode("b", m.b), showDupr && duprB !== null ? `DUPR ${duprB.toFixed(2)}` : ""].filter(Boolean).join(" · ");
          const leadA = st.playedSets && st.setsA >= st.setsB;
          const leadB = st.playedSets && st.setsB >= st.setsA;

          return `
            <button type="button" class="${cardCls.join(" ")}" data-open-group="${escapeHtml(g.id)}" data-open-match="${m.id}" aria-label="${escapeHtml(g.name)} ${t("matchLabel")} ${m.id} Court ${m.court}">
              <div class="court-card-head">
                <span class="court-tag">Court ${m.court} · ${t("matchLabel")} ${m.id}</span>
                <span class="status-tag ${statusCls}">${statusText}</span>
              </div>
              <div class="court-team-rows">
                <div class="court-team-row ${st.winner === "a" ? "is-winner-a" : ""} ${leadA ? "is-leading" : ""}">
                  <div class="court-team-left">
                    <span class="court-duo">${escapeHtml(getPairDisplay(g, "a", m.a, m))}</span>
                    <span class="court-duo-meta tabular">${metaA}</span>
                  </div>
                  <span class="court-sets-num">${st.playedSets ? st.setsA : "–"}</span>
                </div>
                <div class="court-team-row ${st.winner === "b" ? "is-winner-b" : ""} ${leadB ? "is-leading" : ""}">
                  <div class="court-team-left">
                    <span class="court-duo">${escapeHtml(getPairDisplay(g, "b", m.b, m))}</span>
                    <span class="court-duo-meta tabular">${metaB}</span>
                  </div>
                  <span class="court-sets-num">${st.playedSets ? st.setsB : "–"}</span>
                </div>
              </div>
              ${(setChips.length || canScore) ? `
              <div class="court-card-foot tabular">
                <span class="match-set-chips">${setChips.join("")}</span>
                ${canScore ? `<span class="court-action-hint">${t("tapToScore")}</span>` : ""}
              </div>` : ""}
            </button>
          `;
        }).join("");

        return `
          <div class="round-group">
            <div class="round-header">
              <span class="round-title">${t("roundLabel")} ${roundNo}</span>
              <span class="${roundBadgeCls}">${roundBadgeText}</span>
            </div>
            <div class="courts-grid ${courtFilter !== "all" || roundMatches.length === 1 ? "is-single-court" : ""}">
              ${cardsHtml}
            </div>
          </div>
        `;
      }).join("");

      return `${groupHead}${roundsHtml}`;
    }).join("");
  }

  function renderLineupView() {
    const isAdmin = authRole === "admin";
    const showDupr = state.showDupr !== false;
    const teams = getTeams();
    const multiTeam = teams.length >= 3;
    const groups = getGroups();
    const g = getAdminGroup();
    const multiGroup = groups.length >= 2;

    // Teams / Clubs editor list (Admin)
    const teamsListEl = $("teamsEditorList");
    if (teamsListEl) {
      teamsListEl.innerHTML = teams.map((tm, idx) => `
        <div class="team-edit-item">
          <span class="team-edit-badge tabular">T${idx + 1}</span>
          <input type="text" ${isAdmin ? "" : "disabled"} maxlength="40" value="${escapeHtml(tm.name)}" data-team-name-id="${escapeHtml(tm.id)}" aria-label="Team ${idx + 1} Name" />
          ${isAdmin && teams.length >= 3 ? `<button type="button" class="team-del-btn" data-remove-team-id="${escapeHtml(tm.id)}" aria-label="Team löschen" title="Team löschen">×</button>` : ""}
        </div>
      `).join("");
    }
    if ($("addTeamBtn")) $("addTeamBtn").disabled = !isAdmin || teams.length >= MAX_TEAMS;
    if ($("adminRoundRobinBar")) $("adminRoundRobinBar").hidden = !multiTeam;

    // Admin group tabs & DUPR split bar
    const adminTabsEl = $("adminGroupTabs");
    if (adminTabsEl) {
      adminTabsEl.innerHTML = groups.map((gr) => {
        const cEnd = gr.courtStart + gr.courtCount - 1;
        const cLabel = gr.courtCount > 1 ? `C${gr.courtStart}–${cEnd}` : `C${gr.courtStart}`;
        const nA = getPlayerCount(gr, "a"); const nB = getPlayerCount(gr, "b");
        return `<button type="button" class="group-tab ${gr.id === g.id ? "active" : ""}" data-admin-group="${escapeHtml(gr.id)}">${escapeHtml(gr.name)} (${nA}v${nB} · ${cLabel})</button>`;
      }).join("");
    }
    if ($("adminGroupTools")) $("adminGroupTools").hidden = !multiGroup;
    if ($("splitTopBtn")) $("splitTopBtn").hidden = multiTeam;
    if ($("splitSnakeBtn")) $("splitSnakeBtn").hidden = multiTeam;
    if ($("addGroupBtn")) $("addGroupBtn").disabled = !isAdmin || groups.length >= MAX_GROUPS;

    // Global toggle & meta
    $("inputShowDupr").checked = showDupr;
    $("inputShowDupr").disabled = !isAdmin;

    const setField = (id, val) => { const el = $(id); if (el) { el.value = val; el.disabled = !isAdmin; } };
    setField("inputDate", state.meta.date);
    setField("inputTime", state.meta.time);
    setField("inputLocation", state.meta.location);

    // Active group format settings (6 Spieler ALWAYS visible in Admin!)
    $("groupFormatHeading").textContent = multiGroup ? `${t("presetTitle")} · ${g.name}` : t("presetTitle");
    $("groupFormatBadge").textContent = g.preset === "liga4" ? "4 Spieler" : g.preset === "freundschaft6" ? "6 Spieler" : `${g.playerCountA} vs ${g.playerCountB}`;
    document.querySelectorAll("#presetPills [data-preset]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === g.preset);
      btn.disabled = !isAdmin;
    });

    // Per-tie Team A / Team B selectors when >=3 teams
    const teamOpts = (selId) => teams.map((tm) => `<option value="${escapeHtml(tm.id)}" ${tm.id === selId ? "selected" : ""}>${escapeHtml(tm.name)}</option>`).join("");
    if ($("fieldGroupTeamA")) $("fieldGroupTeamA").hidden = !multiTeam;
    if ($("fieldGroupTeamB")) $("fieldGroupTeamB").hidden = !multiTeam;
    if (multiTeam) {
      $("inputGroupTeamA").innerHTML = teamOpts(g.teamAId);
      $("inputGroupTeamB").innerHTML = teamOpts(g.teamBId);
      $("inputGroupTeamA").disabled = !isAdmin;
      $("inputGroupTeamB").disabled = !isAdmin;
    }

    if ($("fieldGroupName")) $("fieldGroupName").hidden = !multiGroup;
    setField("inputGroupName", g.name);
    setField("inputCourtCount", String(g.courtCount));
    setField("inputCourtStart", String(g.courtStart));

    const isCustom = g.preset === "custom";
    ["fieldPlayerCountA", "fieldPlayerCountB", "fieldMatchesPerPlayer", "customGenBar"].forEach((id) => {
      if ($(id)) $(id).hidden = !isCustom;
    });
    setField("inputPlayerCountA", String(g.playerCountA));
    setField("inputPlayerCountB", String(g.playerCountB));
    setField("inputMatchesPerPlayer", String(g.matchesPerPlayer || 3));
    if ($("customGenHint")) $("customGenHint").textContent = `${g.matches.length} ${t("statMatches")}`;

    // Roster titles use THAT tie's real team names!
    const gTeamA = getGroupTeamName(g, "a");
    const gTeamB = getGroupTeamName(g, "b");
    $("rosterTitleA").textContent = gTeamA;
    $("rosterTitleB").textContent = gTeamB;
    const da = getTeamAvgDupr(g, "a");
    const db = getTeamAvgDupr(g, "b");
    $("rosterDuprA").textContent = da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
    $("rosterDuprB").textContent = db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";

    // READ-ONLY ROSTER (Viewer & Scorer)
    const buildReadonlyRosterCard = (side) => {
      const teamName = side === "a" ? gTeamA : gTeamB;
      const avg = getTeamAvgDupr(g, side);
      const prefix = side === "a" ? "A" : "B";
      const count = getPlayerCount(g, side);
      const rows = Array.from({ length: count }, (_, i) => {
        const p = getPlayer(g, side, i + 1);
        return `
          <tr style="${p.active === false ? "opacity:0.5" : ""}">
            <td><span class="${side === "a" ? "cell-team-a" : "cell-team-b"}">${prefix}${i + 1}</span></td>
            <td class="num">${escapeHtml(p.pos || "–")}</td>
            <td><strong>${escapeHtml(p.name || `${t("playerFallback")} ${i + 1}`)}</strong></td>
            ${showDupr ? `<td class="num">${p.dupr ? escapeHtml(p.dupr) : "–"}</td>` : ""}
          </tr>
        `;
      }).join("");
      return `
        <div class="panel">
          <div class="panel-head">
            <h2 class="panel-title">${escapeHtml(teamName)}${multiGroup ? ` · ${escapeHtml(g.name)}` : ""}</h2>
            ${showDupr && avg !== null ? `<span class="panel-sub tabular">Ø DUPR ${avg.toFixed(2)}</span>` : ""}
          </div>
          <div class="table-wrap">
            <table class="data-table tabular" style="min-width:0">
              <thead>
                <tr><th>#</th><th class="num">Pos.</th><th>${t("colPlayer")}</th>${showDupr ? `<th class="num">DUPR</th>` : ""}</tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      `;
    };
    const roMetaItems = [
      state.meta.date ? `<span><strong>${t("dateLabel")}:</strong> ${escapeHtml(state.meta.date.split("-").reverse().join("."))}</span>` : "",
      state.meta.location ? `<span><strong>${t("locationLabel")}:</strong> ${escapeHtml(state.meta.location)}</span>` : ""
    ].filter(Boolean);
    if ($("lineupReadonlyView")) {
      $("lineupReadonlyView").innerHTML = `
        ${roMetaItems.length ? `<div class="panel"><div class="panel-body"><div class="readonly-meta-strip">${roMetaItems.join("")}</div></div></div>` : ""}
        <div class="roster-grid">${buildReadonlyRosterCard("a")}${buildReadonlyRosterCard("b")}</div>
      `;
    }

    // ADMIN ROSTER EDITOR (Aktiv shown only in Flexibel/custom mode; →B move shown only when >=2 groups)
    const otherGroup = groups.find((gr) => gr.id !== g.id) || null;
    const showActCol = isCustom;
    const showMoveCol = isAdmin && Boolean(otherGroup);
    const hasExtraCol = showActCol || showMoveCol;
    const extraLabel = showActCol ? t("colAct") : "";

    const syncRosterHead = (headId) => {
      const h = $(headId);
      if (!h) return;
      h.classList.toggle("is-compact", !hasExtraCol);
      h.classList.toggle("is-move-only", !showActCol && showMoveCol);
      const actSpan = h.querySelector("[data-i18n='colAct']");
      if (actSpan) {
        actSpan.hidden = !hasExtraCol;
        actSpan.textContent = extraLabel;
      }
    };
    syncRosterHead("rosterHeadA");
    syncRosterHead("rosterHeadB");

    const buildRoster = (side, container) => {
      const count = getPlayerCount(g, side);
      const list = side === "a" ? g.playersA : g.playersB;
      const prefix = side === "a" ? "A" : "B";
      const dis = isAdmin ? "" : "disabled";
      container.innerHTML = Array.from({ length: count }, (_, i) => {
        const p = list[i] || { slot: i + 1, pos: String(i + 1), name: "", dupr: "", active: true };
        const actChk = showActCol
          ? `<input type="checkbox" class="roster-act-chk" ${dis} ${p.active !== false ? "checked" : ""} data-player-active-side="${side}" data-player-active-idx="${i}" aria-label="${prefix}${i + 1} Aktiv" title="Aktiv" />`
          : "";
        const moveBtn = showMoveCol
          ? `<button type="button" class="roster-move-btn" title="→ ${escapeHtml(otherGroup.name)}" data-move-side="${side}" data-move-idx="${i}">→${getGroupShortTag(otherGroup)}</button>`
          : "";
        const rowCls = ["roster-row", `is-${side}`];
        if (showActCol && p.active === false) rowCls.push("is-paused");
        if (!hasExtraCol) rowCls.push("is-compact");
        else if (!showActCol && showMoveCol) rowCls.push("is-move-only");
        return `
          <div class="${rowCls.join(" ")}">
            <span class="roster-code tabular">${prefix}${i + 1}</span>
            <input type="text" class="roster-pos tabular" ${dis} data-player-side="${side}" data-player-idx="${i}" data-player-field="pos" value="${escapeHtml(p.pos)}" placeholder="Pos." maxlength="6" aria-label="${prefix}${i + 1} Position" />
            <input type="text" ${dis} data-player-side="${side}" data-player-idx="${i}" data-player-field="name" value="${escapeHtml(p.name)}" placeholder="${t("playerFallback")} ${i + 1}" maxlength="40" aria-label="${prefix}${i + 1} Name" />
            <input type="text" class="roster-dupr tabular" ${dis} inputmode="decimal" data-player-side="${side}" data-player-idx="${i}" data-player-field="dupr" value="${escapeHtml(p.dupr)}" placeholder="3.50" maxlength="5" aria-label="${prefix}${i + 1} DUPR" />
            ${hasExtraCol ? `<div class="roster-act-cell">${actChk}${moveBtn}</div>` : ""}
          </div>
        `;
      }).join("");
    };
    buildRoster("a", $("rosterListA"));
    buildRoster("b", $("rosterListB"));

    // Rules
    setField("inputSetsToWin", String(state.rules.setsToWin));
    setField("inputTarget", String(state.rules.target));
    setField("inputWinBy", String(state.rules.winBy));
    setField("inputMax", String(state.rules.maxPoints));
    $("inputStrict").checked = Boolean(state.rules.strict);
    $("inputStrict").disabled = !isAdmin;

    // Pairing Preview / Admin inline substitution editor
    const slotOptions = (side, selectedSlot) => {
      const count = getPlayerCount(g, side);
      const pre = side === "a" ? "A" : "B";
      return Array.from({ length: count }, (_, i) => {
        const s = i + 1;
        const p = getPlayer(g, side, s);
        const label = p.name ? `${pre}${s} ${p.name}` : `${pre}${s}`;
        return `<option value="${s}" ${s === selectedSlot ? "selected" : ""}>${escapeHtml(label)}</option>`;
      }).join("");
    };
    const courtOptions = (selectedCourt) => {
      const maxC = Math.max(selectedCourt, g.courtStart + g.courtCount - 1, 4);
      return Array.from({ length: maxC }, (_, i) => `<option value="${i + 1}" ${i + 1 === selectedCourt ? "selected" : ""}>C${i + 1}</option>`).join("");
    };

    $("pairingPreviewTable").innerHTML = `
      <thead>
        <tr>
          <th class="num">${t("roundLabel")}</th>
          <th class="num">${t("colCourt")}</th>
          <th>${escapeHtml(gTeamA)}</th>
          <th class="num">vs</th>
          <th>${escapeHtml(gTeamB)}</th>
        </tr>
      </thead>
      <tbody>
        ${g.matches.map((m) => {
          const dA = getPairAvgDupr(g, "a", m.a);
          const dB = getPairAvgDupr(g, "b", m.b);
          if (isAdmin && m.status !== "final") {
            return `
              <tr>
                <td class="num tabular pp-round">R${m.round}</td>
                <td class="num tabular pp-court">
                  <select class="pp-edit-select pp-court-sel" data-pp-match="${m.id}" data-pp-field="court" aria-label="Court Spiel ${m.id}">${courtOptions(m.court)}</select>
                </td>
                <td class="pp-side pp-side-a" data-side="A">
                  <div class="pp-edit-pair">
                    <select class="pp-edit-select" data-pp-match="${m.id}" data-pp-field="a0" aria-label="A Spieler 1">${slotOptions("a", m.a[0])}</select>
                    <span class="pp-pair-plus">+</span>
                    <select class="pp-edit-select" data-pp-match="${m.id}" data-pp-field="a1" aria-label="A Spieler 2">${slotOptions("a", m.a[1])}</select>
                  </div>
                </td>
                <td class="num pp-vs">:</td>
                <td class="pp-side pp-side-b" data-side="B">
                  <div class="pp-edit-pair">
                    <select class="pp-edit-select" data-pp-match="${m.id}" data-pp-field="b0" aria-label="B Spieler 1">${slotOptions("b", m.b[0])}</select>
                    <span class="pp-pair-plus">+</span>
                    <select class="pp-edit-select" data-pp-match="${m.id}" data-pp-field="b1" aria-label="B Spieler 2">${slotOptions("b", m.b[1])}</select>
                  </div>
                </td>
              </tr>
            `;
          }
          return `
            <tr>
              <td class="num tabular pp-round">R${m.round}</td>
              <td class="num tabular pp-court">Court ${m.court}</td>
              <td class="pp-side pp-side-a" data-side="A"><strong>${escapeHtml(getPairDisplay(g, "a", m.a, m))}</strong> <span class="pp-meta">(${getPairCode("a", m.a)}${showDupr && dA !== null ? ` · Ø ${dA.toFixed(2)}` : ""})</span></td>
              <td class="num pp-vs">:</td>
              <td class="pp-side pp-side-b" data-side="B"><strong>${escapeHtml(getPairDisplay(g, "b", m.b, m))}</strong> <span class="pp-meta">(${getPairCode("b", m.b)}${showDupr && dB !== null ? ` · Ø ${dB.toFixed(2)}` : ""})</span></td>
            </tr>
          `;
        }).join("")}
      </tbody>
    `;
  }

  function renderProtocolView() {
    const groups = getVisibleGroups();
    const multiGroup = getGroups().length >= 2;
    const sum = computeSummaryForGroups(groups);
    const maxSets = getMaxSets();
    const showDupr = state.showDupr !== false;
    const canEditProtocol = authRole === "scorer" || authRole === "admin";

    const multiTeam = getTeams().length >= 3;
    const isGesamtMultiTeam = multiTeam && activeGroupId === "all";
    const singleG = groups[0];
    const pTeamA = isGesamtMultiTeam ? t("teamALabel") : getGroupTeamName(singleG, "a");
    const pTeamB = isGesamtMultiTeam ? t("teamBLabel") : getGroupTeamName(singleG, "b");

    const badge = $("protocolWinnerBadge");
    badge.classList.remove("is-a", "is-b");
    if (isGesamtMultiTeam) {
      const top = computeClubStandings()[0];
      badge.textContent = top && top.ties > 0 ? `#1 ${top.name} (${top.pts} ${t("colPts")})` : t("noDataYet");
      if (top && top.ties > 0) badge.classList.add("is-a");
    } else if (sum.completed === 0 && sum.setsA === 0 && sum.setsB === 0) badge.textContent = t("noDataYet");
    else if (!sum.leader) badge.textContent = t("tieLabel");
    else {
      const winnerName = sum.leader === "a" ? pTeamA : pTeamB;
      badge.textContent = `${t("winnerPrefix")}: ${winnerName} (${sum.matchesA}:${sum.matchesB})`;
      badge.classList.add(sum.leader === "a" ? "is-a" : "is-b");
    }

    const colSpanAll = 6 + (maxSets > 1 ? 3 : 1);
    const protocolBodyHtml = groups.map((g) => {
      const gSum = isGesamtMultiTeam ? computeSummaryForGroups([g]) : null;
      const tieSep = isGesamtMultiTeam
        ? `<tr class="pt-tie-sep"><td colspan="${colSpanAll}"><div class="pt-tie-sep-inner"><span>${escapeHtml(getGroupTeamName(g, "a"))} vs ${escapeHtml(getGroupTeamName(g, "b"))}</span><span class="tabular">${gSum.matchesA} : ${gSum.matchesB} · ${gSum.completed}/${gSum.total}</span></div></td></tr>`
        : "";
      const rowsHtml = g.matches.map((m) => {
        const st = computeMatchStats(m);
        const gameA = m.status === "final" && st.winner === "a" ? 1 : 0;
        const gameB = m.status === "final" && st.winner === "b" ? 1 : 0;
        const fmtSet = (i) => { const s = m.sets[i]; return !s || s.a === null || s.b === null ? "–" : `${s.a}:${s.b}`; };
        const gChip = multiGroup && !isGesamtMultiTeam ? `<span class="group-chip">${escapeHtml(getGroupShortTag(g))}</span>` : "";
        return `
          <tr class="${st.playedSets ? "has-score" : "is-empty"}">
            <td class="num pt-id">${gChip}#${m.id}</td>
            <td class="num pt-rc">R${m.round}·C${m.court}</td>
            <td class="col-pair pt-pair pt-pair-a ${st.winner === "a" ? "cell-team-a" : ""}" data-side="A">${escapeHtml(getPairDisplay(g, "a", m.a, m))}</td>
            <td class="col-pair pt-pair pt-pair-b ${st.winner === "b" ? "cell-team-b" : ""}" data-side="B">${escapeHtml(getPairDisplay(g, "b", m.b, m))}</td>
            <td class="num pt-set ${fmtSet(0) === "–" ? "is-empty" : ""}" data-label="S1">${fmtSet(0)}</td>
            ${maxSets > 1 ? `<td class="num pt-set ${fmtSet(1) === "–" ? "is-empty" : ""}" data-label="S2">${fmtSet(1)}</td><td class="num pt-set ${fmtSet(2) === "–" ? "is-empty" : ""}" data-label="S3">${fmtSet(2)}</td>` : ""}
            <td class="num pt-sets ${!st.playedSets ? "is-empty" : ""}" data-label="${t("colSets")}">${st.playedSets ? `${st.setsA}:${st.setsB}` : "–"}</td>
            <td class="num pt-games ${m.status !== "final" ? "is-empty" : ""}" data-label="${t("colGames")}">${m.status === "final" ? `${gameA}:${gameB}` : "–"}</td>
          </tr>
        `;
      }).join("");
      return tieSep + rowsHtml;
    }).join("");

    $("protocolTable").innerHTML = `
      <thead>
        <tr>
          <th class="num">${t("colNo")}</th>
          <th class="num">${t("colCourt")}</th>
          <th class="col-pair">${escapeHtml(pTeamA)}</th>
          <th class="col-pair">${escapeHtml(pTeamB)}</th>
          <th class="num">${t("setLabel")} 1</th>
          ${maxSets > 1 ? `<th class="num">${t("setLabel")} 2</th><th class="num">${t("setLabel")} 3</th>` : ""}
          <th class="num">${t("colSets")}</th>
          <th class="num">${t("colGames")}</th>
        </tr>
      </thead>
      <tbody>${protocolBodyHtml}</tbody>
      <tfoot>
        <tr>
          <td colspan="4" class="pt-sum-label">${t("colSum")}</td>
          <td class="num pt-sum-val" colspan="${maxSets}" data-label="${t("printBallsLabel")}">${sum.ballsA} : ${sum.ballsB}</td>
          <td class="num pt-sum-val" data-label="${t("colSets")}">${sum.setsA} : ${sum.setsB}</td>
          <td class="num pt-sum-val" data-label="${t("colGames")}">${sum.matchesA} : ${sum.matchesB}</td>
        </tr>
      </tfoot>
    `;

    if (!showDupr && statsSort.key === "dupr") statsSort = { key: "order", dir: "asc" };
    const rawStats = computePlayerStatsForGroups(groups).map((p, idx) => ({ ...p, _idx: idx }));
    const mult = statsSort.dir === "asc" ? 1 : -1;
    const stats = [...rawStats].sort((a, b) => {
      const diffA = a.ballsFor - a.ballsAgainst;
      const diffB = b.ballsFor - b.ballsAgainst;
      const setDiffA = a.setsWon - a.setsLost;
      const setDiffB = b.setsWon - b.setsLost;
      switch (statsSort.key) {
        case "player": return mult * a.name.localeCompare(b.name, "de", { sensitivity: "base" }) || (a._idx - b._idx);
        case "dupr": {
          const da = a.dupr ? Number(a.dupr) : -1;
          const db = b.dupr ? Number(b.dupr) : -1;
          if (da === db) return a._idx - b._idx;
          if (da < 0) return 1;
          if (db < 0) return -1;
          return mult * (da - db);
        }
        case "games": return mult * (a.won - b.won || (a.played ? a.won / a.played : 0) - (b.played ? b.won / b.played : 0) || setDiffA - setDiffB || diffA - diffB) || (a._idx - b._idx);
        case "sets": return mult * (setDiffA - setDiffB || a.setsWon - b.setsWon || diffA - diffB) || (a._idx - b._idx);
        case "balls": return mult * (a.ballsFor - b.ballsFor || diffA - diffB) || (a._idx - b._idx);
        case "diff": return mult * (diffA - diffB || a.won - b.won || a.ballsFor - b.ballsFor) || (a._idx - b._idx);
        default: return a._idx - b._idx;
      }
    });

    const sortIcon = (key) => `<span class="${statsSort.key === key ? `sort-ind is-${statsSort.dir}` : "sort-ind"}" aria-hidden="true"></span>`;
    const ariaSort = (key) => statsSort.key === key ? (statsSort.dir === "asc" ? "ascending" : "descending") : "none";

    $("playerStatsTable").innerHTML = `
      <thead>
        <tr>
          <th class="ps-col-player" aria-sort="${ariaSort(statsSort.key === "dupr" ? "dupr" : "player")}">
            <div class="ps-head-stack">
              <button type="button" class="sort-btn ${statsSort.key === "player" ? "is-active" : ""}" data-stats-sort="player"><span>${t("colPlayer")}</span>${sortIcon("player")}</button>
              ${showDupr ? `<button type="button" class="sort-btn sort-sub-btn ${statsSort.key === "dupr" ? "is-active" : ""}" data-stats-sort="dupr"><span>DUPR</span>${sortIcon("dupr")}</button>` : ""}
            </div>
          </th>
          <th class="num" aria-sort="${ariaSort("games")}"><button type="button" class="sort-btn is-num ${statsSort.key === "games" ? "is-active" : ""}" data-stats-sort="games"><span>${t("colGames")}</span>${sortIcon("games")}</button></th>
          <th class="num" aria-sort="${ariaSort("sets")}"><button type="button" class="sort-btn is-num ${statsSort.key === "sets" ? "is-active" : ""}" data-stats-sort="sets"><span>${t("colSets")}</span>${sortIcon("sets")}</button></th>
          <th class="num" aria-sort="${ariaSort("balls")}"><button type="button" class="sort-btn is-num ${statsSort.key === "balls" ? "is-active" : ""}" data-stats-sort="balls"><span>${t("printBallsLabel")}</span>${sortIcon("balls")}</button></th>
          <th class="num" aria-sort="${ariaSort("diff")}"><button type="button" class="sort-btn is-num ${statsSort.key === "diff" ? "is-active" : ""}" data-stats-sort="diff"><span>${t("colDiff")}</span>${sortIcon("diff")}</button></th>
        </tr>
      </thead>
      <tbody>
        ${stats.map((p) => {
          const diff = p.ballsFor - p.ballsAgainst;
          const metaBits = [];
          if (p.multiGroup) metaBits.push(escapeHtml(p.groupTag));
          metaBits.push(escapeHtml(p.team));
          if (showDupr && p.dupr) metaBits.push(`DUPR ${escapeHtml(p.dupr)}`);
          return `
            <tr>
              <td class="ps-col-player">
                <div class="ps-player-cell">
                  <span class="ps-code ${p.badgeTone === "a" ? "is-a" : p.badgeTone === "b" ? "is-b" : "is-c"}">${p.code}</span>
                  <div class="ps-player-info">
                    <span class="ps-name">${escapeHtml(p.name)}</span>
                    <span class="ps-meta tabular">${metaBits.join(" · ")}</span>
                  </div>
                </div>
              </td>
              <td class="num">${p.won}/${p.played}</td>
              <td class="num">${p.setsWon}:${p.setsLost}</td>
              <td class="num">${p.ballsFor}:${p.ballsAgainst}</td>
              <td class="num ${diff > 0 ? "cell-win" : ""}">${diff > 0 ? `+${diff}` : diff}</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    `;

    // Notes belong to the active single group (or first group in Gesamt)
    const noteGroup = groups[0];
    const noteText = (noteGroup?.notes || "").trim();
    $("inputNotes").value = noteGroup?.notes || "";
    $("inputNotes").disabled = !canEditProtocol;
    if ($("readonlyNotesText")) $("readonlyNotesText").textContent = noteText;
    if ($("notesPanel")) $("notesPanel").style.display = (canEditProtocol || noteText) ? "" : "none";
  }

  /* Official SG Dietzenbach A4 Portrait Print Sheet (1 page per tie with its exact Team A vs Team B!) */
  function renderPrintSheet() {
    const groups = getVisibleGroups();
    const totalPages = groups.length;
    const showDupr = state.showDupr !== false;
    const dateFmt = state.meta.date ? state.meta.date.split("-").reverse().join(".") : "";

    $("printSheet").innerHTML = groups.map((g, gIdx) => {
      const rawTeamA = getGroupTeamName(g, "a");
      const rawTeamB = getGroupTeamName(g, "b");
      const teamALabel = escapeHtml(rawTeamA);
      const teamBLabel = escapeHtml(rawTeamB);
      const isFour = g.preset === "liga4";
      const isSix = g.preset === "freundschaft6";
      const sum = computeSummaryForGroups([g]);
      const nA = getPlayerCount(g, "a");
      const nB = getPlayerCount(g, "b");
      const rosterRowsCount = Math.max(nA, nB);
      const isCompact = g.matches.length > 6 || rosterRowsCount > 6;
      const modeLabel = isFour
        ? "Doppel (4 Spieler / Mannschaft)"
        : isSix
          ? "Doppel (6 Spieler)"
          : `Doppel (${nA} vs ${nB} Spieler · Flexibel)`;
      const groupSuffix = totalPages > 1 ? ` · ${escapeHtml(g.name)}` : "";
      const lineupTitle = isFour
        ? `Aufstellung (4 Spieler pro Mannschaft)${groupSuffix}`
        : isSix
          ? `Aufstellung (6 Spieler)${groupSuffix}`
          : `Aufstellung (${nA} vs ${nB} Spieler)${groupSuffix}`;
      const pairSub = isFour ? "Spieler/in 1 / 2" : "Spieler 1 / Spieler 2";
      const footerLeft = isFour
        ? `SG Dietzenbach Pickleball – Freundschaftsspiel (4 Spieler pro Mannschaft)${groupSuffix}`
        : `SG Dietzenbach Pickleball – Freundschaftsspiel${groupSuffix}`;

      const buildRosterTable = (side) => {
        const teamName = side === "a" ? teamALabel : teamBLabel;
        const prefix = side === "a" ? "A" : "B";
        const ownCount = getPlayerCount(g, side);
        const rows = Array.from({ length: rosterRowsCount }, (_, i) => {
          const exists = i < ownCount;
          const p = exists ? getPlayer(g, side, i + 1) : { name: "", dupr: "" };
          const duprCell = exists && showDupr && p.dupr ? escapeHtml(p.dupr) : "";
          const posCell = `<td class="pr-pos">${exists ? `<strong>${prefix}${i + 1}:</strong>` : ""}</td>`;
          const nameCell = `<td class="pr-left">${exists ? escapeHtml(p.name) : ""}</td>`;
          const duprTd = `<td class="pr-dupr">${duprCell}</td>`;
          return `<tr>${side === "a" ? posCell + nameCell + duprTd : duprTd + nameCell + posCell}</tr>`;
        }).join("");
        const headCols = side === "a"
          ? `<th class="pr-pos">Pos.</th><th>Name</th><th class="pr-dupr">DUPR-ID /<br />Wert</th>`
          : `<th class="pr-dupr">DUPR-ID /<br />Wert</th><th>Name</th><th class="pr-pos">Pos.</th>`;
        return `
          <table class="pr-table pr-roster-table">
            <thead>
              <tr class="pr-group-head"><th colspan="3">${teamName}</th></tr>
              <tr class="pr-col-head">${headCols}</tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        `;
      };

      const matchRows = g.matches.map((m) => {
        const st = computeMatchStats(m);
        const cellSet = (si) => {
          const s = m.sets[si];
          return s && s.a !== null && s.b !== null ? `${s.a} : ${s.b}` : ":";
        };
        const hasNamesA = m.snapshotA || getPlayer(g, "a", m.a[0]).name || getPlayer(g, "a", m.a[1]).name;
        const hasNamesB = m.snapshotB || getPlayer(g, "b", m.b[0]).name || getPlayer(g, "b", m.b[1]).name;
        const pairA = hasNamesA ? escapeHtml(getPairDisplay(g, "a", m.a, m)) : `A${m.a[0]} + A${m.a[1]}`;
        const pairB = hasNamesB ? escapeHtml(getPairDisplay(g, "b", m.b, m)) : `B${m.b[0]} + B${m.b[1]}`;
        const gameA = m.status === "final" && st.winner === "a" ? 1 : 0;
        const gameB = m.status === "final" && st.winner === "b" ? 1 : 0;
        return `
          <tr>
            <td class="pr-spiel-no"><strong>${m.id}</strong></td>
            <td>${pairA}</td>
            <td class="pr-dash">–</td>
            <td>${pairB}</td>
            <td>${cellSet(0)}</td>
            <td>${cellSet(1)}</td>
            <td>${cellSet(2)}</td>
            <td>${!st.playedSets ? ":" : `${st.setsA} : ${st.setsB}`}</td>
            <td>${m.status !== "final" ? ":" : `${gameA} : ${gameB}`}</td>
          </tr>
        `;
      }).join("");

      const hasScores = sum.completed > 0 || sum.setsA > 0 || sum.setsB > 0;
      const winnerText = sum.leader ? (sum.leader === "a" ? rawTeamA : rawTeamB) : (sum.completed > 0 ? t("tieLabel") : "");

      return `
        <div class="pr-page ${isCompact ? "pr-compact" : ""}">
          <div class="pr-top">
            <div class="pr-banner">
              <div class="pr-banner-cell">MANNSCHAFTSMATCH</div>
              <div class="pr-banner-mid">
                <div class="pr-club-main">SG DIETZENBACH</div>
                <div class="pr-club-sub">PICKLEBALL</div>
              </div>
              <div class="pr-banner-cell">FREUNDSCHAFTSSPIEL</div>
            </div>
            <div class="pr-meta-grid">
              <div class="pr-meta-item"><span class="pr-meta-label">Datum:</span><span class="pr-meta-line">${escapeHtml(dateFmt)}</span></div>
              <div class="pr-meta-item"><span class="pr-meta-label">Ort:</span><span class="pr-meta-line">${escapeHtml(state.meta.location || "")}</span></div>
              <div class="pr-meta-item"><span class="pr-meta-label">Spielbeginn:</span><span class="pr-meta-line">${escapeHtml(state.meta.time || "")}</span></div>
              <div class="pr-meta-item"><span class="pr-meta-label">Spielmodus:</span><span class="pr-meta-text">${escapeHtml(modeLabel)}</span></div>
            </div>
            <div class="pr-vs-row">
              <div class="pr-team-head">${teamALabel}</div>
              <div class="pr-vs">vs.</div>
              <div class="pr-team-head">${teamBLabel}</div>
            </div>
            <div class="pr-section-title">${lineupTitle}</div>
            <div class="pr-rosters">${buildRosterTable("a")}${buildRosterTable("b")}</div>
            <table class="pr-table pr-results-table">
              <thead>
                <tr class="pr-group-head"><th colspan="9">Ergebnisse${groupSuffix}</th></tr>
                <tr class="pr-col-head">
                  <th class="pr-col-spiel">Spiel</th>
                  <th class="pr-col-pair">${teamALabel}<br /><span class="pr-th-sub">${pairSub}</span></th>
                  <th class="pr-col-vs">vs.</th>
                  <th class="pr-col-pair">${teamBLabel}<br /><span class="pr-th-sub">${pairSub}</span></th>
                  <th class="pr-col-set">Satz 1</th>
                  <th class="pr-col-set">Satz 2</th>
                  <th class="pr-col-set">Satz 3</th>
                  <th class="pr-col-tot">Sätze</th>
                  <th class="pr-col-tot">Spiele</th>
                </tr>
              </thead>
              <tbody>
                ${matchRows}
                <tr class="pr-sum">
                  <td colspan="4" class="pr-sum-label">Summe:</td>
                  <td colspan="3" class="pr-sum-balls">
                    <div class="pr-balls-row"><span>Bälle A:</span><span>${hasScores ? sum.ballsA : ""}</span></div>
                    <div class="pr-balls-row"><span>Bälle B:</span><span>${hasScores ? sum.ballsB : ""}</span></div>
                  </td>
                  <td>${hasScores ? `${sum.setsA} : ${sum.setsB}` : ":"}</td>
                  <td>${hasScores ? `${sum.matchesA} : ${sum.matchesB}` : ":"}</td>
                </tr>
              </tbody>
            </table>
            <div class="pr-winner-row"><span class="pr-winner-label">Sieger:</span><span class="pr-winner-line">${escapeHtml(winnerText)}</span></div>
            <div class="pr-sign-row">
              <div class="pr-sign-col"><div class="pr-sign-line"></div><div class="pr-sign-label">Schiedsrichter</div></div>
              <div class="pr-sign-col"><div class="pr-sign-line"></div><div class="pr-sign-label">${teamALabel} (Unterschrift)</div></div>
              <div class="pr-sign-col"><div class="pr-sign-line"></div><div class="pr-sign-label">${teamBLabel} (Unterschrift)</div></div>
            </div>
            <div class="pr-note-row"><span class="pr-note-label">Bemerkung:</span><span class="pr-note-line">${escapeHtml(g.notes || "")}</span></div>
          </div>
          <div class="pr-footer"><span>${footerLeft}</span><span>Page ${gIdx + 1} of ${totalPages}</span></div>
        </div>
      `;
    }).join("");
  }

  function renderAll() {
    applyTheme();
    applyI18nStatic();
    applyRoleClass();
    renderGroupBar();
    renderHeaderMeta();
    renderScoreboard();
    renderMatchesList();
    renderLineupView();
    renderProtocolView();
    renderPrintSheet();
  }

  function setView(viewName, opts = {}) {
    const { updateHash = true, scrollTop = true } = opts;
    if (!VIEW_TO_HASH[viewName]) viewName = "matches";
    activeView = viewName;
    if (updateHash) {
      const nextHash = VIEW_TO_HASH[viewName];
      if (window.location.hash.toLowerCase() !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
    }
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
    document.querySelectorAll(".nav-pill[data-view], .mobile-tab[data-view]").forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    renderGroupBar();
    refreshAllSegThumbs(false);
    if (viewName === "protocol") renderProtocolView();
    else if (viewName === "lineup") renderLineupView();
    else { renderScoreboard(); renderMatchesList(); }
    if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(msg, allowUndo = false) {
    $("toastMsg").textContent = msg;
    $("toastUndoBtn").hidden = !allowUndo;
    $("toast").classList.add("open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("open"), allowUndo ? 5000 : 2800);
  }

  /* Auth Login Modal */
  function openAuthModal() {
    $("authPasswordInput").value = "";
    $("authError").textContent = "";
    $("authModal").classList.add("open");
    $("authModal").setAttribute("aria-hidden", "false");
    setTimeout(() => $("authPasswordInput").focus(), 100);
  }

  function closeAuthModal() {
    $("authModal").classList.remove("open");
    $("authModal").setAttribute("aria-hidden", "true");
  }

  async function handleAuthSubmit(e) {
    e.preventDefault();
    const password = $("authPasswordInput").value;
    if (!password) return;
    $("authError").textContent = "";
    const res = await apiFetch("/api/auth", { method: "POST", body: JSON.stringify({ password }) });
    if (!res.ok) {
      $("authError").textContent = res.status === 503 ? t("authNotConfigured") : res.status === 429 ? t("authRateLimited") : t("authWrongPw");
      return;
    }
    authRole = res.data.role;
    adminDirty = false;
    closeAuthModal();
    renderAll();
    showToast(t("toastLoggedIn", { role: authRole === "admin" ? t("roleAdmin") : t("roleScorer") }));
  }

  async function handleLogout() {
    await apiFetch("/api/auth", { method: "DELETE" });
    authRole = "viewer";
    adminDirty = false;
    renderAll();
    showToast(t("toastLoggedOut"));
  }

  /* Admin Save & Group Helpers */
  async function saveAdminState() {
    if (authRole !== "admin") return openAuthModal();
    const res = await apiFetch("/api/admin/state", {
      method: "PUT",
      body: JSON.stringify({
        showDupr: state.showDupr !== false,
        meta: state.meta,
        rules: state.rules,
        teams: state.teams,
        groups: state.groups,
        syncTeamRosterGroupId: getAdminGroup().id
      })
    });
    if (!res.ok) {
      showToast(res.status === 401 || res.status === 403 ? t("adminOnlyNotice") : t("authNetworkErr"));
      return;
    }
    state = res.data.state;
    adminDirty = false;
    renderAll();
    showToast(t("adminSavedToast"));
  }

  function splitPlayersByDupr(mode) {
    const groups = getGroups();
    if (groups.length < 2) return;
    for (const side of ["a", "b"]) {
      const key = side === "a" ? "playersA" : "playersB";
      const pool = [];
      for (const g of groups) {
        const count = getPlayerCount(g, side);
        for (let i = 0; i < count; i++) {
          const p = g[key][i];
          if (p && (p.name?.trim() || p.dupr)) pool.push({ ...p });
        }
      }
      pool.sort((x, y) => (Number(normalizeDuprValue(y.dupr)) || 0) - (Number(normalizeDuprValue(x.dupr)) || 0));
      // Clear target slots
      for (const g of groups) {
        const count = getPlayerCount(g, side);
        for (let i = 0; i < count; i++) g[key][i] = { slot: i + 1, pos: String(i + 1), name: "", dupr: "", active: true };
      }
      if (mode === "top") {
        let cursor = 0;
        for (const g of groups) {
          const count = getPlayerCount(g, side);
          for (let i = 0; i < count && cursor < pool.length; i++) {
            g[key][i] = { ...pool[cursor++], slot: i + 1, pos: String(i + 1) };
          }
        }
      } else {
        // Snake draft: 0,1,1,0,0,1... across N groups
        const cursors = groups.map(() => 0);
        for (let i = 0; i < pool.length; i++) {
          const wave = Math.floor(i / groups.length);
          const idxInWave = i % groups.length;
          const gIdx = wave % 2 === 0 ? idxInWave : groups.length - 1 - idxInWave;
          const g = groups[gIdx];
          const maxC = getPlayerCount(g, side);
          if (cursors[gIdx] < maxC) {
            const slotIdx = cursors[gIdx]++;
            g[key][slotIdx] = { ...pool[i], slot: slotIdx + 1, pos: String(slotIdx + 1) };
          }
        }
      }
    }
    adminDirty = true;
    renderAll();
    showToast(t("toastSplitDone"));
  }

  /* Score Modal (Scorer Role Only) */
  function deriveStatusFromDraft() {
    if (!modalDraft) return "scheduled";
    const maxSets = getMaxSets();
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    let hasAnyScore = false, sa = 0, sb = 0;
    for (let i = 0; i < maxSets; i++) {
      const s = modalDraft.sets[i];
      if (!s || (s.a === null && s.b === null)) continue;
      if (s.a !== null || s.b !== null) hasAnyScore = true;
      const check = validateSetScore(s.a, s.b);
      if (check.valid && !check.empty) {
        if (check.winner === "a") sa++;
        else if (check.winner === "b") sb++;
      }
    }
    if (!hasAnyScore) return "scheduled";
    if (sa >= setsToWin || sb >= setsToWin) return "final";
    return "live";
  }

  function applyAutoStatus() {
    if (!modalDraft || modalStatusManual) return;
    modalDraft.status = deriveStatusFromDraft();
  }

  function openScoreModal(groupId, matchId, triggerEl = null) {
    if (authRole !== "scorer") return;
    const g = getGroupById(groupId);
    const match = g.matches.find((m) => m.id === Number(matchId));
    if (!match) return;
    lastTriggerEl = triggerEl || document.activeElement;
    modalGroupId = g.id;
    modalMatchId = match.id;
    modalStatusManual = false;
    modalDraft = {
      status: match.status || "scheduled",
      sets: match.sets.map((s) => ({ a: s.a, b: s.b })),
      note: match.note || ""
    };

    const maxSets = getMaxSets();
    const { sa: initSa, sb: initSb } = getDraftSetTally();
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    const isDecided = initSa >= setsToWin || initSb >= setsToWin;
    let firstEmpty = 0;
    if (!isDecided) {
      for (let i = 0; i < maxSets; i++) {
        if (modalDraft.sets[i].a === null && modalDraft.sets[i].b === null) { firstEmpty = i; break; }
      }
    }
    modalActiveSet = firstEmpty;

    const gPrefix = getGroups().length >= 2 ? `${g.name} · ` : "";
    $("scoreModalMeta").textContent = `${gPrefix}Runde ${match.round} · Court ${match.court} · ${state.rules.target} (+${state.rules.winBy}), max ${state.rules.maxPoints}`;
    $("scoreModalTitle").textContent = `${t("matchLabel")} ${match.id}`;
    $("sheetPlayersA").textContent = getPairDisplay(g, "a", match.a, match);
    $("sheetPlayersB").textContent = getPairDisplay(g, "b", match.b, match);
    $("editorTeamALabel").textContent = getGroupTeamName(g, "a");
    $("editorTeamBLabel").textContent = getGroupTeamName(g, "b");
    $("scoreNoteInput").value = modalDraft.note;

    $("scoreInputA").max = String(state.rules.maxPoints);
    $("scoreInputB").max = String(state.rules.maxPoints);
    const quickVals = Array.from(new Set([
      Number(state.rules.target),
      Math.min(Number(state.rules.maxPoints), Number(state.rules.target) + Number(state.rules.winBy)),
      Number(state.rules.maxPoints)
    ])).sort((x, y) => x - y);
    const buildChips = (side) => quickVals.map((v) => `<button type="button" class="quick-chip tabular" data-quick-side="${side}" data-quick-val="${v}">${v}</button>`).join("");
    $("quickChipsA").innerHTML = buildChips("a");
    $("quickChipsB").innerHTML = buildChips("b");

    syncModalUI(true);
    $("scoreModal").classList.add("open");
    $("scoreModal").setAttribute("aria-hidden", "false");
    setTimeout(() => { if (window.innerWidth > 768) $("scoreInputA").focus(); }, 100);
  }

  function closeScoreModal() {
    $("scoreModal").classList.remove("open");
    $("scoreModal").setAttribute("aria-hidden", "true");
    modalGroupId = null;
    modalMatchId = null;
    modalDraft = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  function getDraftSetTally() {
    const maxSets = getMaxSets();
    let sa = 0, sb = 0;
    for (let i = 0; i < maxSets; i++) {
      const s = modalDraft.sets[i];
      const check = validateSetScore(s.a, s.b);
      if (check.valid && !check.empty) {
        if (check.winner === "a") sa++;
        else if (check.winner === "b") sb++;
      }
    }
    return { sa, sb };
  }

  function syncModalUI(instantThumb = false) {
    if (!modalDraft) return;
    const maxSets = getMaxSets();
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    const { sa, sb } = getDraftSetTally();
    const decided = sa >= setsToWin || sb >= setsToWin;

    $("sheetSetsA").textContent = String(sa);
    $("sheetSetsB").textContent = String(sb);
    document.querySelectorAll('[data-seg="status"] .seg-tab').forEach((btn) => {
      const active = btn.dataset.status === modalDraft.status;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    positionSegThumb(document.querySelector('[data-seg="status"]'), instantThumb);

    const setTabsEl = $("setTabs");
    setTabsEl.style.display = maxSets > 1 ? "grid" : "none";
    setTabsEl.innerHTML = Array.from({ length: maxSets }, (_, i) => {
      const s = modalDraft.sets[i];
      const hasScore = s.a !== null || s.b !== null;
      const muted = i === 2 && decided && !hasScore;
      return `<button type="button" role="tab" aria-selected="${i === modalActiveSet}" class="set-tab ${i === modalActiveSet ? "active" : ""} ${muted ? "is-muted" : ""}" data-select-set="${i}"><span class="set-tab-label">${t("setLabel")} ${i + 1}</span><span class="set-tab-score tabular">${hasScore ? `${s.a ?? "–"}:${s.b ?? "–"}` : "– : –"}</span></button>`;
    }).join("");

    const cur = modalDraft.sets[modalActiveSet] || { a: null, b: null };
    $("scoreInputA").value = cur.a === null ? "" : String(cur.a);
    $("scoreInputB").value = cur.b === null ? "" : String(cur.b);
    document.querySelectorAll("[data-quick-side]").forEach((chip) => {
      chip.classList.toggle("active", cur[chip.dataset.quickSide] === Number(chip.dataset.quickVal));
    });

    const sideAEl = $("editorSideA");
    const sideBEl = $("editorSideB");
    sideAEl.classList.remove("is-winner-a");
    sideBEl.classList.remove("is-winner-b");
    const valEl = $("scoreValidation");
    valEl.classList.remove("is-error", "is-ok");

    if (modalDraft.status === "scheduled") { valEl.textContent = ""; return; }
    const res = validateSetScore(cur.a, cur.b);
    if (res.empty) {
      if (modalActiveSet === 2 && decided) { valEl.textContent = t("valMatchDecided", { sa, sb }); valEl.classList.add("is-ok"); }
      else valEl.textContent = "";
      return;
    }
    if (modalDraft.status === "live") { valEl.textContent = t("valSetLive", { set: `${t("setLabel")} ${modalActiveSet + 1}`, a: cur.a ?? 0, b: cur.b ?? 0 }); return; }
    if (!res.valid) { valEl.textContent = t(res.code, res.vars || {}); valEl.classList.add("is-error"); }
    else {
      if (res.winner === "a") sideAEl.classList.add("is-winner-a");
      else if (res.winner === "b") sideBEl.classList.add("is-winner-b");
      const gModal = modalGroupId ? getGroupById(modalGroupId) : getGroups()[0];
      valEl.textContent = t("valSetOk", { team: res.winner === "a" ? getGroupTeamName(gModal, "a") : getGroupTeamName(gModal, "b"), set: `${t("setLabel")} ${modalActiveSet + 1}`, a: res.a, b: res.b });
      valEl.classList.add("is-ok");
    }
  }

  function updateDraftScore(side, rawValue) {
    if (!modalDraft) return;
    const trimmed = String(rawValue).trim();
    if (trimmed === "") modalDraft.sets[modalActiveSet][side] = null;
    else {
      const n = Number(trimmed);
      if (Number.isFinite(n)) modalDraft.sets[modalActiveSet][side] = Math.max(0, Math.min(99, Math.round(n)));
    }
    applyAutoStatus();
    syncModalUI(false);
  }

  async function handleSaveScore(e) {
    e.preventDefault();
    if (!modalDraft || modalMatchId === null || !modalGroupId) return;
    const maxSets = getMaxSets();
    if (modalDraft.status === "final") {
      for (let i = 0; i < maxSets; i++) {
        const res = validateSetScore(modalDraft.sets[i].a, modalDraft.sets[i].b);
        if (!res.valid) {
          modalActiveSet = i;
          syncModalUI(false);
          $("scoreValidation").textContent = t(res.code, res.vars || {});
          $("scoreValidation").classList.add("is-error");
          return;
        }
      }
    }

    const g = getGroupById(modalGroupId);
    const prevMatch = JSON.parse(JSON.stringify(g.matches.find((m) => m.id === modalMatchId)));
    const payloadMatch = {
      id: modalMatchId,
      status: modalDraft.status,
      sets: modalDraft.status === "scheduled"
        ? [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }]
        : modalDraft.sets.map((s) => ({ a: s.a === "" ? null : s.a, b: s.b === "" ? null : s.b })),
      note: $("scoreNoteInput").value.trim()
    };

    const res = await apiFetch("/api/score", { method: "PUT", body: JSON.stringify({ groupId: modalGroupId, matchId: modalMatchId, match: payloadMatch }) });
    if (!res.ok) {
      showToast(res.status === 401 || res.status === 403 ? t("scorerOnlyToast") : t("authNetworkErr"));
      return;
    }

    state = res.data.state;
    undoPayload = { groupId: modalGroupId, matchId: modalMatchId, match: prevMatch };
    const savedG = getGroupById(modalGroupId);
    const st = computeMatchStats(savedG.matches.find((m) => m.id === modalMatchId));
    const savedId = modalMatchId;
    renderAll();
    closeScoreModal();
    showToast(t("toastSaved", { id: savedId, sa: st.setsA, sb: st.setsB }), true);
  }

  async function persistProtocol(patch) {
    if (authRole === "viewer") return;
    const g = getVisibleGroups()[0];
    const res = await apiFetch("/api/protocol", { method: "PUT", body: JSON.stringify({ groupId: g.id, ...patch }) });
    if (res.ok && res.data.state) {
      state = res.data.state;
      renderPrintSheet();
    }
  }

  function bindEvents() {
    $("brandLogoBtn").addEventListener("click", (e) => { e.stopPropagation(); openShareModal(); });
    $("brandTextLink").addEventListener("click", (e) => { e.preventDefault(); setView("matches"); });
    $("closeShareModalBtn").addEventListener("click", closeShareModal);
    $("shareVersionText").addEventListener("click", () => {
      if (!loadedVersion.shortSha) return;
      showCommitSha = !showCommitSha;
      updateShareVersionText();
    });
    $("copyAppUrlBtn").addEventListener("click", copyAppUrl);
    $("shareModal").addEventListener("click", (e) => { if (e.target === $("shareModal")) closeShareModal(); });
    $("updateNowBtn").addEventListener("click", () => { window.location.reload(); });
    window.addEventListener("hashchange", () => {
      const next = readViewFromHash();
      if (next !== activeView) setView(next, { updateHash: false });
    });
    document.querySelectorAll("[data-view]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => { prefs.lang = btn.dataset.lang; savePrefs(); renderAll(); });
    });

    $("themeToggleBtn").addEventListener("click", () => {
      prefs.theme = prefs.theme === "dark" ? "light" : "dark";
      savePrefs();
      applyTheme();
    });

    $("roleAuthBtn").addEventListener("click", () => {
      if (authRole === "viewer") openAuthModal();
      else handleLogout();
    });

    $("saveAdminBtn").addEventListener("click", saveAdminState);
    $("printProtocolBtn").addEventListener("click", () => { renderPrintSheet(); window.print(); });

    $("scoreActionBtn").addEventListener("click", (e) => {
      if (authRole !== "scorer") return;
      for (const g of getVisibleGroups()) {
        const next = g.matches.find((m) => m.status !== "final");
        if (next) return openScoreModal(g.id, next.id, e.currentTarget);
      }
    });

    // Global group switcher bar
    $("groupBar").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-group]");
      if (!btn) return;
      const gid = btn.dataset.selectGroup;
      if (activeView === "lineup") adminGroupId = gid === "all" ? getGroups()[0].id : gid;
      else activeGroupId = gid;
      courtFilter = "all";
      renderAll();
    });

    // Admin group tabs & management
    $("adminGroupTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-admin-group]");
      if (!btn) return;
      adminGroupId = btn.dataset.adminGroup;
      renderLineupView();
      renderGroupBar();
    });

    $("addGroupBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || getGroups().length >= MAX_GROUPS) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "addGroup", preset: "liga4", courtCount: 2 }) });
      if (res.ok) {
        state = res.data.state;
        adminGroupId = state.groups[state.groups.length - 1].id;
        adminDirty = false;
        renderAll();
      }
    });

    $("removeGroupBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || getGroups().length <= 1) return;
      if (!window.confirm(t("confirmRemoveGroup"))) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "removeGroup", groupId: adminGroupId }) });
      if (res.ok) {
        state = res.data.state;
        adminGroupId = state.groups[0].id;
        activeGroupId = "all";
        adminDirty = false;
        renderAll();
      }
    });

    $("splitTopBtn").addEventListener("click", () => { if (authRole === "admin") splitPlayersByDupr("top"); });
    $("splitSnakeBtn").addEventListener("click", () => { if (authRole === "admin") splitPlayersByDupr("snake"); });

    // Mobile sticky court strip
    $("mobileCourtStrip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mcs-court]");
      if (!btn) return;
      const c = btn.dataset.mcsCourt;
      if (activeView !== "matches") { courtFilter = c; setView("matches"); }
      else { courtFilter = courtFilter === c ? "all" : c; renderMatchesList(); }
    });

    // Dynamic court filter pills
    $("courtFilterPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-court-filter]");
      if (!btn) return;
      courtFilter = btn.dataset.courtFilter;
      renderMatchesList();
    });

    // Match card click
    $("matchesList").addEventListener("click", (e) => {
      const card = e.target.closest("[data-open-match]");
      if (!card) return;
      openScoreModal(card.dataset.openGroup, card.dataset.openMatch, card);
    });

    // Auth modal
    $("closeAuthModalBtn").addEventListener("click", closeAuthModal);
    $("cancelAuthBtn").addEventListener("click", closeAuthModal);
    $("authModal").addEventListener("click", (e) => { if (e.target === $("authModal")) closeAuthModal(); });
    $("authForm").addEventListener("submit", handleAuthSubmit);

    // Teams management (add/rename/remove clubs + Round-Robin generator)
    $("teamsEditorList").addEventListener("input", (e) => {
      if (authRole !== "admin") return;
      const inp = e.target.closest("[data-team-name-id]");
      if (!inp) return;
      const tm = getTeams().find((x) => x.id === inp.dataset.teamNameId);
      if (!tm) return;
      tm.name = inp.value;
      if (state.teams[0]) state.meta.teamA = state.teams[0].name;
      if (state.teams[1]) state.meta.teamB = state.teams[1].name;
      adminDirty = true;
      const g = getAdminGroup();
      $("rosterTitleA").textContent = getGroupTeamName(g, "a");
      $("rosterTitleB").textContent = getGroupTeamName(g, "b");
      renderScoreboard();
      renderPrintSheet();
    });
    $("teamsEditorList").addEventListener("click", async (e) => {
      if (authRole !== "admin") return;
      const btn = e.target.closest("[data-remove-team-id]");
      if (!btn || !window.confirm(t("confirmRemoveTeam"))) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "removeTeam", teamId: btn.dataset.removeTeamId }) });
      if (res.ok) { state = res.data.state; adminGroupId = state.groups[0].id; activeGroupId = "all"; adminDirty = false; renderAll(); }
    });
    $("addTeamBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || getTeams().length >= MAX_TEAMS) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "addTeam" }) });
      if (res.ok) { state = res.data.state; adminDirty = false; renderAll(); }
    });
    $("generateRoundRobinBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || getTeams().length < 2) return;
      if (!window.confirm(t("confirmRoundRobin"))) return;
      const g = getAdminGroup();
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "generateRoundRobin", preset: g.preset, courtCount: g.courtCount }) });
      if (res.ok) { state = res.data.state; adminGroupId = state.groups[0].id; activeGroupId = "all"; adminDirty = false; renderAll(); }
    });
    $("inputGroupTeamA").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      g.teamAId = e.target.value;
      const tm = getTeamById(g.teamAId);
      if (tm?.players) g.playersA = tm.players.map((p) => ({ ...p }));
      adminDirty = true;
      renderAll();
    });
    $("inputGroupTeamB").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      g.teamBId = e.target.value;
      const tm = getTeamById(g.teamBId);
      if (tm?.players) g.playersB = tm.players.map((p) => ({ ...p }));
      adminDirty = true;
      renderAll();
    });

    // Admin global toggle
    $("inputShowDupr").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      state.showDupr = e.target.checked;
      adminDirty = true;
      renderAll();
    });

    // Admin group format pills
    $("presetPills").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-preset]");
      if (!btn || authRole !== "admin" || btn.hidden) return;
      const g = getAdminGroup();
      const nextPreset = btn.dataset.preset;
      if (g.preset === nextPreset) return;
      g.preset = nextPreset;
      if (nextPreset === "liga4") { g.playerCountA = 4; g.playerCountB = 4; g.matches = buildPresetMatches("liga4", g.courtCount, g.courtStart); }
      else if (nextPreset === "freundschaft6") { g.playerCountA = 6; g.playerCountB = 6; g.matches = buildPresetMatches("freundschaft6", g.courtCount, g.courtStart); }
      else { g.matches = generateCustomMatches({ ...g }); }
      adminDirty = true;
      renderAll();
    });

    const reindexGroupLocal = (g) => {
      const cc = Math.max(1, Math.min(6, Number(g.courtCount) || 2));
      const cs = Math.max(1, Math.min(12, Number(g.courtStart) || 1));
      g.matches.forEach((m, idx) => { m.round = Math.floor(idx / cc) + 1; m.court = cs + (idx % cc); });
    };

    $("inputGroupName").addEventListener("input", (e) => {
      if (authRole !== "admin") return;
      getAdminGroup().name = e.target.value;
      adminDirty = true;
      renderGroupBar();
      renderPrintSheet();
    });
    $("inputCourtCount").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      g.courtCount = Math.max(1, Math.min(6, Number(e.target.value) || 2));
      reindexGroupLocal(g);
      adminDirty = true;
      renderAll();
    });
    $("inputCourtStart").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      g.courtStart = Math.max(1, Math.min(12, Number(e.target.value) || 1));
      reindexGroupLocal(g);
      adminDirty = true;
      renderAll();
    });
    ["inputPlayerCountA", "inputPlayerCountB", "inputMatchesPerPlayer"].forEach((id) => {
      $(id).addEventListener("change", (e) => {
        if (authRole !== "admin") return;
        const g = getAdminGroup();
        const v = Number(e.target.value);
        if (id === "inputPlayerCountA") g.playerCountA = Math.max(2, Math.min(MAX_PLAYERS, v || 4));
        if (id === "inputPlayerCountB") g.playerCountB = Math.max(2, Math.min(MAX_PLAYERS, v || 4));
        if (id === "inputMatchesPerPlayer") g.matchesPerPlayer = Math.max(1, Math.min(6, v || 3));
        adminDirty = true;
        renderLineupView();
      });
    });

    $("regenerateScheduleBtn").addEventListener("click", () => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      const hasAnyScore = g.matches.some((m) => m.status !== "scheduled");
      if (hasAnyScore && !window.confirm(t("confirmRegenerate"))) return;
      g.matches = generateCustomMatches({ ...g });
      adminDirty = true;
      renderAll();
      showToast(t("toastRegenerated"));
    });

    // Meta edits
    const bindMeta = (id, key) => {
      $(id).addEventListener("input", (e) => {
        if (authRole !== "admin") return;
        state.meta[key] = e.target.value;
        adminDirty = true;
        renderHeaderMeta();
        renderScoreboard();
        renderPrintSheet();
      });
    };
    bindMeta("inputDate", "date");
    bindMeta("inputTime", "time");
    bindMeta("inputLocation", "location");

    $("swapTeamsBtn").addEventListener("click", () => {
      if (authRole !== "admin") return;
      const g = getAdminGroup();
      const tmpId = g.teamAId; g.teamAId = g.teamBId; g.teamBId = tmpId;
      const tmpP = g.playersA; g.playersA = g.playersB; g.playersB = tmpP;
      const tmpC = g.playerCountA; g.playerCountA = g.playerCountB; g.playerCountB = tmpC;
      adminDirty = true;
      renderAll();
      showToast(t("toastSwappedTeams"));
    });

    // Roster editing, active toggle & quick move between groups
    const handleRosterInput = (e) => {
      if (authRole !== "admin") return;
      const inp = e.target.closest("[data-player-side]");
      if (!inp) return;
      const g = getAdminGroup();
      const list = inp.dataset.playerSide === "a" ? g.playersA : g.playersB;
      const idx = Number(inp.dataset.playerIdx);
      if (!list[idx]) list[idx] = { slot: idx + 1, pos: String(idx + 1), name: "", dupr: "", active: true };
      list[idx][inp.dataset.playerField] = inp.value;
      adminDirty = true;
      const da = getTeamAvgDupr(g, "a"); const db = getTeamAvgDupr(g, "b");
      $("rosterDuprA").textContent = da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
      $("rosterDuprB").textContent = db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";
    };
    const handleRosterChange = (e) => {
      if (authRole !== "admin") return;
      const chk = e.target.closest("[data-player-active-side]");
      if (!chk) return;
      const g = getAdminGroup();
      const list = chk.dataset.playerActiveSide === "a" ? g.playersA : g.playersB;
      const idx = Number(chk.dataset.playerActiveIdx);
      if (list[idx]) list[idx].active = chk.checked;
      adminDirty = true;
      renderLineupView();
    };
    const handleRosterClick = (e) => {
      if (authRole !== "admin") return;
      const btn = e.target.closest("[data-move-side]");
      if (!btn) return;
      const g = getAdminGroup();
      const target = getGroups().find((gr) => gr.id !== g.id);
      if (!target) return;
      const side = btn.dataset.moveSide;
      const idx = Number(btn.dataset.moveIdx);
      const srcList = side === "a" ? g.playersA : g.playersB;
      const dstList = side === "a" ? target.playersA : target.playersB;
      const dstCount = getPlayerCount(target, side);
      let emptyIdx = -1;
      for (let i = 0; i < dstCount; i++) if (!dstList[i]?.name?.trim()) { emptyIdx = i; break; }
      if (emptyIdx === -1) emptyIdx = dstCount - 1;
      // Swap players cleanly between groups
      const tmp = { ...srcList[idx], slot: emptyIdx + 1, pos: String(emptyIdx + 1) };
      srcList[idx] = { ...dstList[emptyIdx], slot: idx + 1, pos: String(idx + 1) };
      dstList[emptyIdx] = tmp;
      adminDirty = true;
      renderAll();
      showToast(t("toastMovedPlayer"));
    };
    for (const id of ["rosterListA", "rosterListB"]) {
      $(id).addEventListener("input", handleRosterInput);
      $(id).addEventListener("change", handleRosterChange);
      $(id).addEventListener("click", handleRosterClick);
    }

    $("clearRosterABtn").addEventListener("click", () => {
      if (authRole !== "admin" || !window.confirm(t("confirmClearNames"))) return;
      getAdminGroup().playersA = makeDefaultPlayers();
      adminDirty = true;
      renderLineupView();
    });
    $("clearRosterBBtn").addEventListener("click", () => {
      if (authRole !== "admin" || !window.confirm(t("confirmClearNames"))) return;
      getAdminGroup().playersB = makeDefaultPlayers();
      adminDirty = true;
      renderLineupView();
    });

    // Inline pairing / substitution editing in Paarungsübersicht (Admin)
    $("pairingPreviewTable").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      const sel = e.target.closest("[data-pp-match]");
      if (!sel) return;
      const g = getAdminGroup();
      const m = g.matches.find((x) => x.id === Number(sel.dataset.ppMatch));
      if (!m) return;
      const f = sel.dataset.ppField;
      const v = Number(sel.value);
      if (f === "court") m.court = v;
      else if (f === "a0") { if (v === m.a[1]) { showToast(t("dupPairToast")); return renderLineupView(); } m.a[0] = v; }
      else if (f === "a1") { if (v === m.a[0]) { showToast(t("dupPairToast")); return renderLineupView(); } m.a[1] = v; }
      else if (f === "b0") { if (v === m.b[1]) { showToast(t("dupPairToast")); return renderLineupView(); } m.b[0] = v; }
      else if (f === "b1") { if (v === m.b[0]) { showToast(t("dupPairToast")); return renderLineupView(); } m.b[1] = v; }
      adminDirty = true;
      renderMatchesList();
      renderPrintSheet();
    });

    // Sortable Spielerbilanz headers
    $("playerStatsTable").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-stats-sort]");
      if (!btn) return;
      const key = btn.dataset.statsSort;
      if (statsSort.key === key) statsSort.dir = statsSort.dir === "asc" ? "desc" : "asc";
      else statsSort = { key, dir: key === "player" ? "asc" : "desc" };
      renderProtocolView();
    });

    const bindRule = (id, key, isBool = false) => {
      $(id).addEventListener("change", (e) => {
        if (authRole !== "admin") return;
        state.rules[key] = isBool ? e.target.checked : Math.max(1, Number(e.target.value) || 1);
        adminDirty = true;
      });
    };
    bindRule("inputSetsToWin", "setsToWin");
    bindRule("inputTarget", "target");
    bindRule("inputWinBy", "winBy");
    bindRule("inputMax", "maxPoints");
    bindRule("inputStrict", "strict", true);

    // Notes save (Scorer or Admin)
    let noteTimer = null;
    $("inputNotes").addEventListener("input", (e) => {
      const g = getVisibleGroups()[0];
      g.notes = e.target.value;
      renderPrintSheet();
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => persistProtocol({ notes: g.notes }), 500);
    });

    // Undo toast
    $("toastUndoBtn").addEventListener("click", async () => {
      if (!undoPayload || authRole !== "scorer") return;
      const { groupId, matchId, match } = undoPayload;
      undoPayload = null;
      const res = await apiFetch("/api/score", { method: "PUT", body: JSON.stringify({ groupId, matchId, match }) });
      if (res.ok) { state = res.data.state; renderAll(); showToast(t("toastUndone")); }
    });

    // Score modal events
    $("closeScoreModalBtn").addEventListener("click", closeScoreModal);
    $("cancelScoreBtn").addEventListener("click", closeScoreModal);
    $("scoreModal").addEventListener("click", (e) => { if (e.target === $("scoreModal")) closeScoreModal(); });
    document.querySelectorAll('[data-seg="status"] .seg-tab').forEach((btn) => {
      btn.addEventListener("click", () => { if (!modalDraft) return; modalStatusManual = true; modalDraft.status = btn.dataset.status; syncModalUI(false); });
    });
    $("setTabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-select-set]");
      if (tab) { modalActiveSet = Number(tab.dataset.selectSet); syncModalUI(false); }
    });
    $("scoreInputA").addEventListener("input", (e) => updateDraftScore("a", e.target.value));
    $("scoreInputB").addEventListener("input", (e) => updateDraftScore("b", e.target.value));
    document.querySelectorAll(".stepper-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!modalDraft) return;
        const side = btn.dataset.side;
        const step = Number(btn.dataset.step);
        const cur = modalDraft.sets[modalActiveSet][side];
        modalDraft.sets[modalActiveSet][side] = Math.max(0, Math.min(Number(state.rules.maxPoints) + 5, (cur === null ? 0 : cur) + step));
        if (modalDraft.sets[modalActiveSet][side === "a" ? "b" : "a"] === null) modalDraft.sets[modalActiveSet][side === "a" ? "b" : "a"] = 0;
        applyAutoStatus();
        syncModalUI(false);
      });
    });
    $("quickChipsA").addEventListener("click", (e) => {
      const c = e.target.closest("[data-quick-val]");
      if (!c || !modalDraft) return;
      modalDraft.sets[modalActiveSet].a = Number(c.dataset.quickVal);
      if (modalDraft.sets[modalActiveSet].b === null) modalDraft.sets[modalActiveSet].b = 0;
      applyAutoStatus(); syncModalUI(false);
    });
    $("quickChipsB").addEventListener("click", (e) => {
      const c = e.target.closest("[data-quick-val]");
      if (!c || !modalDraft) return;
      modalDraft.sets[modalActiveSet].b = Number(c.dataset.quickVal);
      if (modalDraft.sets[modalActiveSet].a === null) modalDraft.sets[modalActiveSet].a = 0;
      applyAutoStatus(); syncModalUI(false);
    });
    $("swapSetScoreBtn").addEventListener("click", () => {
      if (!modalDraft) return;
      const s = modalDraft.sets[modalActiveSet];
      const tmp = s.a; s.a = s.b; s.b = tmp;
      applyAutoStatus(); syncModalUI(false);
    });
    $("clearMatchBtn").addEventListener("click", async () => {
      if (modalMatchId === null || !modalGroupId || authRole !== "scorer") return;
      const g = getGroupById(modalGroupId);
      const prevMatch = JSON.parse(JSON.stringify(g.matches.find((m) => m.id === modalMatchId)));
      const res = await apiFetch("/api/score", {
        method: "PUT",
        body: JSON.stringify({
          groupId: modalGroupId,
          matchId: modalMatchId,
          match: { id: modalMatchId, status: "scheduled", sets: [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }], note: "" }
        })
      });
      if (res.ok) {
        undoPayload = { groupId: modalGroupId, matchId: modalMatchId, match: prevMatch };
        const id = modalMatchId;
        state = res.data.state;
        renderAll();
        closeScoreModal();
        showToast(t("toastCleared", { id }), true);
      }
    });
    $("scoreForm").addEventListener("submit", handleSaveScore);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if ($("scoreModal").classList.contains("open")) closeScoreModal();
        if ($("authModal").classList.contains("open")) closeAuthModal();
        if ($("shareModal").classList.contains("open")) closeShareModal();
      }
    });
    window.addEventListener("resize", () => refreshAllSegThumbs(true));
  }

  activeView = readViewFromHash();
  renderAll();
  setView(activeView, { updateHash: false, scrollTop: false });
  bindEvents();
  refreshSessionAndState(false).then(() => requestAnimationFrame(() => refreshAllSegThumbs(true)));
  pollTimer = setInterval(() => { if (!document.hidden) refreshSessionAndState(true); }, POLL_MS);
  void pollTimer;
})();
