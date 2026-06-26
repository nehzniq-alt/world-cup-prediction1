const teams = [
  {
    name: "Argentina",
    code: "ARG",
    profile: "控球和终结能力均衡",
    strength: 92,
    attack: 90,
    defense: 86,
    recentForm: 88,
    starPlayerEffect: 90,
    stageExperience: 95,
    counter: 78,
    setPieces: 82
  },
  {
    name: "France",
    code: "FRA",
    profile: "速度与纵深冲击突出",
    strength: 93,
    attack: 92,
    defense: 87,
    recentForm: 86,
    starPlayerEffect: 92,
    stageExperience: 91,
    counter: 90,
    setPieces: 83
  },
  {
    name: "Brazil",
    code: "BRA",
    profile: "个人能力和进攻变化丰富",
    strength: 91,
    attack: 93,
    defense: 83,
    recentForm: 84,
    starPlayerEffect: 89,
    stageExperience: 92,
    counter: 84,
    setPieces: 80
  },
  {
    name: "England",
    code: "ENG",
    profile: "阵容厚度和定位球质量稳定",
    strength: 89,
    attack: 87,
    defense: 86,
    recentForm: 85,
    starPlayerEffect: 86,
    stageExperience: 82,
    counter: 80,
    setPieces: 89
  },
  {
    name: "Spain",
    code: "ESP",
    profile: "传控节奏和中场压制力强",
    strength: 88,
    attack: 86,
    defense: 85,
    recentForm: 87,
    starPlayerEffect: 83,
    stageExperience: 88,
    counter: 74,
    setPieces: 77
  },
  {
    name: "Germany",
    code: "GER",
    profile: "推进直接，比赛经验充足",
    strength: 87,
    attack: 86,
    defense: 82,
    recentForm: 80,
    starPlayerEffect: 82,
    stageExperience: 93,
    counter: 79,
    setPieces: 86
  },
  {
    name: "Portugal",
    code: "POR",
    profile: "前场技术和个人解决能力亮眼",
    strength: 88,
    attack: 89,
    defense: 82,
    recentForm: 84,
    starPlayerEffect: 88,
    stageExperience: 84,
    counter: 82,
    setPieces: 81
  },
  {
    name: "Netherlands",
    code: "NED",
    profile: "边路推进和整体防守清晰",
    strength: 86,
    attack: 84,
    defense: 86,
    recentForm: 83,
    starPlayerEffect: 82,
    stageExperience: 85,
    counter: 81,
    setPieces: 84
  },
  {
    name: "Japan",
    code: "JPN",
    profile: "跑动、纪律和快速转换出色",
    strength: 82,
    attack: 80,
    defense: 81,
    recentForm: 86,
    starPlayerEffect: 78,
    stageExperience: 74,
    counter: 88,
    setPieces: 73
  },
  {
    name: "Morocco",
    code: "MAR",
    profile: "防守韧性和反击效率鲜明",
    strength: 81,
    attack: 78,
    defense: 86,
    recentForm: 84,
    starPlayerEffect: 77,
    stageExperience: 78,
    counter: 86,
    setPieces: 79
  },
  {
    name: "United States",
    code: "USA",
    profile: "体能、冲刺和高压逼抢积极",
    strength: 79,
    attack: 78,
    defense: 77,
    recentForm: 80,
    starPlayerEffect: 76,
    stageExperience: 72,
    counter: 83,
    setPieces: 76
  },
  {
    name: "Mexico",
    code: "MEX",
    profile: "比赛韧性和中前场压迫感不错",
    strength: 78,
    attack: 77,
    defense: 76,
    recentForm: 78,
    starPlayerEffect: 75,
    stageExperience: 80,
    counter: 79,
    setPieces: 78
  }
];

