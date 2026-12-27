(() => {
  "use strict";

  const STORAGE_KEY = "sgd-freundschaft-ui-prefs-v1";
  const POLL_MS = 6000;

  /* Presets with exact 2-court simultaneous round scheduling (zero player conflicts):
     - liga4 (DEFAULT): 4 players/team, 3 rounds × 2 courts simultaneously (Gamma Liga Süd West pairings)
     - freundschaft6: 6 players/team, 3 rounds × 2 courts simultaneously */
  const PRESETS = {
    liga4: {
      id: "liga4",
      playerCount: 4,
      pairings: [
        { id: 1, round: 1, court: 1, a: [1, 3], b: [1, 3] },
        { id: 2, round: 1, court: 2, a: [2, 4], b: [2, 4] },
        { id: 3, round: 2, court: 1, a: [1, 4], b: [2, 3] },
        { id: 4, round: 2, court: 2, a: [2, 3], b: [1, 4] },
        { id: 5, round: 3, court: 1, a: [3, 4], b: [3, 4] },
        { id: 6, round: 3, court: 2, a: [1, 2], b: [1, 2] }
      ]
    },
    freundschaft6: {
      id: "freundschaft6",
      playerCount: 6,
      pairings: [
        { id: 1, round: 1, court: 1, a: [1, 2], b: [1, 2] },
        { id: 2, round: 1, court: 2, a: [3, 4], b: [3, 4] },
        { id: 3, round: 2, court: 1, a: [5, 6], b: [5, 6] },
        { id: 4, round: 2, court: 2, a: [1, 3], b: [1, 3] },
        { id: 5, round: 3, court: 1, a: [2, 5], b: [2, 5] },
        { id: 6, round: 3, court: 2, a: [4, 6], b: [4, 6] }
      ]
    }
  };

  const I18N = {
    de: {
      appSubtitle: "2 Courts · 4 Spieler",
      tabMatches: "Spiele",
      tabLineup: "Aufstellung",
      tabProtocol: "Ergebnisse",
      printBtn: "Drucken",
      loginBtn: "Login",
      logoutBtn: "Logout",
      logoutConfirm: "Abmelden ({role})?",
      roleScorer: "Ghi điểm",
      roleAdmin: "Admin",
      authTitle: "Anmelden",
      authSubtitle: "Passwort aus .env",
      authSubmit: "Anmelden",
      passwordLabel: "Passwort",
      authScorerDesc: "Berechtigung: Live-Punktestände auf Court 1 & Court 2 eintragen und Unterschriften speichern.",
      authAdminDesc: "Berechtigung: Teamnamen, Spielernamen, DUPR-Werte, Format, Regeln und Daten verwalten.",
      authWrongPw: "Falsches Passwort.",
      authNotConfigured: "Passwort für diese Rolle fehlt in .env.",
      authRateLimited: "Zu viele Fehlversuche. Bitte kurz warten.",
      authNetworkErr: "Server nicht erreichbar (node server.mjs starten).",
      scorerLoginBtn: "Ghi điểm",
      adminLoginBtn: "Admin Login",
      saveAdminBtn: "Speichern",
      adminOnlyNotice: "Nur Admin kann Spielernamen, DUPR, Format und Regeln bearbeiten.",
      scorerOnlyToast: "Nur die Rolle Ghi điểm darf Ergebnisse eintragen.",
      adminSavedToast: "Aufstellung & DUPR gespeichert",
      filterAll: "Alle",
      roundLabel: "Runde",
      roundSimultaneous: "Gleichzeitig auf 2 Courts",
      roundSingleCourt: "Einzel-Court Ansicht",
      statMatches: "Spiele",
      statSets: "Sätze",
      statPoints: "Bälle",
      statWinner: "Stand",
      venueLabel: "Austragungsort",
      formatLigaTag: "4 Spieler · 2 Courts",
      formatFriendlyTag: "6 Spieler · 2 Courts",
      stateOpen: "Offen",
      stateLive: "Live",
      stateDone: "Beendet",
      matchesHeading: "Spielplan (2 Courts)",
      nextOpenBtn: "Nächstes Spiel",
      lineupHeading: "Aufstellung & DUPR",
      lineupHint: "Namen, Position und DUPR werden vom Admin gepflegt.",
      swapTeams: "A/B tauschen",
      presetTitle: "Spielformat",
      presetFriendly: "6 Spieler (2 Courts)",
      presetLiga: "4 Spieler (2 Courts)",
      allowSixLabel: "6 Spieler-Modus anzeigen",
      teamALabel: "Mannschaft A",
      teamBLabel: "Mannschaft B",
      dateLabel: "Datum",
      timeLabel: "Uhrzeit",
      locationLabel: "Ort",
      klasseLabel: "Klasse",
      staffelLabel: "Staffel",
      clearNames: "Leeren",
      rulesTitle: "Spielmodus",
      ruleSetsLabel: "Gewinnsätze",
      ruleTargetLabel: "Zielpunkte",
      ruleWinByLabel: "Vorsprung",
      ruleMaxLabel: "Maximal",
      ruleStrictLabel: "Punktregel streng prüfen (bei Cap reicht 1 Punkt Vorsprung)",
      pairingPreviewTitle: "Paarungsübersicht",
      protocolHeading: "Ergebnisse",
      protocolHint: "Gesamtwertung, Spielerbilanz mit DUPR, Unterschriften und A4-Druckbogen.",
      copySummary: "Text kopieren",
      summaryTableTitle: "Spielübersicht",
      playerStatsTitle: "Spielerbilanz",
      noteTitle: "Bemerkung",
      signaturesTitle: "Unterschriften",
      signaturesHint: "Bearbeitbar mit Ghi điểm oder Admin",
      sigRef: "Schiedsrichter",
      clearSig: "Leeren",
      dataTitle: "Druck & Daten",
      printBlankLabel: "Leeres Handschrift-Formular drucken (ohne eingetragene Ergebnisse)",
      exportJson: "JSON exportieren",
      importJson: "JSON importieren",
      resetScores: "Ergebnisse löschen",
      resetAll: "Alles zurücksetzen",
      statusScheduled: "Offen",
      statusLive: "Läuft",
      statusFinal: "Beendet",
      winForfeitA: "A gewinnt {t}:0",
      winForfeitB: "B gewinnt {t}:0",
      clearSet: "Satz leeren",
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
      valEmpty: "Punkte eingeben oder Schnellwahl nutzen.",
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
      toastCopied: "Ergebnis kopiert (WhatsApp-bereit)",
      toastCopyFail: "Kopieren nicht möglich",
      toastSwappedTeams: "Mannschaft A und B getauscht (Speichern nicht vergessen)",
      toastLoggedIn: "Angemeldet als {role}",
      toastLoggedOut: "Abgemeldet",
      toastExported: "JSON-Backup gespeichert",
      toastImported: "Daten importiert",
      toastImportErr: "Ungültige JSON-Datei",
      toastResetScores: "Alle Ergebnisse gelöscht",
      toastResetAll: "Auf Standard zurückgesetzt",
      confirmResetScores: "Alle eingetragenen Ergebnisse löschen? (Namen & DUPR bleiben erhalten.)",
      confirmResetAll: "Alle Namen, DUPR, Einstellungen und Ergebnisse zurücksetzen?",
      confirmClearNames: "Alle Spielernamen dieser Mannschaft leeren?",
      colNo: "#",
      colCourt: "Court",
      colTeamA: "Mannschaft A",
      colTeamB: "Mannschaft B",
      colSets: "Sätze",
      colGames: "Spiele",
      colSum: "Summe",
      colPlayer: "Spieler",
      colTeam: "Team",
      colDiff: "Diff.",
      printMatchTitle: "FREUNDSCHAFTSSPIEL",
      printLigaTitle: "MANNSCHAFTS MATCH",
      printClubTitle: "SG DIETZENBACH",
      printPosNote: "* Pos.: Position aus der allgemeinen Aufstellung des Clubs",
      printBallsLabel: "Bälle",
      printSignWord: "Unterschrift"
    },
    vi: {
      appSubtitle: "2 sân · 4 VĐV/đội",
      tabMatches: "Trận đấu",
      tabLineup: "Đội hình",
      tabProtocol: "Kết quả",
      printBtn: "In A4",
      loginBtn: "Đăng nhập",
      logoutBtn: "Logout",
      logoutConfirm: "Đăng xuất vai trò {role}?",
      roleScorer: "Ghi điểm",
      roleAdmin: "Admin",
      authTitle: "Đăng nhập",
      authSubtitle: "Mật khẩu từ file .env",
      authSubmit: "Đăng nhập",
      passwordLabel: "Mật khẩu",
      authScorerDesc: "Quyền hạn: Ghi và cập nhật tỷ số trên Sân 1 & Sân 2, lưu ghi chú & chữ ký.",
      authAdminDesc: "Quyền hạn: Nhập tên đội, tên VĐV, điểm DUPR, thể thức, luật điểm và quản lý dữ liệu.",
      authWrongPw: "Sai mật khẩu.",
      authNotConfigured: "Chưa cấu hình mật khẩu vai trò này trong .env.",
      authRateLimited: "Quá nhiều lần thử sai. Vui lòng chờ vài phút.",
      authNetworkErr: "Không kết nối được server (chạy node server.mjs).",
      scorerLoginBtn: "Ghi điểm",
      adminLoginBtn: "Đăng nhập Admin",
      saveAdminBtn: "Lưu thay đổi",
      adminOnlyNotice: "Chỉ Admin mới chỉnh được tên VĐV, điểm DUPR, thể thức và luật.",
      scorerOnlyToast: "Chỉ tài khoản Ghi điểm mới nhập/sửa tỷ số được.",
      adminSavedToast: "Đã lưu đội hình & DUPR",
      filterAll: "Tất cả",
      roundLabel: "Lượt",
      roundSimultaneous: "Thi đấu song song 2 sân",
      roundSingleCourt: "Chế độ xem 1 sân",
      statMatches: "Trận",
      statSets: "Set",
      statPoints: "Điểm",
      statWinner: "Tình trạng",
      venueLabel: "Địa điểm thi đấu",
      formatLigaTag: "4 VĐV · 2 sân",
      formatFriendlyTag: "6 VĐV · 2 sân",
      stateOpen: "Chưa đấu",
      stateLive: "Live",
      stateDone: "Hoàn tất",
      matchesHeading: "Lịch đấu 2 sân",
      nextOpenBtn: "Trận tiếp theo",
      lineupHeading: "Đội hình & DUPR",
      lineupHint: "Admin quản lý tên VĐV, vị trí Pos.* và điểm DUPR.",
      swapTeams: "Đổi A/B",
      presetTitle: "Thể thức",
      presetFriendly: "6 VĐV (2 sân)",
      presetLiga: "4 VĐV (2 sân)",
      allowSixLabel: "Hiển thị chế độ 6 VĐV",
      teamALabel: "Đội A",
      teamBLabel: "Đội B",
      dateLabel: "Ngày",
      timeLabel: "Giờ đấu",
      locationLabel: "Địa điểm",
      klasseLabel: "Hạng đấu",
      staffelLabel: "Bảng",
      clearNames: "Xóa tên",
      rulesTitle: "Luật tính điểm",
      ruleSetsLabel: "Số set thắng",
      ruleTargetLabel: "Điểm đích",
      ruleWinByLabel: "Cách biệt",
      ruleMaxLabel: "Tối đa",
      ruleStrictLabel: "Kiểm tra chặt luật điểm (ở mốc tối đa chỉ cần hơn 1 điểm)",
      pairingPreviewTitle: "Xem trước cặp đấu",
      protocolHeading: "Kết quả",
      protocolHint: "Tổng điểm, thống kê VĐV kèm DUPR, chữ ký và bản in A4.",
      copySummary: "Sao chép kq",
      summaryTableTitle: "Tổng hợp trận đấu",
      playerStatsTitle: "Thống kê VĐV",
      noteTitle: "Ghi chú",
      signaturesTitle: "Chữ ký xác nhận",
      signaturesHint: "Chỉ vai trò Ghi điểm hoặc Admin mới ký được",
      sigRef: "Trọng tài",
      clearSig: "Xóa",
      dataTitle: "In & Dữ liệu",
      printBlankLabel: "In mẫu trống viết tay (không điền điểm)",
      exportJson: "Xuất JSON",
      importJson: "Nhập JSON",
      resetScores: "Xóa điểm",
      resetAll: "Đặt lại tất cả",
      statusScheduled: "Chưa đấu",
      statusLive: "Đang đấu",
      statusFinal: "Xong",
      winForfeitA: "A thắng {t}:0",
      winForfeitB: "B thắng {t}:0",
      clearSet: "Xóa set",
      matchNoteLabel: "Ghi chú",
      clearMatch: "Xóa trận",
      cancel: "Hủy",
      save: "Lưu",
      undo: "Hoàn tác",
      matchLabel: "Trận",
      setLabel: "Set",
      playerFallback: "VĐV",
      tieLabel: "Hòa",
      leadsSuffix: "dẫn",
      winnerPrefix: "Thắng",
      noDataYet: "Chưa có điểm",
      tapToScore: "Chạm để ghi điểm",
      ruleSummaryBo3: "Best of 3 (thắng 2 set) · chạm {t} (+{w}), tối đa {m}. Ở {capMinus}:{capMinus} điểm tiếp theo thắng.",
      ruleSummaryBo1: "1 set · chạm {t} (+{w}), tối đa {m}. Ở {capMinus}:{capMinus} điểm tiếp theo thắng.",
      valEmpty: "Nhập điểm hoặc bấm chọn nhanh.",
      valInt: "Chỉ nhập số nguyên từ 0 trở lên.",
      valHalf: "Nhập đủ điểm cho cả 2 đội.",
      valNoDraw: "Một set không thể kết thúc hòa.",
      valBelowTarget: "Chưa đạt mốc {t} điểm.",
      valOverMax: "Vượt quá tối đa {m} điểm.",
      valNeedMargin: "Phải thắng cách ít nhất {w} điểm.",
      valExactMargin: "Sau {t} điểm phải cách đúng {w} điểm.",
      valCapAllowed: "Ở mốc {m} chỉ hợp lệ {m}:{l1} hoặc {m}:{l2}.",
      valSetOk: "Hợp lệ: {team} thắng {set} ({a}:{b}).",
      valSetLive: "Đang đấu {set}: {a}:{b}.",
      valMatchDecided: "Đã xong sau 2 set ({sa}:{sb}). Set 3 không bắt buộc.",
      toastSaved: "Đã lưu trận {id} ({sa}:{sb})",
      toastCleared: "Đã xóa điểm trận {id}",
      toastUndone: "Đã hoàn tác",
      toastCopied: "Đã sao chép kết quả (gửi WhatsApp)",
      toastCopyFail: "Không sao chép được",
      toastSwappedTeams: "Đã đổi Đội A và Đội B (bấm Lưu thay đổi)",
      toastLoggedIn: "Đã đăng nhập: {role}",
      toastLoggedOut: "Đã đăng xuất",
      toastExported: "Đã tải file JSON sao lưu",
      toastImported: "Đã nhập dữ liệu",
      toastImportErr: "File JSON không hợp lệ",
      toastResetScores: "Đã xóa toàn bộ điểm",
      toastResetAll: "Đã khôi phục mặc định",
      confirmResetScores: "Xóa toàn bộ tỷ số đã nhập? (Tên VĐV & DUPR giữ nguyên.)",
      confirmResetAll: "Đặt lại toàn bộ tên, DUPR, cấu hình và tỷ số?",
      confirmClearNames: "Xóa toàn bộ tên VĐV của đội này?",
      colNo: "#",
      colCourt: "Sân",
      colTeamA: "Đội A",
      colTeamB: "Đội B",
      colSets: "Set",
      colGames: "Trận",
      colSum: "Tổng",
      colPlayer: "VĐV",
      colTeam: "Đội",
      colDiff: "Hiệu",
      printMatchTitle: "FREUNDSCHAFTSSPIEL",
      printLigaTitle: "MANNSCHAFTS MATCH",
      printClubTitle: "SG DIETZENBACH",
      printPosNote: "* Pos.: Position aus der allgemeinen Aufstellung des Clubs",
      printBallsLabel: "Bälle",
      printSignWord: "Unterschrift"
    }
  };

  function getTomorrowIso() {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function makeEmptyMatches() {
    return [1, 2, 3, 4, 5, 6].map((id) => ({
      id,
      status: "scheduled",
      sets: [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }],
      note: ""
    }));
  }

  function makeDefaultPlayers(count = 6) {
    return Array.from({ length: count }, (_, idx) => ({
      slot: idx + 1,
      pos: String(idx + 1),
      name: "",
      dupr: ""
    }));
  }

  function createDefaultState() {
    return {
      rev: 0,
      preset: "liga4",
      allowSixPlayers: false,
      meta: {
        teamA: "SG Dietzenbach",
        teamB: "Gastteam",
        date: getTomorrowIso(),
        time: "Einlass 13:00 · Start 14:00",
        location: "Halle Dietzenbach",
        klasse: "",
        staffel: ""
      },
      rules: {
        setsToWin: 2,
        target: 11,
        winBy: 2,
        maxPoints: 15,
        strict: true
      },
      playersA: makeDefaultPlayers(6),
      playersB: makeDefaultPlayers(6),
      matches: makeEmptyMatches(),
      notes: "",
      signatures: { ref: "", teamA: "", teamB: "" }
    };
  }

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { lang: "de", theme: "light", printBlank: false };
      const p = JSON.parse(raw);
      return {
        lang: p.lang === "vi" ? "vi" : "de",
        theme: p.theme === "dark" ? "dark" : "light",
        printBlank: Boolean(p.printBlank)
      };
    } catch {
      return { lang: "de", theme: "light", printBlank: false };
    }
  }

  let prefs = loadPrefs();
  let state = createDefaultState();
  let authRole = "viewer"; // "viewer" | "scorer" | "admin"
  let courtFilter = "all"; // "all" | "1" | "2"
  let activeView = "matches";
  let adminDirty = false;
  let toastTimer = null;
  let undoPayload = null;
  let pollTimer = null;

  // Score modal draft state
  let modalMatchId = null;
  let modalActiveSet = 0;
  let modalDraft = null;
  let modalStatusManual = false;
  let lastTriggerEl = null;

  const $ = (id) => document.getElementById(id);

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {}
  }

  function t(key, vars = {}) {
    const dict = I18N[prefs.lang] || I18N.de;
    let str = dict[key] !== undefined ? dict[key] : (I18N.de[key] || key);
    Object.keys(vars).forEach((k) => {
      str = str.replaceAll(`{${k}}`, String(vars[k]));
    });
    return str;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function normalizeDuprValue(raw) {
    if (raw === null || raw === undefined || raw === "") return null;
    const n = Number(String(raw).trim().replace(",", "."));
    if (!Number.isFinite(n) || n < 1 || n > 8) return null;
    return n;
  }

  function getPreset() {
    return PRESETS[state.preset] || PRESETS.liga4;
  }

  function getPlayer(side, slot) {
    const list = side === "a" ? state.playersA : state.playersB;
    return list[slot - 1] || { slot, pos: String(slot), name: "", dupr: "" };
  }

  function getPlayerName(side, slot) {
    const p = getPlayer(side, slot);
    return p.name && p.name.trim() ? p.name.trim() : `${t("playerFallback")} ${slot}`;
  }

  function getPairDisplay(side, slots) {
    return `${getPlayerName(side, slots[0])} + ${getPlayerName(side, slots[1])}`;
  }

  function getPairCode(side, slots) {
    const prefix = side === "a" ? "A" : "B";
    return `${prefix}${slots[0]} + ${prefix}${slots[1]}`;
  }

  function getPairAvgDupr(side, slots) {
    const vals = slots.map((s) => normalizeDuprValue(getPlayer(side, s).dupr)).filter((v) => v !== null);
    if (!vals.length) return null;
    return vals.reduce((sum, v) => sum + v, 0) / vals.length;
  }

  function getTeamAvgDupr(side) {
    const count = getPreset().playerCount;
    const vals = [];
    for (let i = 1; i <= count; i++) {
      const v = normalizeDuprValue(getPlayer(side, i).dupr);
      if (v !== null) vals.push(v);
    }
    if (!vals.length) return null;
    return vals.reduce((sum, v) => sum + v, 0) / vals.length;
  }

  function getMaxSets() {
    return Number(state.rules.setsToWin) === 1 ? 1 : 3;
  }

  function validateSetScore(aRaw, bRaw, rules = state.rules) {
    const aEmpty = aRaw === null || aRaw === undefined || aRaw === "";
    const bEmpty = bRaw === null || bRaw === undefined || bRaw === "";
    if (aEmpty && bEmpty) return { empty: true, valid: true, winner: null, a: null, b: null };
    if (aEmpty || bEmpty) return { empty: false, valid: false, code: "valHalf", winner: null };

    const a = Number(aRaw);
    const b = Number(bRaw);
    if (!Number.isInteger(a) || !Number.isInteger(b) || a < 0 || b < 0) {
      return { empty: false, valid: false, code: "valInt", winner: null };
    }
    if (a === b) return { empty: false, valid: false, code: "valNoDraw", winner: null };

    const hi = Math.max(a, b);
    const lo = Math.min(a, b);
    const target = Number(rules.target) || 11;
    const winBy = Number(rules.winBy) || 2;
    const maxP = Math.max(target, Number(rules.maxPoints) || 15);
    const winner = a > b ? "a" : "b";

    if (!rules.strict) return { empty: false, valid: true, winner, a, b };
    if (hi > maxP) return { empty: false, valid: false, code: "valOverMax", vars: { m: maxP }, winner: null };
    if (hi < target) return { empty: false, valid: false, code: "valBelowTarget", vars: { t: target }, winner: null };
    if (hi === target) {
      if (hi - lo < winBy) return { empty: false, valid: false, code: "valNeedMargin", vars: { w: winBy }, winner: null };
      return { empty: false, valid: true, winner, a, b };
    }
    if (hi < maxP) {
      if (hi - lo !== winBy) return { empty: false, valid: false, code: "valExactMargin", vars: { t: target, w: winBy }, winner: null };
      return { empty: false, valid: true, winner, a, b };
    }
    const allowedLo1 = maxP - winBy;
    const allowedLo2 = maxP - 1;
    if (lo !== allowedLo1 && lo !== allowedLo2) {
      return { empty: false, valid: false, code: "valCapAllowed", vars: { m: maxP, l1: allowedLo1, l2: allowedLo2 }, winner: null };
    }
    return { empty: false, valid: true, winner, a, b };
  }

  function computeMatchStats(match) {
    const maxSets = getMaxSets();
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    let setsA = 0;
    let setsB = 0;
    let ballsA = 0;
    let ballsB = 0;
    let playedSets = 0;

    for (let i = 0; i < maxSets; i++) {
      const s = match.sets[i] || { a: null, b: null };
      if (s.a !== null && s.b !== null) {
        playedSets++;
        ballsA += Number(s.a);
        ballsB += Number(s.b);
        const check = validateSetScore(s.a, s.b);
        if (check.valid && !check.empty) {
          if (check.winner === "a") setsA++;
          else if (check.winner === "b") setsB++;
        } else if (match.status === "final" && !state.rules.strict) {
          if (Number(s.a) > Number(s.b)) setsA++;
          else if (Number(s.b) > Number(s.a)) setsB++;
        }
      }
    }

    let winner = null;
    if (match.status === "final") {
      if (setsA >= setsToWin && setsA > setsB) winner = "a";
      else if (setsB >= setsToWin && setsB > setsA) winner = "b";
      else if (playedSets > 0 && setsA !== setsB) winner = setsA > setsB ? "a" : "b";
    }
    return { setsA, setsB, ballsA, ballsB, playedSets, winner };
  }

  function computeTieSummary() {
    let matchesA = 0;
    let matchesB = 0;
    let completed = 0;
    let live = 0;
    let setsA = 0;
    let setsB = 0;
    let ballsA = 0;
    let ballsB = 0;

    state.matches.forEach((m) => {
      const st = computeMatchStats(m);
      setsA += st.setsA;
      setsB += st.setsB;
      ballsA += st.ballsA;
      ballsB += st.ballsB;
      if (m.status === "live") live++;
      if (m.status === "final") {
        completed++;
        if (st.winner === "a") matchesA++;
        else if (st.winner === "b") matchesB++;
      }
    });

    let leader = null;
    if (matchesA !== matchesB) leader = matchesA > matchesB ? "a" : "b";
    else if (setsA !== setsB) leader = setsA > setsB ? "a" : "b";
    else if (ballsA !== ballsB) leader = ballsA > ballsB ? "a" : "b";

    return { matchesA, matchesB, completed, live, setsA, setsB, ballsA, ballsB, leader, allDone: completed === 6 };
  }

  function computePlayerStats() {
    const preset = getPreset();
    const map = new Map();

    const addPlayer = (side, slot) => {
      const p = getPlayer(side, slot);
      const key = `${side}-${slot}`;
      map.set(key, {
        key,
        side,
        slot,
        code: `${side === "a" ? "A" : "B"}${slot}`,
        name: getPlayerName(side, slot),
        dupr: p.dupr || "",
        team: side === "a" ? state.meta.teamA : state.meta.teamB,
        played: 0,
        won: 0,
        setsWon: 0,
        setsLost: 0,
        ballsFor: 0,
        ballsAgainst: 0
      });
    };

    for (let i = 1; i <= preset.playerCount; i++) {
      addPlayer("a", i);
      addPlayer("b", i);
    }

    preset.pairings.forEach((pair, idx) => {
      const match = state.matches[idx];
      if (!match) return;
      const st = computeMatchStats(match);
      if (match.status !== "final" && st.playedSets === 0) return;

      pair.a.forEach((slot) => {
        const p = map.get(`a-${slot}`);
        if (!p) return;
        if (match.status === "final") {
          p.played++;
          if (st.winner === "a") p.won++;
        }
        p.setsWon += st.setsA;
        p.setsLost += st.setsB;
        p.ballsFor += st.ballsA;
        p.ballsAgainst += st.ballsB;
      });
      pair.b.forEach((slot) => {
        const p = map.get(`b-${slot}`);
        if (!p) return;
        if (match.status === "final") {
          p.played++;
          if (st.winner === "b") p.won++;
        }
        p.setsWon += st.setsB;
        p.setsLost += st.setsA;
        p.ballsFor += st.ballsB;
        p.ballsAgainst += st.ballsA;
      });
    });

    return Array.from(map.values()).sort((x, y) => {
      if (y.won !== x.won) return y.won - x.won;
      const sd = (y.setsWon - y.setsLost) - (x.setsWon - x.setsLost);
      if (sd !== 0) return sd;
      const bd = (y.ballsFor - y.ballsAgainst) - (x.ballsFor - x.ballsAgainst);
      if (bd !== 0) return bd;
      return x.code.localeCompare(y.code);
    });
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
    const res = await fetch(url, {
      credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
      ...opts
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data };
  }

  async function refreshSessionAndState(silent = false) {
    try {
      const [authRes, stateRes] = await Promise.all([
        apiFetch("/api/auth"),
        apiFetch("/api/state")
      ]);
      if (authRes.ok && authRes.data.role) {
        authRole = authRes.data.role;
      }
      if (stateRes.ok && stateRes.data.state) {
        const incoming = stateRes.data.state;
        const revChanged = incoming.rev !== state.rev;
        if (!silent || (revChanged && !adminDirty && !$("scoreModal").classList.contains("open"))) {
          state = incoming;
          renderAll();
        }
      }
    } catch {
      if (!silent) showToast(t("authNetworkErr"));
    }
  }

  /* Role UI Application */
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

    const scoreBtn = $("scoreActionBtn");
    if (scoreBtn) {
      scoreBtn.style.display = authRole === "scorer" ? "" : "none";
    }
  }

  function applyI18nStatic() {
    document.documentElement.lang = prefs.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = key === "winForfeitA" || key === "winForfeitB"
        ? t(key, { t: state.rules.target })
        : t(key);
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === prefs.lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", prefs.theme === "dark" ? "dark" : "light");
  }

  function renderHeaderMeta() {
    const parts = [];
    if (state.meta.date) {
      const d = state.meta.date.split("-");
      parts.push(d.length === 3 ? `${d[2]}.${d[1]}.${d[0]}` : state.meta.date);
    }
    if (state.meta.time) parts.push(state.meta.time);
    if (state.meta.klasse) parts.push(state.meta.klasse + (state.meta.staffel ? ` ${state.meta.staffel}` : ""));
    $("heroLocationName").textContent = state.meta.location || "Dietzenbach";
    $("heroMetaRow").textContent = parts.join(" · ");
    $("heroFormatTag").textContent = state.preset === "liga4" ? t("formatLigaTag") : t("formatFriendlyTag");
  }

  function renderScoreboard() {
    const sum = computeTieSummary();
    $("heroNameA").textContent = state.meta.teamA || "Mannschaft A";
    $("heroNameB").textContent = state.meta.teamB || "Mannschaft B";
    const da = getTeamAvgDupr("a");
    const db = getTeamAvgDupr("b");
    $("heroDuprA").textContent = da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
    $("heroDuprB").textContent = db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";

    $("heroMatchesA").textContent = String(sum.matchesA);
    $("heroMatchesB").textContent = String(sum.matchesB);
    $("heroMatchesA").classList.toggle("is-leading", sum.matchesA > sum.matchesB);
    $("heroMatchesB").classList.toggle("is-leading", sum.matchesB > sum.matchesA);

    $("statMatchesDone").textContent = `${sum.completed} / 6`;
    $("statSets").textContent = `${sum.setsA} : ${sum.setsB}`;
    $("statBalls").textContent = `${sum.ballsA} : ${sum.ballsB}`;

    const stateTag = $("heroStateTag");
    stateTag.classList.remove("is-live", "is-done");
    if (sum.allDone) {
      stateTag.textContent = t("stateDone");
      stateTag.classList.add("is-done");
    } else if (sum.live > 0 || sum.completed > 0) {
      stateTag.textContent = sum.live > 0 ? `${t("stateLive")} (${sum.live})` : t("stateLive");
      stateTag.classList.add("is-live");
    } else {
      stateTag.textContent = t("stateOpen");
    }

    const winEl = $("statWinner");
    winEl.classList.remove("is-team-a", "is-team-b");
    if (sum.completed === 0 && sum.setsA === 0 && sum.setsB === 0) {
      winEl.textContent = t("noDataYet");
    } else if (!sum.leader) {
      winEl.textContent = t("tieLabel");
    } else {
      const name = sum.leader === "a" ? state.meta.teamA : state.meta.teamB;
      winEl.textContent = sum.allDone ? `${t("winnerPrefix")}: ${name}` : `${name} ${t("leadsSuffix")}`;
      winEl.classList.add(sum.leader === "a" ? "is-team-a" : "is-team-b");
    }

    const r = state.rules;
    $("matchesRuleSummary").textContent = r.setsToWin === 1
      ? t("ruleSummaryBo1", { t: r.target, w: r.winBy, m: r.maxPoints, capMinus: r.maxPoints - 1 })
      : t("ruleSummaryBo3", { t: r.target, w: r.winBy, m: r.maxPoints, capMinus: r.maxPoints - 1 });
  }

  function renderMatchesList() {
    const preset = getPreset();
    const maxSets = getMaxSets();
    const canScore = authRole === "scorer";

    document.querySelectorAll('[data-seg="court"] .seg-tab').forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.courtFilter === courtFilter);
    });
    positionSegThumb(document.querySelector('[data-seg="court"]'), false);

    const rounds = [1, 2, 3];
    $("matchesList").innerHTML = rounds.map((roundNo) => {
      const roundMatches = preset.pairings.filter((p) => p.round === roundNo && (courtFilter === "all" || String(p.court) === courtFilter));
      if (!roundMatches.length) return "";
      const cardsHtml = roundMatches.map((pair) => {
        const m = state.matches[pair.id - 1];
        const st = computeMatchStats(m);
        const duprA = getPairAvgDupr("a", pair.a);
        const duprB = getPairAvgDupr("b", pair.b);
        const cardCls = ["court-card", canScore ? "is-interactive" : "is-readonly"];
        if (m.status === "live") cardCls.push("is-live");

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
        const metaA = [getPairCode("a", pair.a), duprA !== null ? `DUPR ${duprA.toFixed(2)}` : ""].filter(Boolean).join(" · ");
        const metaB = [getPairCode("b", pair.b), duprB !== null ? `DUPR ${duprB.toFixed(2)}` : ""].filter(Boolean).join(" · ");

        return `
          <button type="button" class="${cardCls.join(" ")}" data-open-match="${m.id}" aria-label="${t("matchLabel")} ${m.id} Court ${pair.court}">
            <div class="court-card-head">
              <div class="court-badges">
                <span class="court-tag">Court ${pair.court}</span>
                <span class="court-match-no tabular">${t("matchLabel")} ${m.id}</span>
              </div>
              <span class="status-tag ${statusCls}">${statusText}</span>
            </div>

            <div class="court-team-rows">
              <div class="court-team-row ${st.winner === "a" ? "is-winner-a" : ""}">
                <div class="court-team-left">
                  <span class="court-duo">${escapeHtml(getPairDisplay("a", pair.a))}</span>
                  <span class="court-duo-meta tabular">${metaA}</span>
                </div>
                <span class="court-sets-num">${st.playedSets ? st.setsA : "–"}</span>
              </div>
              <div class="court-team-row ${st.winner === "b" ? "is-winner-b" : ""}">
                <div class="court-team-left">
                  <span class="court-duo">${escapeHtml(getPairDisplay("b", pair.b))}</span>
                  <span class="court-duo-meta tabular">${metaB}</span>
                </div>
                <span class="court-sets-num">${st.playedSets ? st.setsB : "–"}</span>
              </div>
            </div>

            <div class="court-card-foot tabular">
              <span class="match-set-chips">${setChips.join("")}</span>
              ${canScore ? `<span class="court-action-hint">${t("tapToScore")}</span>` : ""}
            </div>
          </button>
        `;
      }).join("");

      return `
        <div class="round-group">
          <div class="round-header">
            <span class="round-title">${t("roundLabel")} ${roundNo}</span>
          </div>
          <div class="courts-grid ${courtFilter !== "all" ? "is-single-court" : ""}">
            ${cardsHtml}
          </div>
        </div>
      `;
    }).join("");
  }

  function renderLineupView() {
    const isAdmin = authRole === "admin";
    const allowSix = Boolean(state.allowSixPlayers);
    const sixBtn = $("presetSixBtn");
    if (sixBtn) sixBtn.hidden = !allowSix;
    const allowSixChk = $("inputAllowSixPlayers");
    if (allowSixChk) {
      allowSixChk.checked = allowSix;
      allowSixChk.disabled = !isAdmin;
    }
    if (!allowSix && state.preset === "freundschaft6") {
      state.preset = "liga4";
    }
    const preset = getPreset();
    const disAttr = isAdmin ? "" : "disabled";

    document.querySelectorAll('[data-seg="preset"] .seg-tab').forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.preset === state.preset);
      btn.disabled = !isAdmin;
    });
    positionSegThumb(document.querySelector('[data-seg="preset"]'), true);

    const setField = (id, val) => {
      const el = $(id);
      if (el) {
        el.value = val;
        el.disabled = !isAdmin;
      }
    };
    setField("inputTeamA", state.meta.teamA);
    setField("inputTeamB", state.meta.teamB);
    setField("inputDate", state.meta.date);
    setField("inputTime", state.meta.time);
    setField("inputLocation", state.meta.location);
    setField("inputKlasse", state.meta.klasse);
    setField("inputStaffel", state.meta.staffel);

    $("fieldKlasse").style.display = state.preset === "liga4" ? "" : "none";
    $("fieldStaffel").style.display = state.preset === "liga4" ? "" : "none";

    $("rosterTitleA").textContent = state.meta.teamA || t("teamALabel");
    $("rosterTitleB").textContent = state.meta.teamB || t("teamBLabel");
    const da = getTeamAvgDupr("a");
    const db = getTeamAvgDupr("b");
    $("rosterDuprA").textContent = da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
    $("rosterDuprB").textContent = db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";

    const buildReadonlyRosterCard = (side) => {
      const teamName = side === "a" ? state.meta.teamA : state.meta.teamB;
      const avg = getTeamAvgDupr(side);
      const prefix = side === "a" ? "A" : "B";
      const rows = Array.from({ length: preset.playerCount }, (_, i) => {
        const p = getPlayer(side, i + 1);
        return `
          <tr>
            <td><span class="${side === "a" ? "cell-team-a" : "cell-team-b"}">${prefix}${i + 1}</span></td>
            <td class="num">${escapeHtml(p.pos || "–")}</td>
            <td><strong>${escapeHtml(p.name || `${t("playerFallback")} ${i + 1}`)}</strong></td>
            <td class="num">${p.dupr ? escapeHtml(p.dupr) : "–"}</td>
          </tr>
        `;
      }).join("");
      return `
        <div class="panel">
          <div class="panel-head">
            <h2 class="panel-title">${escapeHtml(teamName)}</h2>
            ${avg !== null ? `<span class="panel-sub tabular">Ø DUPR ${avg.toFixed(2)}</span>` : ""}
          </div>
          <div class="table-wrap">
            <table class="data-table tabular" style="min-width:0">
              <thead>
                <tr>
                  <th>#</th>
                  <th class="num">Pos.</th>
                  <th>${t("colPlayer")}</th>
                  <th class="num">DUPR</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </div>
      `;
    };

    const roMetaItems = [
      state.meta.date ? `<span><strong>${t("dateLabel")}:</strong> ${escapeHtml(state.meta.date.split("-").reverse().join("."))}</span>` : "",
      state.meta.location ? `<span><strong>${t("locationLabel")}:</strong> ${escapeHtml(state.meta.location)}</span>` : "",
      state.meta.klasse ? `<span><strong>${t("klasseLabel")}:</strong> ${escapeHtml(state.meta.klasse)}${state.meta.staffel ? ` ${escapeHtml(state.meta.staffel)}` : ""}</span>` : ""
    ].filter(Boolean);

    const roContainer = $("lineupReadonlyView");
    if (roContainer) {
      roContainer.innerHTML = `
        ${roMetaItems.length ? `<div class="panel"><div class="readonly-meta-strip">${roMetaItems.join("")}</div></div>` : ""}
        <div class="roster-grid">
          ${buildReadonlyRosterCard("a")}
          ${buildReadonlyRosterCard("b")}
        </div>
      `;
    }

    const buildRoster = (side, container) => {
      const list = side === "a" ? state.playersA : state.playersB;
      const prefix = side === "a" ? "A" : "B";
      container.innerHTML = Array.from({ length: preset.playerCount }, (_, i) => {
        const p = list[i] || { slot: i + 1, pos: String(i + 1), name: "", dupr: "" };
        return `
          <div class="roster-row is-${side}">
            <span class="roster-code tabular">${prefix}${i + 1}</span>
            <input type="text" class="roster-pos tabular" ${disAttr} data-player-side="${side}" data-player-idx="${i}" data-player-field="pos" value="${escapeHtml(p.pos)}" placeholder="Pos." maxlength="6" aria-label="${prefix}${i + 1} Position" />
            <input type="text" ${disAttr} data-player-side="${side}" data-player-idx="${i}" data-player-field="name" value="${escapeHtml(p.name)}" placeholder="${t("playerFallback")} ${i + 1}" maxlength="40" aria-label="${prefix}${i + 1} Name" />
            <input type="text" class="roster-dupr tabular" ${disAttr} inputmode="decimal" data-player-side="${side}" data-player-idx="${i}" data-player-field="dupr" value="${escapeHtml(p.dupr)}" placeholder="3.50" maxlength="5" aria-label="${prefix}${i + 1} DUPR" />
          </div>
        `;
      }).join("");
    };
    buildRoster("a", $("rosterListA"));
    buildRoster("b", $("rosterListB"));

    setField("inputSetsToWin", String(state.rules.setsToWin));
    setField("inputTarget", String(state.rules.target));
    setField("inputWinBy", String(state.rules.winBy));
    setField("inputMax", String(state.rules.maxPoints));
    $("inputStrict").checked = Boolean(state.rules.strict);
    $("inputStrict").disabled = !isAdmin;

    $("pairingPreviewTable").innerHTML = `
      <thead>
        <tr>
          <th class="num">${t("roundLabel")}</th>
          <th class="num">${t("colCourt")}</th>
          <th>${escapeHtml(state.meta.teamA)}</th>
          <th class="num">vs</th>
          <th>${escapeHtml(state.meta.teamB)}</th>
        </tr>
      </thead>
      <tbody>
        ${preset.pairings.map((p) => {
          const dA = getPairAvgDupr("a", p.a);
          const dB = getPairAvgDupr("b", p.b);
          return `
            <tr>
              <td class="num tabular">R${p.round}</td>
              <td class="num tabular">Court ${p.court}</td>
              <td><strong>${escapeHtml(getPairDisplay("a", p.a))}</strong> (${getPairCode("a", p.a)}${dA !== null ? ` · Ø ${dA.toFixed(2)}` : ""})</td>
              <td class="num">:</td>
              <td><strong>${escapeHtml(getPairDisplay("b", p.b))}</strong> (${getPairCode("b", p.b)}${dB !== null ? ` · Ø ${dB.toFixed(2)}` : ""})</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    `;
  }

  function renderProtocolView() {
    const preset = getPreset();
    const sum = computeTieSummary();
    const maxSets = getMaxSets();
    const canEditProtocol = authRole === "scorer" || authRole === "admin";

    const badge = $("protocolWinnerBadge");
    badge.classList.remove("is-a", "is-b");
    if (sum.completed === 0 && sum.setsA === 0 && sum.setsB === 0) {
      badge.textContent = t("noDataYet");
    } else if (!sum.leader) {
      badge.textContent = t("tieLabel");
    } else {
      const winnerName = sum.leader === "a" ? state.meta.teamA : state.meta.teamB;
      badge.textContent = `${t("winnerPrefix")}: ${winnerName} (${sum.matchesA}:${sum.matchesB})`;
      badge.classList.add(sum.leader === "a" ? "is-a" : "is-b");
    }

    $("protocolTable").innerHTML = `
      <thead>
        <tr>
          <th class="num">${t("colNo")}</th>
          <th class="num">${t("colCourt")}</th>
          <th class="col-pair">${escapeHtml(state.meta.teamA)}</th>
          <th class="col-pair">${escapeHtml(state.meta.teamB)}</th>
          <th class="num">${t("setLabel")} 1</th>
          ${maxSets > 1 ? `<th class="num">${t("setLabel")} 2</th><th class="num">${t("setLabel")} 3</th>` : ""}
          <th class="num">${t("colSets")}</th>
          <th class="num">${t("colGames")}</th>
        </tr>
      </thead>
      <tbody>
        ${preset.pairings.map((pair, idx) => {
          const m = state.matches[idx];
          const st = computeMatchStats(m);
          const gameA = m.status === "final" && st.winner === "a" ? 1 : 0;
          const gameB = m.status === "final" && st.winner === "b" ? 1 : 0;
          const fmtSet = (i) => {
            const s = m.sets[i];
            return !s || s.a === null || s.b === null ? "–" : `${s.a}:${s.b}`;
          };
          return `
            <tr>
              <td class="num">${m.id}</td>
              <td class="num">R${pair.round}·C${pair.court}</td>
              <td class="col-pair ${st.winner === "a" ? "cell-team-a" : ""}">${escapeHtml(getPairDisplay("a", pair.a))}</td>
              <td class="col-pair ${st.winner === "b" ? "cell-team-b" : ""}">${escapeHtml(getPairDisplay("b", pair.b))}</td>
              <td class="num">${fmtSet(0)}</td>
              ${maxSets > 1 ? `<td class="num">${fmtSet(1)}</td><td class="num">${fmtSet(2)}</td>` : ""}
              <td class="num">${st.playedSets ? `${st.setsA}:${st.setsB}` : "–"}</td>
              <td class="num">${m.status === "final" ? `${gameA}:${gameB}` : "–"}</td>
            </tr>
          `;
        }).join("")}
      </tbody>
      <tfoot>
        <tr>
          <td colspan="4">${t("colSum")} (${t("printBallsLabel")})</td>
          <td class="num" colspan="${maxSets}">${sum.ballsA} : ${sum.ballsB}</td>
          <td class="num">${sum.setsA} : ${sum.setsB}</td>
          <td class="num">${sum.matchesA} : ${sum.matchesB}</td>
        </tr>
      </tfoot>
    `;

    const stats = computePlayerStats();
    $("playerStatsTable").innerHTML = `
      <thead>
        <tr>
          <th>${t("colNo")}</th>
          <th>${t("colPlayer")}</th>
          <th>${t("colTeam")}</th>
          <th class="num">DUPR</th>
          <th class="num">${t("colGames")}</th>
          <th class="num">${t("colSets")}</th>
          <th class="num">${t("printBallsLabel")}</th>
          <th class="num">${t("colDiff")}</th>
        </tr>
      </thead>
      <tbody>
        ${stats.map((p) => {
          const diff = p.ballsFor - p.ballsAgainst;
          return `
            <tr>
              <td><span class="${p.side === "a" ? "cell-team-a" : "cell-team-b"}">${p.code}</span></td>
              <td>${escapeHtml(p.name)}</td>
              <td>${escapeHtml(p.team)}</td>
              <td class="num">${p.dupr ? escapeHtml(p.dupr) : "–"}</td>
              <td class="num">${p.won} / ${p.played}</td>
              <td class="num">${p.setsWon}:${p.setsLost}</td>
              <td class="num">${p.ballsFor}:${p.ballsAgainst}</td>
              <td class="num ${diff > 0 ? "cell-win" : ""}">${diff > 0 ? `+${diff}` : diff}</td>
            </tr>
          `;
        }).join("")}
      </tbody>
    `;

    const noteText = (state.notes || "").trim();
    $("inputNotes").value = state.notes || "";
    $("inputNotes").disabled = !canEditProtocol;
    const roNotes = $("readonlyNotesText");
    if (roNotes) roNotes.textContent = noteText;
    const notesPanel = $("notesPanel");
    if (notesPanel) notesPanel.style.display = (canEditProtocol || noteText) ? "" : "none";
    $("inputPrintBlank").checked = Boolean(prefs.printBlank);
    $("sigLabelA").textContent = state.meta.teamA || t("teamALabel");
    $("sigLabelB").textContent = state.meta.teamB || t("teamBLabel");
    document.querySelectorAll("[data-clear-sig]").forEach((b) => {
      b.style.display = canEditProtocol ? "" : "none";
    });
    drawSavedSignatures();
  }

  function renderAll() {
    applyTheme();
    applyI18nStatic();
    applyRoleClass();
    renderHeaderMeta();
    renderScoreboard();
    renderMatchesList();
    renderLineupView();
    renderProtocolView();
    renderPrintSheet();
  }

  function setView(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${viewName}`));
    document.querySelectorAll("[data-view]").forEach((btn) => {
      const isActive = btn.dataset.view === viewName;
      btn.classList.toggle("active", isActive);
      if (isActive) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });
    refreshAllSegThumbs(false);
    if (viewName === "protocol") renderProtocolView();
    else if (viewName === "lineup") renderLineupView();
    else {
      renderScoreboard();
      renderMatchesList();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showToast(msg, allowUndo = false) {
    $("toastMsg").textContent = msg;
    $("toastUndoBtn").hidden = !allowUndo;
    $("toast").classList.add("open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("open"), allowUndo ? 5000 : 2800);
  }

  /* Auth Login Modal (single password field — server detects Scorer vs Admin) */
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
    const res = await apiFetch("/api/auth", {
      method: "POST",
      body: JSON.stringify({ password })
    });
    if (!res.ok) {
      if (res.status === 503) $("authError").textContent = t("authNotConfigured");
      else if (res.status === 429) $("authError").textContent = t("authRateLimited");
      else $("authError").textContent = t("authWrongPw");
      return;
    }
    authRole = res.data.role;
    adminDirty = false;
    closeAuthModal();
    renderAll();
    showToast(t("toastLoggedIn", { role: authRole === "admin" ? t("roleAdmin") : t("roleScorer") }));
  }

  async function handleLogout() {
    const roleLabel = authRole === "admin" ? t("roleAdmin") : t("roleScorer");
    if (!window.confirm(t("logoutConfirm", { role: roleLabel }))) return;
    await apiFetch("/api/auth", { method: "DELETE" });
    authRole = "viewer";
    adminDirty = false;
    renderAll();
    showToast(t("toastLoggedOut"));
  }

  /* Admin Save */
  async function saveAdminState() {
    if (authRole !== "admin") return openAuthModal("admin");
    const res = await apiFetch("/api/admin/state", {
      method: "PUT",
      body: JSON.stringify({
        preset: state.preset,
        allowSixPlayers: Boolean(state.allowSixPlayers),
        meta: state.meta,
        rules: state.rules,
        playersA: state.playersA,
        playersB: state.playersB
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

  function deriveStatusFromDraft() {
    if (!modalDraft) return "scheduled";
    const maxSets = getMaxSets();
    const setsToWin = Number(state.rules.setsToWin) === 1 ? 1 : 2;
    let hasAnyValue = false;
    let setsA = 0;
    let setsB = 0;
    for (let i = 0; i < maxSets; i++) {
      const s = modalDraft.sets[i] || { a: null, b: null };
      if (s.a !== null || s.b !== null) hasAnyValue = true;
      const check = validateSetScore(s.a, s.b);
      if (check.valid && !check.empty) {
        if (check.winner === "a") setsA++;
        else if (check.winner === "b") setsB++;
      }
    }
    if (!hasAnyValue) return "scheduled";
    if (setsA >= setsToWin || setsB >= setsToWin) return "final";
    return "live";
  }

  function applyAutoStatus() {
    if (!modalDraft || modalStatusManual) return;
    modalDraft.status = deriveStatusFromDraft();
  }

  /* Score Modal (Scorer Role Only) */
  function openScoreModal(matchId, triggerEl = null) {
    if (authRole !== "scorer") return;
    const match = state.matches.find((m) => m.id === Number(matchId));
    if (!match) return;
    lastTriggerEl = triggerEl || document.activeElement;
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
        if (modalDraft.sets[i].a === null && modalDraft.sets[i].b === null) {
          firstEmpty = i;
          break;
        }
      }
    }
    modalActiveSet = firstEmpty;

    const pair = getPreset().pairings[match.id - 1];
    $("scoreModalMeta").textContent = `Runde ${pair.round} · Court ${pair.court} · ${state.rules.target} (+${state.rules.winBy}), max ${state.rules.maxPoints}`;
    $("scoreModalTitle").textContent = `${t("matchLabel")} ${match.id}`;
    $("sheetPlayersA").textContent = getPairDisplay("a", pair.a);
    $("sheetPlayersB").textContent = getPairDisplay("b", pair.b);
    $("editorTeamALabel").textContent = state.meta.teamA || "Team A";
    $("editorTeamBLabel").textContent = state.meta.teamB || "Team B";
    $("scoreNoteInput").value = modalDraft.note;

    const maxAttr = String(state.rules.maxPoints);
    $("scoreInputA").max = maxAttr;
    $("scoreInputB").max = maxAttr;

    const quickVals = Array.from(new Set([
      Number(state.rules.target),
      Math.min(Number(state.rules.maxPoints), Number(state.rules.target) + Number(state.rules.winBy)),
      Number(state.rules.maxPoints)
    ])).sort((x, y) => x - y);

    const buildChips = (side) => quickVals.map((v) =>
      `<button type="button" class="quick-chip tabular" data-quick-side="${side}" data-quick-val="${v}">${v}</button>`
    ).join("");
    $("quickChipsA").innerHTML = buildChips("a");
    $("quickChipsB").innerHTML = buildChips("b");

    syncModalUI(true);
    $("scoreModal").classList.add("open");
    $("scoreModal").setAttribute("aria-hidden", "false");
    setTimeout(() => {
      if (window.innerWidth > 768) $("scoreInputA").focus();
    }, 100);
  }

  function closeScoreModal() {
    $("scoreModal").classList.remove("open");
    $("scoreModal").setAttribute("aria-hidden", "true");
    modalMatchId = null;
    modalDraft = null;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") lastTriggerEl.focus();
  }

  function getDraftSetTally() {
    const maxSets = getMaxSets();
    let sa = 0;
    let sb = 0;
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
      return `
        <button type="button" role="tab" aria-selected="${i === modalActiveSet}" class="set-tab ${i === modalActiveSet ? "active" : ""} ${muted ? "is-muted" : ""}" data-select-set="${i}">
          <span class="set-tab-label">${t("setLabel")} ${i + 1}</span>
          <span class="set-tab-score tabular">${hasScore ? `${s.a ?? "–"}:${s.b ?? "–"}` : "– : –"}</span>
        </button>
      `;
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

    if (modalDraft.status === "scheduled") {
      valEl.textContent = "";
      return;
    }

    const res = validateSetScore(cur.a, cur.b);
    if (res.empty) {
      if (modalActiveSet === 2 && decided) {
        valEl.textContent = t("valMatchDecided", { sa, sb });
        valEl.classList.add("is-ok");
      } else {
        valEl.textContent = "";
      }
      return;
    }
    if (modalDraft.status === "live") {
      valEl.textContent = t("valSetLive", { set: `${t("setLabel")} ${modalActiveSet + 1}`, a: cur.a ?? 0, b: cur.b ?? 0 });
      return;
    }
    if (!res.valid) {
      valEl.textContent = t(res.code, res.vars || {});
      valEl.classList.add("is-error");
    } else {
      if (res.winner === "a") sideAEl.classList.add("is-winner-a");
      else if (res.winner === "b") sideBEl.classList.add("is-winner-b");
      valEl.textContent = t("valSetOk", {
        team: res.winner === "a" ? state.meta.teamA : state.meta.teamB,
        set: `${t("setLabel")} ${modalActiveSet + 1}`,
        a: res.a,
        b: res.b
      });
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
    if (!modalDraft || modalMatchId === null) return;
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

    const prevMatch = JSON.parse(JSON.stringify(state.matches[modalMatchId - 1]));
    const payloadMatch = {
      id: modalMatchId,
      status: modalDraft.status,
      sets: modalDraft.status === "scheduled"
        ? [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }]
        : modalDraft.sets.map((s) => ({ a: s.a === "" ? null : s.a, b: s.b === "" ? null : s.b })),
      note: $("scoreNoteInput").value.trim()
    };

    const res = await apiFetch("/api/score", {
      method: "PUT",
      body: JSON.stringify({ matchId: modalMatchId, match: payloadMatch })
    });
    if (!res.ok) {
      showToast(res.status === 401 || res.status === 403 ? t("scorerOnlyToast") : t("authNetworkErr"));
      return;
    }

    state = res.data.state;
    undoPayload = { matchId: modalMatchId, match: prevMatch };
    const st = computeMatchStats(state.matches[modalMatchId - 1]);
    const savedId = modalMatchId;
    renderAll();
    closeScoreModal();
    showToast(t("toastSaved", { id: savedId, sa: st.setsA, sb: st.setsB }), true);
  }

  /* Signatures (saved to server via /api/protocol) */
  const sigCanvases = ["ref", "teamA", "teamB"];
  const sigMap = { ref: "sigRef", teamA: "sigTeamA", teamB: "sigTeamB" };

  function drawSavedSignatures() {
    sigCanvases.forEach((key) => {
      const canvas = $(sigMap[key]);
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dataUrl = state.signatures[key];
      if (!dataUrl) return;
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = dataUrl;
    });
  }

  async function persistProtocol(patch) {
    if (authRole === "viewer") return;
    const res = await apiFetch("/api/protocol", { method: "PUT", body: JSON.stringify(patch) });
    if (res.ok && res.data.state) {
      state = res.data.state;
      renderPrintSheet();
    }
  }

  function initSignaturePads() {
    sigCanvases.forEach((key) => {
      const canvas = $(sigMap[key]);
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      let drawing = false;

      const getPoint = (ev) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: ((ev.clientX - rect.left) / rect.width) * canvas.width,
          y: ((ev.clientY - rect.top) / rect.height) * canvas.height
        };
      };

      canvas.addEventListener("pointerdown", (ev) => {
        if (authRole === "viewer") {
          showToast(t("signaturesHint"));
          return;
        }
        ev.preventDefault();
        drawing = true;
        canvas.setPointerCapture(ev.pointerId);
        const pt = getPoint(ev);
        ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--sig-ink").trim() || "#062147";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
      });
      canvas.addEventListener("pointermove", (ev) => {
        if (!drawing) return;
        const pt = getPoint(ev);
        ctx.lineTo(pt.x, pt.y);
        ctx.stroke();
      });
      const stopDrawing = () => {
        if (!drawing) return;
        drawing = false;
        const dataUrl = canvas.toDataURL("image/png");
        state.signatures[key] = dataUrl;
        persistProtocol({ signatures: { [key]: dataUrl } });
      };
      canvas.addEventListener("pointerup", stopDrawing);
      canvas.addEventListener("pointercancel", stopDrawing);
    });
  }

  /* A4 Print Sheet */
  function renderPrintSheet() {
    const preset = getPreset();
    const blank = Boolean(prefs.printBlank);
    const sum = computeTieSummary();
    const titleLeft = state.preset === "liga4" ? t("printLigaTitle") : t("printMatchTitle");
    const dateFmt = state.meta.date ? state.meta.date.split("-").reverse().join(".") : "";

    const chk = (val, target) => `
      <span class="pr-check">
        <span class="pr-check-box">${val === target ? "X" : ""}</span>
        <span>${target}</span>
      </span>
    `;

    const rosterRows = [];
    for (let i = 0; i < preset.playerCount; i++) {
      const pA = getPlayer("a", i + 1);
      const pB = getPlayer("b", i + 1);
      const dA = pA.dupr ? ` (${escapeHtml(pA.dupr)})` : "";
      const dB = pB.dupr ? ` (${escapeHtml(pB.dupr)})` : "";
      rosterRows.push(`
        <tr>
          <td style="width:36px">${blank ? "" : escapeHtml(pA.pos)}</td>
          <td class="pr-left"><strong>A${i + 1}:</strong> ${blank ? "" : escapeHtml(pA.name) + dA}</td>
          <td class="pr-sep"></td>
          <td class="pr-left"><strong>B${i + 1}:</strong> ${blank ? "" : escapeHtml(pB.name) + dB}</td>
          <td style="width:36px">${blank ? "" : escapeHtml(pB.pos)}</td>
        </tr>
      `);
    }

    const matchRows = preset.pairings.map((pair, idx) => {
      const m = state.matches[idx];
      const st = computeMatchStats(m);
      const cellSet = (si) => {
        if (blank) return ":";
        const s = m.sets[si];
        return s && s.a !== null && s.b !== null ? `${s.a} : ${s.b}` : ":";
      };
      const nameA1 = blank ? `A${pair.a[0]}` : escapeHtml(getPlayerName("a", pair.a[0]));
      const nameA2 = blank ? `A${pair.a[1]}` : escapeHtml(getPlayerName("a", pair.a[1]));
      const nameB1 = blank ? `B${pair.b[0]}` : escapeHtml(getPlayerName("b", pair.b[0]));
      const nameB2 = blank ? `B${pair.b[1]}` : escapeHtml(getPlayerName("b", pair.b[1]));
      const gameA = m.status === "final" && st.winner === "a" ? 1 : 0;
      const gameB = m.status === "final" && st.winner === "b" ? 1 : 0;

      return `
        <tr>
          <td>R${pair.round}·C${pair.court}</td>
          <td class="pr-left">${nameA1}</td>
          <td class="pr-left">${nameA2}</td>
          <td>-</td>
          <td class="pr-left">${nameB1}</td>
          <td class="pr-left">${nameB2}</td>
          <td>${cellSet(0)}</td>
          <td>${cellSet(1)}</td>
          <td>${cellSet(2)}</td>
          <td>${blank || !st.playedSets ? ":" : `${st.setsA} : ${st.setsB}`}</td>
          <td>${blank || m.status !== "final" ? ":" : `${gameA} : ${gameB}`}</td>
        </tr>
      `;
    }).join("");

    const winnerText = blank ? "" : sum.leader ? (sum.leader === "a" ? state.meta.teamA : state.meta.teamB) : (sum.completed > 0 ? t("tieLabel") : "");
    const sigImg = (key) => (!blank && state.signatures[key]) ? `<img src="${state.signatures[key]}" alt="Unterschrift" />` : "";

    $("printSheet").innerHTML = `
      <div class="pr-banner">
        <div class="pr-banner-cell">${escapeHtml(titleLeft)}</div>
        <div class="pr-banner-logo"><img src="assets/sgd-pickleball-logo.webp" alt="SG Dietzenbach Pickleball" /></div>
        <div class="pr-banner-cell">${escapeHtml(t("printClubTitle"))}</div>
      </div>
      <div class="pr-meta-grid">
        <div class="pr-meta-box"><span class="pr-meta-label">${t("klasseLabel")}:</span>${chk(state.meta.klasse, "Regionalliga")}${chk(state.meta.klasse, "Oberliga")}${chk(state.meta.klasse, "Bezirksliga")}</div>
        <div class="pr-meta-box"><span class="pr-meta-label">${t("dateLabel")}:</span><span>${escapeHtml(dateFmt)}</span></div>
        <div class="pr-meta-box"><span class="pr-meta-label">${t("staffelLabel")}:</span>${chk(state.meta.staffel, "Nord")}${chk(state.meta.staffel, "Mitte")}${chk(state.meta.staffel, "Süd")}</div>
        <div class="pr-meta-box"><span class="pr-meta-label">${t("locationLabel")}:</span><span>${escapeHtml(state.meta.location)}</span></div>
      </div>
      <div class="pr-vs-row">
        <div><div class="pr-team-line">${escapeHtml(state.meta.teamA)}</div><div class="pr-team-sub">${t("teamALabel")}</div></div>
        <div class="pr-vs">vs.</div>
        <div><div class="pr-team-line">${escapeHtml(state.meta.teamB)}</div><div class="pr-team-sub">${t("teamBLabel")}</div></div>
      </div>
      <table class="pr-table">
        <thead><tr><th style="width:36px">Pos.*</th><th class="pr-left">Name / DUPR (${escapeHtml(state.meta.teamA)})</th><th class="pr-sep" style="background:transparent"></th><th class="pr-left">Name / DUPR (${escapeHtml(state.meta.teamB)})</th><th style="width:36px">Pos.*</th></tr></thead>
        <tbody>${rosterRows.join("")}</tbody>
      </table>
      <div class="pr-footnote">${t("printPosNote")}</div>
      <table class="pr-table">
        <thead>
          <tr><th rowspan="2" style="width:48px">Runde</th><th colspan="2">${escapeHtml(state.meta.teamA)}</th><th rowspan="2" style="width:16px"></th><th colspan="2">${escapeHtml(state.meta.teamB)}</th><th colspan="5">Ergebnisse</th></tr>
          <tr class="pr-subhead"><th>Spieler/in 1</th><th>Spieler/in 2</th><th>Spieler/in 1</th><th>Spieler/in 2</th><th style="width:54px">Satz 1</th><th style="width:54px">Satz 2</th><th style="width:54px">Satz 3</th><th style="width:46px">${t("colSets")}</th><th style="width:46px">${t("colGames")}</th></tr>
        </thead>
        <tbody>
          ${matchRows}
          <tr class="pr-sum"><td colspan="6" style="text-align:right">${t("colSum")}:</td><td colspan="3">${blank ? "Bälle A : Bälle B" : `${sum.ballsA} : ${sum.ballsB}`}</td><td>${blank ? ":" : `${sum.setsA} : ${sum.setsB}`}</td><td>${blank ? ":" : `${sum.matchesA} : ${sum.matchesB}`}</td></tr>
        </tbody>
      </table>
      <div class="pr-sign-row">
        <div><div class="pr-sign-label">${t("winnerPrefix")}:</div><div class="pr-winner-box">${escapeHtml(winnerText)}</div></div>
        <div><div class="pr-sign-label">${t("sigRef")}:</div><div class="pr-sign-line">${sigImg("ref")}</div></div>
        <div><div class="pr-sign-label">${escapeHtml(state.meta.teamA)}:</div><div class="pr-sign-line">${sigImg("teamA")}</div></div>
        <div><div class="pr-sign-label">${escapeHtml(state.meta.teamB)}:</div><div class="pr-sign-line">${sigImg("teamB")}</div></div>
      </div>
      <div class="pr-note-box"><div class="pr-sign-label">${t("noteTitle")}:</div><div class="pr-note-line">${blank ? "" : escapeHtml(state.notes || "")}</div><div class="pr-note-line"></div></div>
    `;
  }

  function bindEvents() {
    $("brandLink").addEventListener("click", (e) => { e.preventDefault(); setView("matches"); });
    document.querySelectorAll("[data-view]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        prefs.lang = btn.dataset.lang;
        savePrefs();
        renderAll();
      });
    });

    $("themeToggleBtn").addEventListener("click", () => {
      prefs.theme = prefs.theme === "dark" ? "light" : "dark";
      savePrefs();
      applyTheme();
    });

    $("roleAuthBtn").addEventListener("click", () => {
      if (authRole === "viewer") openAuthModal("scorer");
      else handleLogout();
    });

    $("saveAdminBtn").addEventListener("click", saveAdminState);

    $("scoreActionBtn").addEventListener("click", (e) => {
      if (authRole !== "scorer") return;
      const next = state.matches.find((m) => m.status !== "final");
      if (next) openScoreModal(next.id, e.currentTarget);
    });

    const doPrint = () => { renderPrintSheet(); window.print(); };
    $("printProtocolBtn").addEventListener("click", doPrint);

    // Court filter
    document.querySelectorAll('[data-seg="court"] .seg-tab').forEach((btn) => {
      btn.addEventListener("click", () => {
        courtFilter = btn.dataset.courtFilter;
        renderMatchesList();
      });
    });

    // Match card click
    $("matchesList").addEventListener("click", (e) => {
      const card = e.target.closest("[data-open-match]");
      if (!card) return;
      openScoreModal(card.dataset.openMatch, card);
    });

    // Auth modal controls
    $("closeAuthModalBtn").addEventListener("click", closeAuthModal);
    $("cancelAuthBtn").addEventListener("click", closeAuthModal);
    $("authModal").addEventListener("click", (e) => { if (e.target === $("authModal")) closeAuthModal(); });
    $("authForm").addEventListener("submit", handleAuthSubmit);

    // Preset switch (Admin)
    document.querySelectorAll('[data-seg="preset"] .seg-tab').forEach((btn) => {
      btn.addEventListener("click", () => {
        if (authRole !== "admin" || btn.hidden || state.preset === btn.dataset.preset) return;
        state.preset = btn.dataset.preset;
        adminDirty = true;
        renderAll();
      });
    });

    // Admin toggle to show/hide 6-player mode
    $("inputAllowSixPlayers").addEventListener("change", (e) => {
      if (authRole !== "admin") return;
      state.allowSixPlayers = e.target.checked;
      if (!state.allowSixPlayers) state.preset = "liga4";
      adminDirty = true;
      renderAll();
    });

    // Admin meta & rules edits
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
    bindMeta("inputTeamA", "teamA");
    bindMeta("inputTeamB", "teamB");
    bindMeta("inputDate", "date");
    bindMeta("inputTime", "time");
    bindMeta("inputLocation", "location");
    bindMeta("inputKlasse", "klasse");
    bindMeta("inputStaffel", "staffel");

    $("swapTeamsBtn").addEventListener("click", () => {
      if (authRole !== "admin") return;
      const tmpT = state.meta.teamA; state.meta.teamA = state.meta.teamB; state.meta.teamB = tmpT;
      const tmpP = state.playersA; state.playersA = state.playersB; state.playersB = tmpP;
      adminDirty = true;
      renderAll();
      showToast(t("toastSwappedTeams"));
    });

    const handleRosterInput = (e) => {
      if (authRole !== "admin") return;
      const inp = e.target.closest("[data-player-side]");
      if (!inp) return;
      const side = inp.dataset.playerSide;
      const idx = Number(inp.dataset.playerIdx);
      const field = inp.dataset.playerField;
      const list = side === "a" ? state.playersA : state.playersB;
      if (!list[idx]) list[idx] = { slot: idx + 1, pos: String(idx + 1), name: "", dupr: "" };
      list[idx][field] = inp.value;
      adminDirty = true;
      const da = getTeamAvgDupr("a");
      const db = getTeamAvgDupr("b");
      $("rosterDuprA").textContent = da !== null ? `Ø DUPR ${da.toFixed(2)}` : "";
      $("rosterDuprB").textContent = db !== null ? `Ø DUPR ${db.toFixed(2)}` : "";
    };
    $("rosterListA").addEventListener("input", handleRosterInput);
    $("rosterListB").addEventListener("input", handleRosterInput);

    $("clearRosterABtn").addEventListener("click", () => {
      if (authRole !== "admin" || !window.confirm(t("confirmClearNames"))) return;
      state.playersA = makeDefaultPlayers(6);
      adminDirty = true;
      renderLineupView();
    });
    $("clearRosterBBtn").addEventListener("click", () => {
      if (authRole !== "admin" || !window.confirm(t("confirmClearNames"))) return;
      state.playersB = makeDefaultPlayers(6);
      adminDirty = true;
      renderLineupView();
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

    // Notes debounce save (Scorer or Admin)
    let noteTimer = null;
    $("inputNotes").addEventListener("input", (e) => {
      state.notes = e.target.value;
      renderPrintSheet();
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => persistProtocol({ notes: state.notes }), 500);
    });

    $("inputPrintBlank").addEventListener("change", (e) => {
      prefs.printBlank = e.target.checked;
      savePrefs();
      renderPrintSheet();
    });

    document.querySelectorAll("[data-clear-sig]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.clearSig;
        state.signatures[key] = "";
        drawSavedSignatures();
        persistProtocol({ signatures: { [key]: "" } });
      });
    });

    $("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `sgd-freundschaft-${state.meta.date || "match"}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(t("toastExported"));
    });

    $("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || authRole !== "admin") return;
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          const res = await apiFetch("/api/admin/state", {
            method: "PUT",
            body: JSON.stringify({ action: "importState", state: parsed })
          });
          if (!res.ok) throw new Error("fail");
          state = res.data.state;
          adminDirty = false;
          renderAll();
          showToast(t("toastImported"));
        } catch {
          showToast(t("toastImportErr"));
        }
        e.target.value = "";
      };
      reader.readAsText(file);
    });

    $("resetScoresBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || !window.confirm(t("confirmResetScores"))) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "resetScores" }) });
      if (res.ok) { state = res.data.state; renderAll(); showToast(t("toastResetScores")); }
    });
    $("resetAllBtn").addEventListener("click", async () => {
      if (authRole !== "admin" || !window.confirm(t("confirmResetAll"))) return;
      const res = await apiFetch("/api/admin/state", { method: "PUT", body: JSON.stringify({ action: "resetAll" }) });
      if (res.ok) { state = res.data.state; adminDirty = false; renderAll(); showToast(t("toastResetAll")); }
    });

    // Undo toast (restores previous match via /api/score)
    $("toastUndoBtn").addEventListener("click", async () => {
      if (!undoPayload || authRole !== "scorer") return;
      const { matchId, match } = undoPayload;
      undoPayload = null;
      const res = await apiFetch("/api/score", { method: "PUT", body: JSON.stringify({ matchId, match }) });
      if (res.ok) { state = res.data.state; renderAll(); showToast(t("toastUndone")); }
    });

    // Score modal events
    $("closeScoreModalBtn").addEventListener("click", closeScoreModal);
    $("cancelScoreBtn").addEventListener("click", closeScoreModal);
    $("scoreModal").addEventListener("click", (e) => { if (e.target === $("scoreModal")) closeScoreModal(); });
    document.querySelectorAll('[data-seg="status"] .seg-tab').forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!modalDraft) return;
        modalStatusManual = true;
        modalDraft.status = btn.dataset.status;
        syncModalUI(false);
      });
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
      applyAutoStatus();
      syncModalUI(false);
    });
    $("quickChipsB").addEventListener("click", (e) => {
      const c = e.target.closest("[data-quick-val]");
      if (!c || !modalDraft) return;
      modalDraft.sets[modalActiveSet].b = Number(c.dataset.quickVal);
      if (modalDraft.sets[modalActiveSet].a === null) modalDraft.sets[modalActiveSet].a = 0;
      applyAutoStatus();
      syncModalUI(false);
    });
    $("swapSetScoreBtn").addEventListener("click", () => {
      if (!modalDraft) return;
      const s = modalDraft.sets[modalActiveSet];
      const tmp = s.a; s.a = s.b; s.b = tmp;
      applyAutoStatus();
      syncModalUI(false);
    });
    $("clearMatchBtn").addEventListener("click", async () => {
      if (modalMatchId === null || authRole !== "scorer") return;
      const prevMatch = JSON.parse(JSON.stringify(state.matches[modalMatchId - 1]));
      const res = await apiFetch("/api/score", {
        method: "PUT",
        body: JSON.stringify({
          matchId: modalMatchId,
          match: { id: modalMatchId, status: "scheduled", sets: [{ a: null, b: null }, { a: null, b: null }, { a: null, b: null }], note: "" }
        })
      });
      if (res.ok) {
        undoPayload = { matchId: modalMatchId, match: prevMatch };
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
      }
    });

    window.addEventListener("resize", () => refreshAllSegThumbs(true));
  }

  // Boot: load session & live state from server, then poll gently every 6s
  renderAll();
  initSignaturePads();
  bindEvents();
  refreshSessionAndState(false).then(() => requestAnimationFrame(() => refreshAllSegThumbs(true)));
  pollTimer = setInterval(() => {
    if (!document.hidden) refreshSessionAndState(true);
  }, POLL_MS);
  void pollTimer;
})();
