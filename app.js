(() => {
  const STORAGE_KEY = "fifa-2026-predictor-state-v1";
  const RESULTS_KEY = "fifa-2026-predictor-results-v1";

  const teams = [
    ["MEX", "Mexico", "🇲🇽"],
    ["RSA", "South Africa", "🇿🇦"],
    ["KOR", "South Korea", "🇰🇷"],
    ["CZE", "Czechia", "🇨🇿"],
    ["SUI", "Switzerland", "🇨🇭"],
    ["CAN", "Canada", "🇨🇦"],
    ["BIH", "Bosnia and Herzegovina", "🇧🇦"],
    ["QAT", "Qatar", "🇶🇦"],
    ["BRA", "Brazil", "🇧🇷"],
    ["MAR", "Morocco", "🇲🇦"],
    ["SCO", "Scotland", "🏴󠁧󠁢󠁳󠁣󠁴󠁿"],
    ["HAI", "Haiti", "🇭🇹"],
    ["USA", "United States", "🇺🇸"],
    ["AUS", "Australia", "🇦🇺"],
    ["PAR", "Paraguay", "🇵🇾"],
    ["TUR", "Türkiye", "🇹🇷"],
    ["GER", "Germany", "🇩🇪"],
    ["CIV", "Ivory Coast", "🇨🇮"],
    ["ECU", "Ecuador", "🇪🇨"],
    ["CUW", "Curacao", "🇨🇼"],
    ["NED", "Netherlands", "🇳🇱"],
    ["JPN", "Japan", "🇯🇵"],
    ["SWE", "Sweden", "🇸🇪"],
    ["TUN", "Tunisia", "🇹🇳"],
    ["EGY", "Egypt", "🇪🇬"],
    ["IRN", "Iran", "🇮🇷"],
    ["BEL", "Belgium", "🇧🇪"],
    ["NZL", "New Zealand", "🇳🇿"],
    ["ESP", "Spain", "🇪🇸"],
    ["URU", "Uruguay", "🇺🇾"],
    ["CPV", "Cape Verde", "🇨🇻"],
    ["KSA", "Saudi Arabia", "🇸🇦"],
    ["FRA", "France", "🇫🇷"],
    ["NOR", "Norway", "🇳🇴"],
    ["SEN", "Senegal", "🇸🇳"],
    ["IRQ", "Iraq", "🇮🇶"],
    ["ARG", "Argentina", "🇦🇷"],
    ["AUT", "Austria", "🇦🇹"],
    ["ALG", "Algeria", "🇩🇿"],
    ["JOR", "Jordan", "🇯🇴"],
    ["COL", "Colombia", "🇨🇴"],
    ["POR", "Portugal", "🇵🇹"],
    ["COD", "DR Congo", "🇨🇩"],
    ["UZB", "Uzbekistan", "🇺🇿"],
    ["ENG", "England", "🏴"],
    ["GHA", "Ghana", "🇬🇭"],
    ["CRO", "Croatia", "🇭🇷"],
    ["PAN", "Panama", "🇵🇦"],
  ].map(([code, name, flag]) => ({ code, name, flag }));

  const groups = [
    ["A", ["MEX", "RSA", "KOR", "CZE"]],
    ["B", ["SUI", "CAN", "BIH", "QAT"]],
    ["C", ["BRA", "MAR", "SCO", "HAI"]],
    ["D", ["USA", "AUS", "PAR", "TUR"]],
    ["E", ["GER", "CIV", "ECU", "CUW"]],
    ["F", ["NED", "JPN", "SWE", "TUN"]],
    ["G", ["EGY", "IRN", "BEL", "NZL"]],
    ["H", ["ESP", "URU", "CPV", "KSA"]],
    ["I", ["FRA", "NOR", "SEN", "IRQ"]],
    ["J", ["ARG", "AUT", "ALG", "JOR"]],
    ["K", ["COL", "POR", "COD", "UZB"]],
    ["L", ["ENG", "GHA", "CRO", "PAN"]],
  ];

  const teamByCode = Object.fromEntries(teams.map((team) => [team.code, team]));
  const groupIds = groups.map(([id]) => id);

  const round32 = [
    { id: "73", seeds: [rank("A", 2), rank("B", 2)] },
    { id: "74", seeds: [rank("E", 1), third("A/B/C/D/F", ["A", "B", "C", "D", "F"])] },
    { id: "75", seeds: [rank("F", 1), rank("C", 2)] },
    { id: "76", seeds: [rank("C", 1), rank("F", 2)] },
    { id: "77", seeds: [rank("I", 1), third("C/D/F/G/H", ["C", "D", "F", "G", "H"])] },
    { id: "78", seeds: [rank("E", 2), rank("I", 2)] },
    { id: "79", seeds: [rank("A", 1), third("C/E/F/H/I", ["C", "E", "F", "H", "I"])] },
    { id: "80", seeds: [rank("L", 1), third("E/H/I/J/K", ["E", "H", "I", "J", "K"])] },
    { id: "81", seeds: [rank("D", 1), third("B/E/F/I/J", ["B", "E", "F", "I", "J"])] },
    { id: "82", seeds: [rank("G", 1), third("A/E/H/I/J", ["A", "E", "H", "I", "J"])] },
    { id: "83", seeds: [rank("K", 2), rank("L", 2)] },
    { id: "84", seeds: [rank("H", 1), rank("J", 2)] },
    { id: "85", seeds: [rank("B", 1), third("E/F/G/I/J", ["E", "F", "G", "I", "J"])] },
    { id: "86", seeds: [rank("J", 1), rank("H", 2)] },
    { id: "87", seeds: [rank("K", 1), third("D/E/I/J/L", ["D", "E", "I", "J", "L"])] },
    { id: "88", seeds: [rank("D", 2), rank("G", 2)] },
  ];

  const round16 = [
    match("89", ["73", "75"]),
    match("90", ["74", "77"]),
    match("91", ["76", "78"]),
    match("92", ["79", "80"]),
    match("93", ["83", "84"]),
    match("94", ["81", "82"]),
    match("95", ["86", "88"]),
    match("96", ["85", "87"]),
  ];

  const quarterfinals = [
    match("97", ["89", "90"]),
    match("98", ["93", "94"]),
    match("99", ["91", "92"]),
    match("100", ["95", "96"]),
  ];

  const semifinals = [match("101", ["97", "98"]), match("102", ["99", "100"])];
  const final = [match("104", ["101", "102"])];

  const rounds = [
    ["Round of 32", round32],
    ["Round of 16", round16],
    ["Quarterfinals", quarterfinals],
    ["Semifinals", semifinals],
    ["Final", final],
  ];
  const allMatches = [...round32, ...round16, ...quarterfinals, ...semifinals, ...final];
  const matchById = Object.fromEntries(allMatches.map((item) => [item.id, item]));
  const bracketMapSides = {
    left: {
      r32: ["73", "75", "74", "77", "83", "84", "81", "82"],
      r16: ["89", "90", "93", "94"],
      qf: ["97", "98"],
      sf: ["101"],
    },
    right: {
      sf: ["102"],
      qf: ["99", "100"],
      r16: ["91", "92", "95", "96"],
      r32: ["76", "78", "79", "80", "86", "88", "85", "87"],
    },
  };

  let state = loadState();
  let dragPayload = null;
  let selectedTeam = null;
  let toastTimer = null;

  const el = {
    groupGrid: document.querySelector("#groupGrid"),
    thirdPlaceBoard: document.querySelector("#thirdPlaceBoard"),
    bracketMap: document.querySelector("#bracketMap"),
    bracketBoard: document.querySelector("#bracketBoard"),
    championName: document.querySelector("#championName"),
    championBadge: document.querySelector("#championBadge"),
    qualifiedCount: document.querySelector("#qualifiedCount"),
    thirdCount: document.querySelector("#thirdCount"),
    winnerCount: document.querySelector("#winnerCount"),
    selectedTeamStatus: document.querySelector("#selectedTeamStatus"),
    toast: document.querySelector("#toast"),
  };

  render();

  document.addEventListener("click", handleClick);
  document.addEventListener("dragstart", handleDragStart);
  document.addEventListener("dragend", handleDragEnd);
  document.addEventListener("dragover", handleDragOver);
  document.addEventListener("dragleave", handleDragLeave);
  document.addEventListener("drop", handleDrop);

  function rank(group, position) {
    return { type: "rank", group, position, label: `${position}${group}` };
  }

  function third(label, allowed) {
    return { type: "third", label: `3${label.replaceAll("/", "")}`, allowed };
  }

  function match(id, from) {
    return { id, from };
  }

  function defaultState() {
    return {
      groups: Object.fromEntries(groups.map(([id, list]) => [id, [...list]])),
      thirdRanking: ["ECU", "BIH", "SWE", "CRO", "KOR", "ALG", "PAR", "SCO", "CPV", "BEL", "COD", "SEN"],
      winners: {},
    };
  }

  function loadState() {
    const fallback = defaultState();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!saved || typeof saved !== "object") return fallback;
      return normalizeState({ ...fallback, ...saved });
    } catch {
      return fallback;
    }
  }

  function normalizeState(nextState) {
    const validTeams = new Set(teams.map((team) => team.code));
    const normalizedGroups = {};

    for (const [groupId, defaultTeams] of groups) {
      const savedGroup = Array.isArray(nextState.groups?.[groupId]) ? nextState.groups[groupId] : [];
      const merged = [...savedGroup, ...defaultTeams].filter((code, index, list) => {
        return validTeams.has(code) && defaultTeams.includes(code) && list.indexOf(code) === index;
      });
      normalizedGroups[groupId] = merged.slice(0, 4);
    }

    return {
      groups: normalizedGroups,
      thirdRanking: Array.isArray(nextState.thirdRanking) ? nextState.thirdRanking.filter((code) => validTeams.has(code)) : [],
      winners: nextState.winners && typeof nextState.winners === "object" ? { ...nextState.winners } : {},
    };
  }

  function saveState(showMessage = false) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const resultsSaved = saveResultsSnapshot(buildResultsSnapshot());
      if (showMessage) {
        showToast(resultsSaved ? "Prediction and results saved on this device." : "Prediction saved. Results storage is blocked.");
      }
    } catch {
      if (showMessage) showToast("Save failed. Local storage is blocked in this browser.");
    }
  }

  function render() {
    state = normalizeState(state);
    refreshThirdRanking();
    pruneWinners();
    renderChampion();
    renderSummary();
    renderGroups();
    renderThirds();
    renderBracketMap();
    renderBracket();
    renderSelectedTeam();
    saveState(false);
  }

  function renderChampion() {
    const champion = state.winners["104"] ? teamByCode[state.winners["104"]] : null;
    el.championName.textContent = champion ? champion.name : "Awaiting final pick";
    el.championBadge.textContent = champion ? champion.code : "CUP";
  }

  function renderSummary() {
    const round32Teams = getRound32Teams().filter(Boolean);
    el.qualifiedCount.textContent = new Set(round32Teams).size.toString();
    el.thirdCount.textContent = selectedThirdCodes().length.toString();
    el.winnerCount.textContent = Object.keys(state.winners).length.toString();
  }

  function renderSelectedTeam() {
    if (!selectedTeam || !teamByCode[selectedTeam]) {
      el.selectedTeamStatus.textContent = "No team selected";
      el.selectedTeamStatus.classList.remove("has-team");
      return;
    }

    const team = teamByCode[selectedTeam];
    el.selectedTeamStatus.textContent = `${team.code} ${team.name} selected`;
    el.selectedTeamStatus.classList.add("has-team");
  }

  function renderGroups() {
    el.groupGrid.innerHTML = groupIds
      .map((groupId) => {
        const list = state.groups[groupId];
        const teamsHtml = list
          .map((code, index) => {
            const team = teamByCode[code];
            const role = index < 2 ? "is-qualifier" : index === 2 ? "is-third" : "";
            const upDisabled = index === 0 ? "disabled" : "";
            const downDisabled = index === list.length - 1 ? "disabled" : "";
            return `
              <li class="group-team ${role}" draggable="true" data-team="${code}" data-group="${groupId}" data-group-index="${index}" data-selectable-team="${code}">
                <span class="rank">${index + 1}</span>
                ${teamLabel(team)}
                <span class="move-controls" aria-label="${team.name} group rank controls">
                  <button class="icon-button" type="button" title="Move up" data-action="move-group" data-group="${groupId}" data-team="${code}" data-dir="-1" ${upDisabled}>↑</button>
                  <button class="icon-button" type="button" title="Move down" data-action="move-group" data-group="${groupId}" data-team="${code}" data-dir="1" ${downDisabled}>↓</button>
                </span>
              </li>
            `;
          })
          .join("");

        return `
          <article class="group-card">
            <div class="group-title">
              <h3>Group ${groupId}</h3>
              <span>1-2 + third</span>
            </div>
            <ol class="group-list" data-group-list="${groupId}">
              ${teamsHtml}
            </ol>
          </article>
        `;
      })
      .join("");
  }

  function renderThirds() {
    const selected = state.thirdRanking.slice(0, 8);
    const bubble = state.thirdRanking.slice(8);

    el.thirdPlaceBoard.innerHTML = `
      <div class="third-column">
        <div class="third-column-header">
          <h3>Selected</h3>
          <span>${selected.length}/8</span>
        </div>
        <div class="third-list" data-third-zone="selected">
          ${selected.map((code, index) => thirdChip(code, index)).join("")}
        </div>
      </div>
      <div class="third-column">
        <div class="third-column-header">
          <h3>Bubble</h3>
          <span>${bubble.length}</span>
        </div>
        <div class="third-list bubble" data-third-zone="bubble">
          ${bubble.map((code, index) => thirdChip(code, index + 8)).join("")}
        </div>
      </div>
    `;
  }

  function thirdChip(code, index) {
    const team = teamByCode[code];
    const groupId = thirdGroupForTeam(code);
    const selectedClass = index < 8 ? "selected" : "";
    return `
      <div class="third-chip ${selectedClass}" draggable="true" data-team="${code}" data-third-code="${code}" data-third-index="${index}" data-selectable-team="${code}">
        <span class="rank">${index + 1}</span>
        ${teamLabel(team, `Group ${groupId || "?"}`)}
        <span class="move-controls" aria-label="${team.name} third-place rank controls">
          <button class="icon-button" type="button" title="Move up" data-action="move-third" data-team="${code}" data-dir="-1" ${index === 0 ? "disabled" : ""}>↑</button>
          <button class="icon-button" type="button" title="Move down" data-action="move-third" data-team="${code}" data-dir="1" ${index === state.thirdRanking.length - 1 ? "disabled" : ""}>↓</button>
        </span>
      </div>
    `;
  }

  function renderBracket() {
    el.bracketBoard.innerHTML = rounds
      .map(([title, matches], roundIndex) => {
        const completed = matches.filter((item) => state.winners[item.id]).length;
        return `
          <section class="round" style="--round-index: ${roundIndex}" data-round="${roundIndex + 1}">
            <div class="round-heading">
              <div>
                <span class="round-kicker">Stage ${roundIndex + 1}</span>
                <h3>${title}</h3>
              </div>
              <small><strong>${completed}</strong>/${matches.length}</small>
            </div>
            <div class="matches">
              ${matches.map((item) => matchCard(item)).join("")}
            </div>
          </section>
        `;
      })
      .join("");
  }

  function renderBracketMap() {
    const champion = state.winners["104"] ? teamByCode[state.winners["104"]] : null;
    const finalistA = state.winners["101"] ? teamByCode[state.winners["101"]] : null;
    const finalistB = state.winners["102"] ? teamByCode[state.winners["102"]] : null;

    el.bracketMap.innerHTML = `
      <div class="map-header">
        <div>
          <p class="eyebrow">Knockout Map</p>
          <h3>Elimination directe</h3>
        </div>
        <button class="map-jump" type="button" data-action="scroll-bracket">Vue complete</button>
      </div>
      <div class="map-field" aria-label="World Cup knockout bracket overview">
        <div class="map-side map-left">
          ${mapColumn("Round 32", bracketMapSides.left.r32, "r32")}
          ${mapColumn("Round 16", bracketMapSides.left.r16, "r16")}
          ${mapColumn("Quarter", bracketMapSides.left.qf, "qf")}
          ${mapColumn("Semi", bracketMapSides.left.sf, "sf")}
        </div>
        <div class="map-center">
          <div class="map-final-card">
            <span class="map-final-label">Finale</span>
            <div class="map-finalists">
              ${mapFinalist(finalistA)}
              ${mapFinalist(finalistB)}
            </div>
            <div class="map-champion ${champion ? "has-team" : ""}">
              ${champion ? mapTeam(champion.code, true) : mapEmptyTeam("Champion")}
            </div>
          </div>
        </div>
        <div class="map-side map-right">
          ${mapColumn("Semi", bracketMapSides.right.sf, "sf")}
          ${mapColumn("Quarter", bracketMapSides.right.qf, "qf")}
          ${mapColumn("Round 16", bracketMapSides.right.r16, "r16")}
          ${mapColumn("Round 32", bracketMapSides.right.r32, "r32")}
        </div>
      </div>
    `;
  }

  function mapColumn(label, ids, density) {
    return `
      <div class="map-column density-${density}" aria-label="${label}">
        ${ids.map((id) => mapMatch(id)).join("")}
      </div>
    `;
  }

  function mapMatch(id) {
    const item = matchById[id];
    const entrants = getMatchEntrants(item);
    const winnerCode = state.winners[id];
    const label = getMatchLabels(item).join(" vs ");
    return `
      <button class="map-match ${winnerCode ? "is-live" : ""}" type="button" title="M${id}: ${label}" data-map-match="${id}">
        <span class="map-match-id">M${id}</span>
        ${entrants.map((code) => mapTeam(code, code && code === winnerCode)).join("")}
      </button>
    `;
  }

  function mapTeam(code, active = false) {
    if (!code || !teamByCode[code]) return mapEmptyTeam("TBD");
    const team = teamByCode[code];
    return `
      <span class="map-team ${active ? "active" : ""}" title="${team.name}">
        <span class="map-badge" style="--team-color: ${teamColor(team.code)}">${team.code}</span>
      </span>
    `;
  }

  function mapFinalist(team) {
    return team ? mapTeam(team.code, false) : mapEmptyTeam("Finalist");
  }

  function mapEmptyTeam(label) {
    return `
      <span class="map-team empty" title="${label}">
        <span class="map-shield" aria-hidden="true"></span>
      </span>
    `;
  }

  function matchCard(item) {
    const entrants = getMatchEntrants(item);
    const labels = getMatchLabels(item);
    const winnerCode = state.winners[item.id];
    const winner = winnerCode ? teamByCode[winnerCode] : null;
    return `
      <article class="match-card ${winner ? "is-complete" : ""}">
        <div class="match-meta">
          <span>M${item.id}</span>
          <span class="route">${labels.join(" vs ")}</span>
        </div>
        <div class="match-teams">
          ${entrants
            .map((code, index) => teamSlot(code, {
              label: labels[index],
              matchId: item.id,
              picked: code && code === winnerCode,
            }))
            .join('<span class="versus" aria-hidden="true">VS</span>')}
        </div>
        <button class="winner-slot ${winner ? "has-winner" : "empty"}" type="button" data-winner-match="${item.id}" ${winner ? `draggable="true" data-team="${winner.code}" data-selectable-team="${winner.code}"` : ""}>
          <span class="slot-team">
            ${winner ? `${teamLabel(winner)}` : "<span>Winner slot</span>"}
          </span>
          <span class="slot-label">Winner</span>
        </button>
      </article>
    `;
  }

  function teamSlot(code, options) {
    if (!code || !teamByCode[code]) {
      return `
        <button class="team-slot empty" type="button" disabled>
          <span class="slot-team">Awaiting team</span>
          <span class="slot-label">${options.label}</span>
        </button>
      `;
    }

    const team = teamByCode[code];
    const picked = options.picked ? "is-picked" : "";
    return `
      <button class="team-slot ${picked}" type="button" draggable="true" data-team="${team.code}" data-match-team="${options.matchId}" data-selectable-team="${team.code}">
        <span class="slot-team">${teamLabel(team)}</span>
        <span class="slot-label">${options.label}</span>
      </button>
    `;
  }

  function teamLabel(team, meta = team.code) {
    const metaHtml = meta && meta !== team.code ? `<span class="team-code">${meta}</span>` : "";
    return `
      <span class="team-main">
        <span class="flag" style="--team-color: ${teamColor(team.code)}" aria-hidden="true">${team.code}</span>
        <span class="team-name">${team.name}</span>
        ${metaHtml}
      </span>
    `;
  }

  function teamColor(code) {
    const palette = [
      "#0f766e",
      "#b42318",
      "#2563eb",
      "#c47f00",
      "#6d5dfc",
      "#0f766e",
      "#b91c1c",
      "#047857",
      "#1d4ed8",
      "#a16207",
      "#be185d",
      "#155e75",
    ];
    const hash = [...code].reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return palette[hash % palette.length];
  }

  function getMatchEntrants(item) {
    if (item.seeds) {
      const allocation = allocateThirds();
      return item.seeds.map((seed, index) => resolveSeed(seed, `${item.id}-${index}`, allocation));
    }
    return item.from.map((matchId) => state.winners[matchId] || null);
  }

  function getMatchLabels(item) {
    if (item.seeds) return item.seeds.map((seed) => seed.label);
    return item.from.map((matchId) => `W${matchId}`);
  }

  function resolveSeed(seed, slotKey, allocation) {
    if (seed.type === "rank") return state.groups[seed.group][seed.position - 1] || null;
    return allocation[slotKey] || null;
  }

  function allocateThirds() {
    const selected = selectedThirdCodes().map((code, index) => ({
      code,
      group: thirdGroupForTeam(code),
      rank: index,
    }));
    const slots = [];

    for (const item of round32) {
      item.seeds.forEach((seed, index) => {
        if (seed.type !== "third") return;
        slots.push({
          key: `${item.id}-${index}`,
          allowed: seed.allowed,
          order: slots.length,
        });
      });
    }

    const orderedSlots = [...slots].sort((a, b) => {
      const aCount = selected.filter((team) => a.allowed.includes(team.group)).length;
      const bCount = selected.filter((team) => b.allowed.includes(team.group)).length;
      return aCount - bCount || a.order - b.order;
    });

    const result = assignThirdSlots(orderedSlots, selected, 0, new Set(), {});
    if (result) return result;

    const fallback = {};
    const used = new Set();
    for (const slot of slots) {
      const team = selected.find((candidate) => slot.allowed.includes(candidate.group) && !used.has(candidate.code));
      if (team) {
        fallback[slot.key] = team.code;
        used.add(team.code);
      }
    }
    return fallback;
  }

  function assignThirdSlots(slots, selected, slotIndex, used, allocation) {
    if (slotIndex >= slots.length) return allocation;
    const slot = slots[slotIndex];
    const candidates = selected
      .filter((team) => slot.allowed.includes(team.group) && !used.has(team.code))
      .sort((a, b) => a.rank - b.rank);

    for (const candidate of candidates) {
      used.add(candidate.code);
      const nextAllocation = { ...allocation, [slot.key]: candidate.code };
      const solved = assignThirdSlots(slots, selected, slotIndex + 1, used, nextAllocation);
      if (solved) return solved;
      used.delete(candidate.code);
    }

    return null;
  }

  function selectedThirdCodes() {
    return state.thirdRanking.slice(0, 8).filter((code) => currentThirdCodes().includes(code));
  }

  function getRound32Teams() {
    return round32.flatMap((item) => getMatchEntrants(item));
  }

  function currentThirdCodes() {
    return groupIds.map((groupId) => state.groups[groupId][2]).filter(Boolean);
  }

  function thirdGroupForTeam(code) {
    return groupIds.find((groupId) => state.groups[groupId][2] === code) || "";
  }

  function refreshThirdRanking() {
    const current = currentThirdCodes();
    const existing = state.thirdRanking.filter((code) => current.includes(code));
    const missing = current.filter((code) => !existing.includes(code));
    state.thirdRanking = [...existing, ...missing];
  }

  function pruneWinners() {
    let changed = false;
    for (const [, matches] of rounds) {
      for (const item of matches) {
        const winnerCode = state.winners[item.id];
        if (!winnerCode) continue;
        const entrants = getMatchEntrants(item).filter(Boolean);
        if (!entrants.includes(winnerCode)) {
          delete state.winners[item.id];
          changed = true;
        }
      }
    }
    return changed;
  }

  function handleClick(event) {
    const actionButton = event.target.closest("[data-action]");
    if (actionButton) {
      handleAction(actionButton);
      return;
    }

    const matchTeam = event.target.closest("[data-match-team]");
    if (matchTeam && matchTeam.dataset.team) {
      setWinner(matchTeam.dataset.matchTeam, matchTeam.dataset.team);
      return;
    }

    const winnerSlot = event.target.closest("[data-winner-match]");
    if (winnerSlot && selectedTeam) {
      setWinner(winnerSlot.dataset.winnerMatch, selectedTeam);
      return;
    }

    const selectable = event.target.closest("[data-selectable-team]");
    if (selectable) {
      selectedTeam = selectable.dataset.selectableTeam;
      document
        .querySelectorAll(".selected-outline")
        .forEach((node) => node.classList.remove("selected-outline"));
      selectable.classList.add("selected-outline");
      renderSelectedTeam();
    }
  }

  function handleAction(button) {
    const action = button.dataset.action;

    if (action === "move-group") {
      moveGroupTeam(button.dataset.group, button.dataset.team, Number(button.dataset.dir));
      return;
    }

    if (action === "move-third") {
      moveThirdTeam(button.dataset.team, Number(button.dataset.dir));
      return;
    }

    if (action === "save") {
      saveState(true);
      return;
    }

    if (action === "copy") {
      copySummary();
      return;
    }

    if (action === "share-whatsapp") {
      shareResultsWhatsApp();
      return;
    }

    if (action === "clear-bracket") {
      state.winners = {};
      render();
      showToast("Knockout picks cleared.");
      return;
    }

    if (action === "scroll-bracket") {
      el.bracketBoard.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    if (action === "reset") {
      state = defaultState();
      selectedTeam = null;
      render();
      showToast("Prediction board reset.");
    }
  }

  function moveGroupTeam(groupId, code, direction) {
    const list = state.groups[groupId];
    const index = list.indexOf(code);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= list.length) return;
    moveInArray(list, index, nextIndex);
    render();
  }

  function moveThirdTeam(code, direction) {
    const index = state.thirdRanking.indexOf(code);
    const nextIndex = index + direction;
    if (index < 0 || nextIndex < 0 || nextIndex >= state.thirdRanking.length) return;
    moveInArray(state.thirdRanking, index, nextIndex);
    render();
  }

  function setWinner(matchId, code) {
    const allMatches = rounds.flatMap(([, matches]) => matches);
    const item = allMatches.find((matchItem) => matchItem.id === matchId);
    if (!item) return;
    const entrants = getMatchEntrants(item).filter(Boolean);
    if (!entrants.includes(code)) {
      showToast("That team is not in this match.");
      return;
    }
    state.winners[matchId] = code;
    pruneWinners();
    selectedTeam = code;
    render();
  }

  function handleDragStart(event) {
    const draggable = event.target.closest("[draggable='true'][data-team]");
    if (!draggable) return;
    const payload = {
      code: draggable.dataset.team,
      group: draggable.dataset.group || "",
      third: draggable.dataset.thirdCode || "",
    };
    dragPayload = payload;
    selectedTeam = payload.code;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("application/json", JSON.stringify(payload));
    event.dataTransfer.setData("text/plain", payload.code);
    draggable.classList.add("dragging");
    renderSelectedTeam();
  }

  function handleDragEnd() {
    document.querySelectorAll(".dragging, .drop-hover").forEach((node) => {
      node.classList.remove("dragging", "drop-hover");
    });
    dragPayload = null;
  }

  function handleDragOver(event) {
    const target = getDropTarget(event.target);
    if (!target) return;
    event.preventDefault();
    target.classList.add("drop-hover");
  }

  function handleDragLeave(event) {
    const target = getDropTarget(event.target);
    if (target) target.classList.remove("drop-hover");
  }

  function handleDrop(event) {
    const target = getDropTarget(event.target);
    if (!target) return;
    event.preventDefault();
    target.classList.remove("drop-hover");

    const payload = readDropPayload(event);
    if (!payload?.code) return;

    if (target.dataset.groupList) {
      dropOnGroupList(payload, target, event.target.closest("[data-group-index]"));
      return;
    }

    if (target.dataset.thirdZone) {
      dropOnThirdList(payload, target, event.target.closest("[data-third-index]"));
      return;
    }

    if (target.dataset.winnerMatch) {
      setWinner(target.dataset.winnerMatch, payload.code);
    }
  }

  function getDropTarget(node) {
    return node.closest("[data-group-list], [data-third-zone], [data-winner-match]");
  }

  function readDropPayload(event) {
    if (dragPayload) return dragPayload;
    try {
      return JSON.parse(event.dataTransfer.getData("application/json"));
    } catch {
      const code = event.dataTransfer.getData("text/plain");
      return code ? { code } : null;
    }
  }

  function dropOnGroupList(payload, listTarget, itemTarget) {
    const groupId = listTarget.dataset.groupList;
    const list = state.groups[groupId];
    const fromIndex = list.indexOf(payload.code);
    if (fromIndex < 0) {
      showToast("Teams stay inside their original group.");
      return;
    }
    const targetIndex = itemTarget ? Number(itemTarget.dataset.groupIndex) : list.length - 1;
    moveInArray(list, fromIndex, targetIndex);
    render();
  }

  function dropOnThirdList(payload, listTarget, itemTarget) {
    if (!currentThirdCodes().includes(payload.code)) {
      showToast("Only third-place teams can enter this list.");
      return;
    }
    const fromIndex = state.thirdRanking.indexOf(payload.code);
    if (fromIndex < 0) return;
    let targetIndex = itemTarget ? Number(itemTarget.dataset.thirdIndex) : state.thirdRanking.length - 1;
    if (listTarget.dataset.thirdZone === "selected" && !itemTarget) targetIndex = 7;
    moveInArray(state.thirdRanking, fromIndex, targetIndex);
    render();
  }

  function moveInArray(list, fromIndex, toIndex) {
    if (fromIndex === toIndex) return;
    const [item] = list.splice(fromIndex, 1);
    list.splice(toIndex, 0, item);
  }

  function saveResultsSnapshot(snapshot = buildResultsSnapshot()) {
    try {
      localStorage.setItem(RESULTS_KEY, JSON.stringify(snapshot));
      return true;
    } catch {
      return false;
    }
  }

  function buildResultsSnapshot() {
    const thirdPlacePicks = selectedThirdCodes().map((code, index) => ({
      ...teamSnapshot(code),
      group: thirdGroupForTeam(code),
      rank: index + 1,
    }));

    const knockout = rounds.map(([title, matches]) => ({
      title,
      matches: matches.map((item) => ({
        id: item.id,
        labels: getMatchLabels(item),
        entrants: getMatchEntrants(item).map((code) => teamSnapshot(code)),
        winner: teamSnapshot(state.winners[item.id]),
      })),
    }));

    const round32Teams = getRound32Teams().filter(Boolean);

    return {
      savedAt: new Date().toISOString(),
      url: getShareUrl(),
      champion: teamSnapshot(state.winners["104"]),
      summary: {
        round32Teams: new Set(round32Teams).size,
        thirdPlacePicks: thirdPlacePicks.length,
        knockoutWinners: Object.keys(state.winners).length,
      },
      groups: groupIds.map((groupId) => {
        const standing = state.groups[groupId].map((code, index) => ({
          ...teamSnapshot(code),
          position: index + 1,
        }));
        return {
          id: groupId,
          standing,
          winner: standing[0],
          runnerUp: standing[1],
          third: standing[2],
        };
      }),
      thirdPlacePicks,
      knockout,
    };
  }

  function teamSnapshot(code) {
    const team = code ? teamByCode[code] : null;
    return team ? { code: team.code, name: team.name, flag: team.flag } : null;
  }

  function getShareUrl() {
    return window.location.href.split("#")[0];
  }

  function buildShareText(snapshot = buildResultsSnapshot()) {
    const champion = snapshot.champion ? snapshot.champion.name : "No champion picked yet";
    const groupLines = snapshot.groups
      .map((group) => {
        const names = group.standing.map((team) => `${team.position}) ${team.name}`).join(", ");
        return `Group ${group.id}: ${names}`;
      })
      .join("\n");
    const thirdLines =
      snapshot.thirdPlacePicks.map((team) => `${team.rank}) ${team.name} (Group ${team.group})`).join("\n") ||
      "No third-place picks selected yet";
    const finalMatch = snapshot.knockout.at(-1)?.matches[0];
    const finalLine = finalMatch?.winner ? `${finalMatch.winner.name} wins Match ${finalMatch.id}` : "Final winner not picked yet";

    return `FIFA 2026 Prediction Results
Champion: ${champion}
Final: ${finalLine}

${groupLines}

Best third-place picks:
${thirdLines}

Open the predictor:
${snapshot.url}`;
  }

  async function shareResultsWhatsApp() {
    const snapshot = buildResultsSnapshot();
    const saved = saveResultsSnapshot(snapshot);
    const text = buildShareText(snapshot);
    let image = null;

    try {
      image = createResultsImage(snapshot);
    } catch {
      showToast(saved ? "Results saved. Screenshot could not be created." : "Storage is blocked. Screenshot could not be created.");
    }

    try {
      if (image?.file && navigator.share && navigator.canShare?.({ files: [image.file] })) {
        await navigator.share({
          title: "FIFA 2026 Prediction Results",
          text,
          files: [image.file],
        });
        showToast(saved ? "Share sheet opened. Pick WhatsApp to send it." : "Share sheet opened. Storage is blocked.");
        return;
      }

      if (image?.blob) {
        downloadBlob(image.blob, image.filename);
      }
      openWhatsApp(text);
      showToast(
        image?.blob
          ? saved
            ? "Screenshot downloaded. WhatsApp opened with the summary."
            : "Screenshot downloaded. Storage is blocked."
          : "WhatsApp opened with the summary."
      );
    } catch (error) {
      if (error?.name === "AbortError") {
        showToast("Sharing canceled.");
        return;
      }
      if (image?.blob) downloadBlob(image.blob, image.filename);
      openWhatsApp(text);
      showToast("WhatsApp fallback opened with the summary.");
    }
  }

  function createResultsImage(snapshot) {
    const width = 1280;
    const margin = 48;
    const gap = 18;
    const groupCardHeight = 152;
    const groupRows = Math.ceil(snapshot.groups.length / 2);
    const thirdRows = Math.max(1, Math.ceil(snapshot.thirdPlacePicks.length / 4));
    const knockoutEntries = snapshot.knockout.flatMap((round) =>
      round.matches.map((matchItem) => ({ ...matchItem, stage: round.title }))
    );
    const knockoutRows = Math.max(1, Math.ceil(knockoutEntries.length / 2));
    const groupsHeight = 60 + groupRows * (groupCardHeight + gap);
    const thirdsHeight = 78 + thirdRows * 58;
    const knockoutHeight = 78 + knockoutRows * 52;
    const height = 230 + groupsHeight + thirdsHeight + knockoutHeight + 76;
    const ratio = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    const canvas = document.createElement("canvas");
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    const ctx = canvas.getContext("2d");
    ctx.scale(ratio, ratio);

    drawImageBackground(ctx, width, height);
    drawImageHeader(ctx, snapshot, width, margin);

    let y = 230;
    drawSectionTitle(ctx, "Group stage results", "Full ranking for every group", margin, y);
    y += 58;
    const groupWidth = (width - margin * 2 - gap) / 2;
    snapshot.groups.forEach((group, index) => {
      const x = margin + (index % 2) * (groupWidth + gap);
      const cardY = y + Math.floor(index / 2) * (groupCardHeight + gap);
      drawGroupResultCard(ctx, group, x, cardY, groupWidth, groupCardHeight);
    });

    y += groupRows * (groupCardHeight + gap) + 26;
    drawSectionTitle(ctx, "Best third-place picks", `${snapshot.summary.thirdPlacePicks}/8 selected for the Round of 32`, margin, y);
    y += 56;
    drawThirdPlaceRows(ctx, snapshot.thirdPlacePicks, margin, y, width - margin * 2);

    y += thirdRows * 58 + 30;
    drawSectionTitle(ctx, "Knockout results", `${snapshot.summary.knockoutWinners}/31 winners picked`, margin, y);
    y += 56;
    drawKnockoutRows(ctx, knockoutEntries, margin, y, width - margin * 2);

    drawImageFooter(ctx, snapshot, width, height, margin);

    const filename = `fifa-2026-prediction-results-${localDateSlug(snapshot.savedAt)}.png`;
    const blob = dataUrlToBlob(canvas.toDataURL("image/png"));
    const file = typeof File === "function" ? new File([blob], filename, { type: "image/png" }) : null;
    return { blob, file, filename };
  }

  function drawImageBackground(ctx, width, height) {
    ctx.fillStyle = "#071211";
    ctx.fillRect(0, 0, width, height);
    const headerGradient = ctx.createLinearGradient(0, 0, width, 210);
    headerGradient.addColorStop(0, "#0b5a3e");
    headerGradient.addColorStop(0.55, "#102022");
    headerGradient.addColorStop(1, "#c84d38");
    ctx.fillStyle = headerGradient;
    ctx.fillRect(0, 0, width, 210);
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    for (let x = 80; x < width; x += 170) {
      ctx.fillRect(x, 0, 2, height);
    }
  }

  function drawImageHeader(ctx, snapshot, width, margin) {
    const champion = snapshot.champion ? snapshot.champion.name : "Awaiting final pick";
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 52px Segoe UI, Arial, sans-serif";
    ctx.fillText("FIFA 2026 Prediction Results", margin, 82);
    ctx.font = "700 22px Segoe UI, Arial, sans-serif";
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.fillText(`Saved ${formatSnapshotDate(snapshot.savedAt)}`, margin, 120);

    drawRoundRect(ctx, margin, 146, width - margin * 2, 58, 16, "rgba(7, 18, 17, 0.5)", "rgba(255, 255, 255, 0.18)");
    ctx.fillStyle = "#d3a21b";
    ctx.font = "900 18px Segoe UI, Arial, sans-serif";
    ctx.fillText("Champion", margin + 24, 181);
    drawCodeBadge(ctx, snapshot.champion?.code || "CUP", width - margin - 104, 159, 64, 32, snapshot.champion?.code);
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 30px Segoe UI, Arial, sans-serif";
    ctx.fillText(fitText(ctx, champion, width - margin * 2 - 220), margin + 132, 184);
  }

  function drawSectionTitle(ctx, title, subtitle, x, y) {
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 30px Segoe UI, Arial, sans-serif";
    ctx.fillText(title, x, y + 28);
    ctx.fillStyle = "rgba(217, 227, 222, 0.72)";
    ctx.font = "700 16px Segoe UI, Arial, sans-serif";
    ctx.fillText(subtitle, x, y + 52);
  }

  function drawGroupResultCard(ctx, group, x, y, width, height) {
    drawRoundRect(ctx, x, y, width, height, 14, "#111d1f", "rgba(255, 255, 255, 0.12)");
    ctx.fillStyle = "#d3a21b";
    ctx.font = "900 18px Segoe UI, Arial, sans-serif";
    ctx.fillText(`Group ${group.id}`, x + 18, y + 31);

    group.standing.forEach((team, index) => {
      const rowY = y + 56 + index * 23;
      const roleColor = index < 2 ? "#2fd37a" : index === 2 ? "#d3a21b" : "#7f909b";
      ctx.fillStyle = roleColor;
      ctx.font = "900 16px Segoe UI, Arial, sans-serif";
      ctx.fillText(`${team.position}.`, x + 18, rowY + 16);
      drawCodeBadge(ctx, team.code, x + 52, rowY, 54, 22, team.code);
      ctx.fillStyle = "#f5faf7";
      ctx.font = "800 16px Segoe UI, Arial, sans-serif";
      ctx.fillText(fitText(ctx, team.name, width - 174), x + 118, rowY + 16);
    });
  }

  function drawThirdPlaceRows(ctx, teamsList, x, y, width) {
    const columns = 4;
    const gap = 12;
    const cellWidth = (width - gap * (columns - 1)) / columns;
    const cells = teamsList.length ? teamsList : [{ code: "TBD", name: "No teams selected", group: "-", rank: 1 }];
    cells.forEach((team, index) => {
      const cellX = x + (index % columns) * (cellWidth + gap);
      const cellY = y + Math.floor(index / columns) * 58;
      drawRoundRect(ctx, cellX, cellY, cellWidth, 46, 12, "#111d1f", "rgba(255, 255, 255, 0.12)");
      drawCodeBadge(ctx, team.code, cellX + 12, cellY + 11, 52, 24, team.code);
      ctx.fillStyle = "#f5faf7";
      ctx.font = "850 15px Segoe UI, Arial, sans-serif";
      ctx.fillText(fitText(ctx, `${team.rank}. ${team.name}`, cellWidth - 96), cellX + 76, cellY + 20);
      ctx.fillStyle = "rgba(217, 227, 222, 0.68)";
      ctx.font = "700 12px Segoe UI, Arial, sans-serif";
      ctx.fillText(`Group ${team.group}`, cellX + 76, cellY + 36);
    });
  }

  function drawKnockoutRows(ctx, entries, x, y, width) {
    const columns = 2;
    const gap = 16;
    const rowHeight = 52;
    const cellWidth = (width - gap) / columns;
    entries.forEach((entry, index) => {
      const cellX = x + (index % columns) * (cellWidth + gap);
      const cellY = y + Math.floor(index / columns) * rowHeight;
      const winnerCode = entry.winner?.code || "TBD";
      const entrants = entry.entrants.map((team) => team?.code || "TBD").join(" vs ");
      drawRoundRect(ctx, cellX, cellY, cellWidth, 42, 10, "#10191b", "rgba(255, 255, 255, 0.1)");
      ctx.fillStyle = "rgba(217, 227, 222, 0.66)";
      ctx.font = "800 12px Segoe UI, Arial, sans-serif";
      ctx.fillText(`${shortStageTitle(entry.stage)}  M${entry.id}`, cellX + 14, cellY + 16);
      ctx.fillStyle = "#f5faf7";
      ctx.font = "850 15px Segoe UI, Arial, sans-serif";
      ctx.fillText(fitText(ctx, entrants, cellWidth - 142), cellX + 14, cellY + 34);
      drawCodeBadge(ctx, winnerCode, cellX + cellWidth - 76, cellY + 9, 58, 24, entry.winner?.code);
    });
  }

  function drawImageFooter(ctx, snapshot, width, height, margin) {
    ctx.fillStyle = "rgba(217, 227, 222, 0.72)";
    ctx.font = "700 15px Segoe UI, Arial, sans-serif";
    ctx.fillText("Created with the FIFA 2026 World Cup Predictor", margin, height - 34);
    ctx.textAlign = "right";
    ctx.fillText(fitText(ctx, snapshot.url, width - margin * 2), width - margin, height - 34);
    ctx.textAlign = "left";
  }

  function drawCodeBadge(ctx, label, x, y, width, height, code) {
    drawRoundRect(ctx, x, y, width, height, 8, code ? teamColor(code) : "#65727c", "rgba(255, 255, 255, 0.42)");
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 12px Segoe UI, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fitText(ctx, label, width - 8), x + width / 2, y + height / 2 + 0.5);
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
  }

  function drawRoundRect(ctx, x, y, width, height, radius, fill, stroke) {
    const r = Math.min(radius, width / 2, height / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + width - r, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + r);
    ctx.lineTo(x + width, y + height - r);
    ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    ctx.lineTo(x + r, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  }

  function fitText(ctx, text, maxWidth) {
    const source = String(text || "");
    if (ctx.measureText(source).width <= maxWidth) return source;
    let trimmed = source;
    while (trimmed.length > 3 && ctx.measureText(`${trimmed}...`).width > maxWidth) {
      trimmed = trimmed.slice(0, -1);
    }
    return `${trimmed}...`;
  }

  function shortStageTitle(stage) {
    return stage
      .replace("Round of 32", "R32")
      .replace("Round of 16", "R16")
      .replace("Quarterfinals", "QF")
      .replace("Semifinals", "SF");
  }

  function formatSnapshotDate(value) {
    try {
      return new Date(value).toLocaleString([], {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return value;
    }
  }

  function localDateSlug(value) {
    const date = new Date(value);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function dataUrlToBlob(dataUrl) {
    const [meta, data] = dataUrl.split(",");
    const mime = meta.match(/data:(.*?);base64/)?.[1] || "image/png";
    const binary = atob(data);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return new Blob([bytes], { type: mime });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 800);
  }

  function openWhatsApp(text) {
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  }

  async function copySummary() {
    const snapshot = buildResultsSnapshot();
    saveResultsSnapshot(snapshot);
    const text = buildShareText(snapshot);

    try {
      await navigator.clipboard.writeText(text);
      showToast("Prediction copied.");
    } catch {
      showToast("Copy failed. Browser clipboard permission is blocked.");
    }
  }

  function showToast(message) {
    clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.classList.add("show");
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2400);
  }
})();