const stages = {
  group: { label: "小组赛", multiplier: 1, knockout: false },
  round32: { label: "32 强", multiplier: 0.96, knockout: true },
  round16: { label: "16 强", multiplier: 0.94, knockout: true },
  quarter: { label: "四分之一决赛", multiplier: 0.92, knockout: true },
  semi: { label: "半决赛", multiplier: 0.9, knockout: true },
  final: { label: "决赛", multiplier: 0.86, knockout: true }
};

const styleLabels = {
  professional: "专业",
  fun: "轻松",
  upset: "爆冷观察",
  pundit: "解说员风格"
};

const scoreOptions = {
  close: [[1, 1], [0, 0], [2, 2]],
  aSlight: [[2, 1], [1, 0], [2, 0]],
  aStrong: [[2, 0], [3, 1], [3, 0]],
  bSlight: [[1, 2], [0, 1], [0, 2]],
  bStrong: [[0, 2], [1, 3], [0, 3]],
  cautiousA: [[1, 0], [2, 1], [1, 1]],
  cautiousB: [[0, 1], [1, 2], [1, 1]],
  cautiousDraw: [[1, 1], [0, 0], [2, 1]]
};

const selectors = {
  teamA: document.querySelector("#team-a"),
  teamB: document.querySelector("#team-b"),
  stage: document.querySelector("#stage"),
  style: document.querySelector("#style"),
  button: document.querySelector("#predict-button"),
  message: document.querySelector("#form-message")
};

function teamScore(team) {
  return (
    team.strength * 0.35 +
    team.attack * 0.25 +
    team.defense * 0.15 +
    team.recentForm * 0.15 +
    team.starPlayerEffect * 0.05 +
    team.stageExperience * 0.05
  );
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function stablePick(options, seed) {
  const index = Math.abs(Math.round(seed)) % options.length;
  return options[index];
}

function getScorePair(scoreA, scoreB, stageInfo, style) {
  const diff = scoreA - scoreB;
  const closeness = Math.abs(diff);
  let bucket = "close";

  if (diff >= 7) bucket = "aStrong";
  else if (diff >= 2.4) bucket = "aSlight";
  else if (diff <= -7) bucket = "bStrong";
  else if (diff <= -2.4) bucket = "bSlight";

  if (stageInfo.knockout && bucket === "aStrong") bucket = "cautiousA";
  if (stageInfo.knockout && bucket === "bStrong") bucket = "cautiousB";
  if (stageInfo.knockout && bucket === "close") bucket = "cautiousDraw";
  if (stageInfo.label === "决赛") {
    if (diff > 1.6) bucket = "cautiousA";
    else if (diff < -1.6) bucket = "cautiousB";
    else bucket = "cautiousDraw";
  }

  const styleShift = style === "fun" ? 11 : style === "upset" ? 17 : style === "pundit" ? 23 : 5;
  const base = scoreA * 13 + scoreB * 7 + closeness * styleShift;
  let pair = stablePick(scoreOptions[bucket], base);

  if (bucket === "close" && scoreA + scoreB > 172 && pair[0] + pair[1] === 0) {
    pair = [1, 1];
  }

  if (style === "upset" && closeness > 3 && closeness < 9) {
    pair = diff > 0 ? [1, 1] : [1, 1];
  }

  return pair;
}

function getTendency(teamA, teamB, goalsA, goalsB) {
  if (goalsA > goalsB) return `${teamA.name} 小胜`;
  if (goalsB > goalsA) return `${teamB.name} 小胜`;
  return "平局倾向";
}

function getGoalTendency(goalsA, goalsB) {
  const total = goalsA + goalsB;
  if (total <= 1) return "低比分拉锯";
  if (goalsA > 0 && goalsB > 0) return "双方有进球";
  if (total >= 4) return "开放对攻";
  return "节奏谨慎";
}

function getConfidence(diff, stageInfo) {
  const value = Math.abs(diff);
  if (stageInfo.label === "决赛" || value < 2.2) return "低";
  if (value > 8) return "高";
  return "中";
}

function getUpsetLevel(stronger, weaker, diff, stageInfo) {
  const gap = Math.abs(diff);
  let level = gap < 3 ? 2 : 1;
  if (gap < 3) level += 1;
  if (stronger.recentForm < weaker.recentForm) level += 1;
  if (weaker.defense >= 84) level += 1;
  if (weaker.counter >= 84) level += 1;
  if (stageInfo.knockout) level += 1;
  if (weaker.setPieces >= stronger.setPieces) level += 1;
  if (gap < 3) return clamp(level, 1, stageInfo.knockout ? 4 : 3);
  return clamp(level, 1, 5);
}

function getUpsetText(level, stronger, weaker, stageInfo) {
  const levelText = ["很低", "偏低", "存在可能", "偏高", "很高"][level - 1];
  if (level >= 4) {
    return `${levelText}。${weaker.name} 的防守和转换速度足以制造麻烦，${stageInfo.label} 的容错空间也更小。`;
  }
  if (level === 3) {
    return `${levelText}。双方差距不大，定位球、红牌或临场节奏都可能让比赛转向。`;
  }
  return `${levelText}。${stronger.name} 的综合评分更稳，只要不早早丢球，比赛会更接近预期走势。`;
}

function getEdge(team) {
  const traits = [
    { key: "attack", text: "前场创造力和射门威胁" },
    { key: "defense", text: "防线稳定性和禁区保护" },
    { key: "recentForm", text: "近期状态和比赛节奏" },
    { key: "counter", text: "反击速度与纵深冲击" },
    { key: "setPieces", text: "定位球质量" },
    { key: "stageExperience", text: "大赛经验" }
  ];
  const best = traits.reduce((winner, trait) => (team[trait.key] > team[winner.key] ? trait : winner), traits[0]);
  return `${team.name} 的${best.text}是最值得关注的优势。`;
}

function getTrend(teamA, teamB, scoreA, scoreB, stageInfo, style) {
  const stronger = scoreA >= scoreB ? teamA : teamB;
  const weaker = scoreA >= scoreB ? teamB : teamA;
  const closeGame = Math.abs(scoreA - scoreB) < 3;

  if (style === "fun") {
    return closeGame
      ? `这场更像一场耐心测试：${stronger.name} 会多拿球，但 ${weaker.name} 只需要一次反击就能让气氛变热。`
      : `${stronger.name} 可能把比赛压进自己的节奏里，${weaker.name} 需要把每一次转换都踢得更锋利。`;
  }

  if (style === "upset") {
    return `${weaker.name} 的机会不在长时间控球，而在防守后的第一脚推进。${stageInfo.label} 的比赛越拖到后段，变量越容易变大。`;
  }

  if (style === "pundit") {
    return `前 20 分钟会很关键。${stronger.name} 若能先建立压迫，比赛会向它倾斜；否则 ${weaker.name} 的反击会持续提醒对手不能松。`;
  }

  return `${stronger.name} 预计会掌握更多主动权，但 ${weaker.name} 的防守弹性和转换速度会让比赛保持悬念。`;
}

function getVariable(stageInfo, style) {
  if (stageInfo.label === "决赛") return "决赛的最大变量是心理压力，谁先犯错，谁就可能被比赛放大惩罚。";
  if (stageInfo.knockout) return "淘汰赛的最大变量是第一粒进球，它会直接改变两队的冒险程度。";
  if (style === "upset") return "最大变量是弱势方能否把少数反击变成真正射门。";
  return "最大变量是中场二点球控制，谁能拿住第二落点，谁就能决定比赛温度。";
}

function getCommentary(teamA, teamB, goalsA, goalsB, style) {
  if (style === "pundit") {
    return `这不是一场只看纸面实力的比赛，${teamA.name} 和 ${teamB.name} 都要先回答节奏归谁的问题。`;
  }
  if (style === "fun") {
    return `这场球不会只是比分牌上的 ${goalsA}:${goalsB}，更像一段谁先眨眼谁紧张的心理短剧。`;
  }
  if (style === "upset") {
    return `强队能写剧本，但弱队只需要一个反击镜头，就可能把剧情改成悬疑片。`;
  }
  return `这场比赛的胜负手不只在进攻端，也在谁能更冷静地度过压力最高的十分钟。`;
}

function updateTeamOptions() {
  const options = teams.map((team) => `<option value="${team.code}">${team.name}</option>`).join("");
  selectors.teamA.innerHTML = options;
  selectors.teamB.innerHTML = options;
  selectors.teamA.value = "ARG";
  selectors.teamB.value = "FRA";
}

function byCode(code) {
  return teams.find((team) => team.code === code);
}

function setText(id, value) {
  document.querySelector(`#${id}`).textContent = value;
}

function renderPrediction() {
  selectors.message.textContent = "";

  if (selectors.teamA.value === selectors.teamB.value) {
    selectors.message.textContent = "请选择两支不同球队再生成预测。";
    return;
  }

  const teamA = byCode(selectors.teamA.value);
  const teamB = byCode(selectors.teamB.value);
  const stageInfo = stages[selectors.stage.value];
  const style = selectors.style.value;
  const baseA = teamScore(teamA);
  const baseB = teamScore(teamB);
  const adjustedA = baseA * stageInfo.multiplier + (teamA.stageExperience - 80) * (stageInfo.knockout ? 0.08 : 0.02);
  const adjustedB = baseB * stageInfo.multiplier + (teamB.stageExperience - 80) * (stageInfo.knockout ? 0.08 : 0.02);
  const [goalsA, goalsB] = getScorePair(adjustedA, adjustedB, stageInfo, style);
  const stronger = adjustedA >= adjustedB ? teamA : teamB;
  const weaker = adjustedA >= adjustedB ? teamB : teamA;
  const upsetLevel = getUpsetLevel(stronger, weaker, adjustedA - adjustedB, stageInfo);
  const scoreIndexA = Math.round(adjustedA);
  const scoreIndexB = Math.round(adjustedB);

  setText("match-stage-label", stageInfo.label);
  setText("match-style-label", styleLabels[style]);
  setText("team-a-code", teamA.code);
  setText("team-b-code", teamB.code);
  setText("team-a-name", teamA.name);
  setText("team-b-name", teamB.name);
  setText("team-a-profile", teamA.profile);
  setText("team-b-profile", teamB.profile);
  setText("score-a", goalsA);
  setText("score-b", goalsB);
  setText("result-tendency", getTendency(teamA, teamB, goalsA, goalsB));
  setText("goal-tendency", getGoalTendency(goalsA, goalsB));
  setText("confidence", getConfidence(adjustedA - adjustedB, stageInfo));
  setText("bar-label-a", teamA.name);
  setText("bar-label-b", teamB.name);
  setText("score-index-a", scoreIndexA);
  setText("score-index-b", scoreIndexB);
  setText("upset-stars", `${"★".repeat(upsetLevel)}${"☆".repeat(5 - upsetLevel)}`);
  setText("upset-explanation", getUpsetText(upsetLevel, stronger, weaker, stageInfo));
  setText("match-trend", getTrend(teamA, teamB, adjustedA, adjustedB, stageInfo, style));
  setText("team-a-edge", getEdge(teamA));
  setText("team-b-edge", getEdge(teamB));
  setText("biggest-variable", getVariable(stageInfo, style));
  setText("commentary", getCommentary(teamA, teamB, goalsA, goalsB, style));

  document.querySelector("#bar-a").style.width = `${clamp(scoreIndexA, 0, 100)}%`;
  document.querySelector("#bar-b").style.width = `${clamp(scoreIndexB, 0, 100)}%`;
}

updateTeamOptions();
selectors.button.addEventListener("click", renderPrediction);
selectors.stage.addEventListener("change", renderPrediction);
selectors.style.addEventListener("change", renderPrediction);
renderPrediction();
