const STORAGE_KEY = "mathmaster.chapter1.v1";

const strategyOptions = [
  "我先找出限制條件",
  "我把事情排成順序",
  "我列出所有可能組合",
  "我比較哪一個最合理或最省",
  "我用圖表或工具幫助思考",
  "我排除不合理答案"
];

const stages = [
  {
    id: "chores",
    title: "家事排程關",
    short: "排程",
    place: "小佑家的任務走廊",
    skill: "時間安排與同步任務",
    theme: "#4777b8",
    question:
      "週末早上，小佑決定幫家裡完成所有家事。他只有一個人，同一時間只能做一件需要親自動手的事情。有些家電按下開關後會自動運作，這段時間小佑可以離開做其他親自動手的事情。任務包含：啟動洗衣機 5 分鐘，洗衣機自動洗 30 分鐘，曬衣服 8 分鐘；啟動電水壺 2 分鐘，水壺自動煮 8 分鐘；掃地 10 分鐘，拖地 12 分鐘，而且要先掃地才能拖地；洗碗 10 分鐘。請問最少需要多少時間才能全部完成？",
    goal: "找出最短完成時間。",
    answer: "47",
    answerLabel: "47 分鐘",
    hints: [
      "先分清楚哪些事情需要小佑親自做，哪些是機器自動運作。",
      "機器運作時不要空等，可以安排掃地、洗碗或拖地。",
      "洗衣機最久，要盡早啟動；拖地必須排在掃地之後。"
    ],
    explanation:
      "可先啟動洗衣機 5 分鐘，再啟動電水壺 2 分鐘，接著掃地 10 分鐘、洗碗 10 分鐘、拖地 12 分鐘。洗衣機在第 35 分鐘完成，拖地到第 39 分鐘，最後曬衣服 8 分鐘，所以最少 47 分鐘。",
    clues: [
      { title: "小佑", text: "我只有一個人，同一時間只能做一件親自動手的事。", x: 68, y: 64 },
      { title: "洗衣機", text: "啟動 5 分鐘後會自動洗 30 分鐘，洗完才能曬衣服 8 分鐘。", x: 22, y: 48 },
      { title: "電水壺", text: "啟動 2 分鐘後會自動煮 8 分鐘，不需要一直守著。", x: 68, y: 34 },
      { title: "地板任務", text: "掃地 10 分鐘，拖地 12 分鐘，而且一定要先掃再拖。", x: 30, y: 76 },
      { title: "水槽", text: "洗碗需要親自動手 10 分鐘，可以安排在機器運作時做。", x: 78, y: 78 }
    ],
    tool: "schedule",
    choices: ["45 分鐘", "47 分鐘", "55 分鐘", "67 分鐘"]
  },
  {
    id: "payment",
    title: "付款找錢關",
    short: "找錢",
    place: "速食店櫃台",
    skill: "合理付款與數量判斷",
    theme: "#d49a2a",
    question:
      "小佑帶著 800 元去買最新推出的鋼彈套餐。錢包裡有一張 500 元和三張 100 元。鋼彈套餐一份 200 元，共有兩種不同造型，小佑想買兩份套餐，剛好蒐集到兩隻不同造型。請問小佑把錢交給老闆後，老闆會找給小佑多少錢？",
    goal: "判斷合理付款方式與找錢金額。",
    answer: "100",
    answerLabel: "100 元",
    hints: [
      "先算兩份套餐一共多少錢。",
      "小佑有三張 100 元，但餐費超過 300 元。",
      "真實付款時通常會用足夠又合理的鈔票，不會把錢包全部倒出來。"
    ],
    explanation:
      "兩份套餐是 200 + 200 = 400 元。三張 100 元只有 300 元，不夠付款，所以合理做法是拿 500 元給老闆，找回 500 - 400 = 100 元。",
    clues: [
      { title: "錢包", text: "裡面有一張 500 元和三張 100 元，總共 800 元。", x: 22, y: 70 },
      { title: "價目表", text: "鋼彈套餐一份 200 元。", x: 70, y: 36 },
      { title: "展示櫃", text: "有兩種不同造型，小佑想買兩份。", x: 24, y: 38 },
      { title: "店員", text: "付錢時要選合理又足夠的鈔票。", x: 72, y: 70 }
    ],
    tool: "money",
    choices: ["0 元", "100 元", "300 元", "400 元"]
  },
  {
    id: "bus",
    title: "租車最佳化關",
    short: "租車",
    place: "戶外教學調度站",
    skill: "列舉組合與最低成本",
    theme: "#2f7d67",
    question:
      "學校準備舉辦戶外教學，目前總參加人數剛好是 155 人。遊覽車公司提供兩種車型：大客車每輛可坐 40 人，租金一天 9,000 元；中型巴士每輛可坐 25 人，租金一天 5,000 元。請問學校應該怎麼租車才能最划算？",
    goal: "在座位足夠的前提下找出最低成本。",
    answer: "2-3",
    answerLabel: "2 輛大客車、3 輛中型巴士",
    hints: [
      "先確定座位數必須至少 155 人。",
      "不要只看車輛數量，要同時比較總價。",
      "把可能組合列出來，找到剛好或最接近且最便宜的方案。"
    ],
    explanation:
      "2 輛大客車和 3 輛中型巴士共有 80 + 75 = 155 個座位，剛好坐滿，費用是 18,000 + 15,000 = 33,000 元，是可行組合中最便宜的方案。",
    clues: [
      { title: "人數表", text: "總參加人數是 155 人，座位不能少於 155。", x: 20, y: 36 },
      { title: "大客車", text: "每輛 40 人，租金 9,000 元。", x: 68, y: 38 },
      { title: "中型巴士", text: "每輛 25 人，租金 5,000 元。", x: 22, y: 72 },
      { title: "會計老師", text: "最划算要比較所有可行組合，不是空位最少就一定便宜。", x: 74, y: 72 }
    ],
    tool: "bus",
    choices: ["4 大 0 中，36,000 元", "3 大 2 中，37,000 元", "2 大 3 中，33,000 元", "0 大 7 中，35,000 元"]
  },
  {
    id: "hourglass",
    title: "沙漏計時關",
    short: "沙漏",
    place: "科學密室發電間",
    skill: "操作順序與逆向推理",
    theme: "#6f5aa8",
    question:
      "小佑參加學校的科學密室逃脫。最後一關必須啟動發電機，充能時間剛好要 25 分鐘，多一分鐘或少一分鐘都會失敗。密室裡沒有手錶、時鐘或手機，桌上只有一個 10 分鐘沙漏和一個 7 分鐘沙漏。沙漏速度固定，不能畫刻度，也不能橫放，只能直立漏沙或上下翻轉。請問如何量出 25 分鐘？",
    goal: "排出可量出 25 分鐘的沙漏操作流程。",
    answer: "sequence",
    answerLabel: "依序操作沙漏，量出 25 分鐘",
    hints: [
      "沙漏空掉的瞬間就是可以判斷時間的事件。",
      "不一定一開始兩個沙漏都要啟動。",
      "當沙漏還沒漏完時翻轉，可以留下不同長度的剩餘時間。"
    ],
    explanation:
      "一種做法是：先啟動 7 分鐘沙漏並啟動發電機；7 分鐘到時，同時翻轉 7 分鐘和 10 分鐘沙漏；14 分鐘時 7 分鐘沙漏空，翻轉 7 分鐘沙漏；17 分鐘時 10 分鐘沙漏空，翻轉 10 分鐘沙漏；21 分鐘時 7 分鐘沙漏空，翻轉 10 分鐘沙漏，此時 10 分鐘沙漏會剩 4 分鐘；它再次空掉就是第 25 分鐘。",
    clues: [
      { title: "發電機", text: "充能必須剛好 25 分鐘，開始和停止都要抓準。", x: 26, y: 42 },
      { title: "7 分鐘沙漏", text: "7 分鐘沙漏空掉時，可以製造下一個判斷點。", x: 70, y: 36 },
      { title: "10 分鐘沙漏", text: "10 分鐘沙漏可在半路翻轉，剩餘時間會變成新的計時工具。", x: 22, y: 76 },
      { title: "規則牆", text: "只能直立或翻轉，不能畫刻度、不能橫放。", x: 72, y: 74 }
    ],
    tool: "hourglass",
    choices: ["20 分鐘", "24 分鐘", "25 分鐘", "27 分鐘"]
  }
];

const dom = {
  startScreen: document.querySelector("#startScreen"),
  gameScreen: document.querySelector("#gameScreen"),
  nameForm: document.querySelector("#nameForm"),
  playerName: document.querySelector("#playerName"),
  screenTitle: document.querySelector("#screenTitle"),
  playerBadge: document.querySelector("#playerBadge"),
  resetButton: document.querySelector("#resetButton"),
  hallButton: document.querySelector("#hallButton"),
  hallView: document.querySelector("#hallView"),
  stageView: document.querySelector("#stageView"),
  certificateView: document.querySelector("#certificateView"),
  stageDoors: document.querySelector("#stageDoors"),
  hallProgress: document.querySelector("#hallProgress"),
  badgeList: document.querySelector("#badgeList"),
  certificateButton: document.querySelector("#certificateButton"),
  sceneMap: document.querySelector("#sceneMap"),
  feedback: document.querySelector("#feedback"),
  stageTitle: document.querySelector("#stageTitle"),
  stageQuestion: document.querySelector("#stageQuestion"),
  clueCount: document.querySelector("#clueCount"),
  clueList: document.querySelector("#clueList"),
  toolArea: document.querySelector("#toolArea"),
  answerArea: document.querySelector("#answerArea"),
  strategyArea: document.querySelector("#strategyArea"),
  hintButton: document.querySelector("#hintButton"),
  certName: document.querySelector("#certName"),
  certStages: document.querySelector("#certStages"),
  certStrategy: document.querySelector("#certStrategy"),
  certBackButton: document.querySelector("#certBackButton")
};

const freshState = () => ({
  playerName: "",
  unlocked: ["chores"],
  completed: [],
  clues: {},
  hints: {},
  strategies: {},
  chapterComplete: false
});

let state = loadState();
let currentStage = null;
let selectedAnswer = "";
let selectedStrategies = [];
let toolState = {};

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return stored ? { ...freshState(), ...stored } : freshState();
  } catch {
    return freshState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function stageById(id) {
  return stages.find((stage) => stage.id === id);
}

function isUnlocked(id) {
  return state.unlocked.includes(id);
}

function isCompleted(id) {
  return state.completed.includes(id);
}

function boot() {
  if (state.playerName) {
    showGame();
    showHall();
  }
}

function showGame() {
  dom.startScreen.classList.add("hidden");
  dom.gameScreen.classList.remove("hidden");
  dom.playerBadge.textContent = `${state.playerName} 的進度`;
}

function showHall() {
  currentStage = null;
  dom.screenTitle.textContent = "數學思維大廳";
  dom.hallButton.classList.add("hidden");
  dom.hallView.classList.remove("hidden");
  dom.stageView.classList.add("hidden");
  dom.certificateView.classList.add("hidden");
  renderHall();
}

function renderHall() {
  dom.stageDoors.innerHTML = "";
  const positions = [
    { left: "8%", top: "12%" },
    { left: "66%", top: "12%" },
    { left: "8%", top: "68%" },
    { left: "66%", top: "68%" }
  ];

  stages.forEach((stage, index) => {
    const button = document.createElement("button");
    const locked = !isUnlocked(stage.id);
    button.type = "button";
    button.className = `stage-door ${locked ? "locked" : ""} ${isCompleted(stage.id) ? "done" : ""}`;
    button.style.left = positions[index].left;
    button.style.top = positions[index].top;
    button.disabled = locked;
    button.innerHTML = `
      <strong>${index + 1}. ${stage.title}</strong>
      <span>${locked ? "尚未解鎖" : isCompleted(stage.id) ? "已破關" : stage.skill}</span>
    `;
    button.addEventListener("click", () => openStage(stage.id));
    dom.stageDoors.appendChild(button);
  });

  const done = state.completed.length;
  dom.hallProgress.textContent = `已完成 ${done} / ${stages.length} 關。${done === stages.length ? "第一章已完成，可以查看證書。" : "請依序完成關卡，下一扇門會自動打開。"}`;
  dom.badgeList.innerHTML = stages.map((stage) => `
    <div class="badge ${isCompleted(stage.id) ? "done" : ""}">
      <span>${stage.title}</span>
      <strong>${isCompleted(stage.id) ? "完成" : isUnlocked(stage.id) ? "可挑戰" : "鎖定"}</strong>
    </div>
  `).join("");

  state.chapterComplete = done === stages.length;
  dom.certificateButton.classList.toggle("hidden", !state.chapterComplete);
  saveState();
}

function openStage(id) {
  const stage = stageById(id);
  if (!stage || !isUnlocked(id)) return;
  currentStage = stage;
  selectedAnswer = "";
  selectedStrategies = state.strategies[id] ? [...state.strategies[id]] : [];
  toolState = {};
  dom.screenTitle.textContent = stage.title;
  dom.hallButton.classList.remove("hidden");
  dom.hallView.classList.add("hidden");
  dom.certificateView.classList.add("hidden");
  dom.stageView.classList.remove("hidden");
  dom.stageTitle.textContent = `${stage.place}：${stage.skill}`;
  dom.stageQuestion.textContent = stage.question;
  dom.feedback.textContent = `任務：${stage.goal}`;
  renderScene();
  renderClues();
  renderTool();
  renderAnswer();
  renderStrategy();
}

function renderScene() {
  const stage = currentStage;
  dom.sceneMap.innerHTML = `
    <div class="map-title-card">
      <p class="eyebrow">${stage.place}</p>
      <h2>${stage.title}</h2>
      <p>${stage.goal} 點選地圖上的角色與物件，先把線索收集完整。</p>
    </div>
  `;

  stage.clues.forEach((clue, index) => {
    const collected = getClues(stage.id).includes(index);
    const button = document.createElement("button");
    button.type = "button";
    button.className = `scene-object ${collected ? "collected" : ""}`;
    button.style.left = `${clue.x}%`;
    button.style.top = `${clue.y}%`;
    button.style.borderColor = collected ? "#94c9ad" : stage.theme;
    button.innerHTML = `<strong>${clue.title}</strong><span>${collected ? "已收集" : "點選收集線索"}</span>`;
    button.addEventListener("click", () => collectClue(index));
    dom.sceneMap.appendChild(button);
  });
}

function getClues(stageId) {
  return state.clues[stageId] || [];
}

function collectClue(index) {
  const stageId = currentStage.id;
  const clues = new Set(getClues(stageId));
  clues.add(index);
  state.clues[stageId] = [...clues].sort((a, b) => a - b);
  saveState();
  dom.feedback.textContent = currentStage.clues[index].text;
  renderScene();
  renderClues();
  renderAnswer();
}

function renderClues() {
  const collected = getClues(currentStage.id);
  dom.clueCount.textContent = `${collected.length} / ${currentStage.clues.length}`;
  if (!collected.length) {
    dom.clueList.innerHTML = `<li class="empty-note">尚未收集線索。先點選地圖上的角色或物件。</li>`;
    return;
  }
  dom.clueList.innerHTML = collected.map((index) => {
    const clue = currentStage.clues[index];
    return `<li><strong>${clue.title}</strong>：${clue.text}</li>`;
  }).join("");
}

function renderTool() {
  const type = currentStage.tool;
  if (type === "schedule") renderScheduleTool();
  if (type === "money") renderMoneyTool();
  if (type === "bus") renderBusTool();
  if (type === "hourglass") renderHourglassTool();
}

function renderScheduleTool() {
  toolState.order = toolState.order || [];
  const tasks = [
    ["啟動洗衣機", 5, "親自動手"],
    ["啟動電水壺", 2, "親自動手"],
    ["掃地", 10, "親自動手"],
    ["洗碗", 10, "親自動手"],
    ["拖地", 12, "掃地後"],
    ["曬衣服", 8, "洗衣機完成後"]
  ];
  dom.toolArea.innerHTML = `
    <div class="tool-grid">
      ${tasks.map(([name, time, tag]) => `
        <div class="task-card ${toolState.order.includes(name) ? "selected" : ""}">
          <span><strong>${name}</strong><br>${time} 分鐘，${tag}</span>
          <button type="button" data-task="${name}">${toolState.order.includes(name) ? "已排入" : "排入"}</button>
        </div>
      `).join("")}
    </div>
    <div class="timeline">
      <strong>我的安排</strong>
      ${toolState.order.length ? toolState.order.map((name, index) => `<div class="timeline-item">${index + 1}. ${name}</div>`).join("") : "<span>尚未安排任務</span>"}
    </div>
    <div class="computed">提醒：洗衣機自動洗 30 分鐘，電水壺自動煮 8 分鐘，這些時間可以同時做其他親自動手的事。</div>
  `;
  dom.toolArea.querySelectorAll("[data-task]").forEach((button) => {
    button.addEventListener("click", () => {
      const task = button.dataset.task;
      if (!toolState.order.includes(task)) toolState.order.push(task);
      renderScheduleTool();
    });
  });
}

function renderMoneyTool() {
  toolState.money = toolState.money || [];
  const bills = [
    { id: "500", label: "500 元", value: 500 },
    { id: "100a", label: "100 元", value: 100 },
    { id: "100b", label: "100 元", value: 100 },
    { id: "100c", label: "100 元", value: 100 }
  ];
  const paid = bills.filter((bill) => toolState.money.includes(bill.id)).reduce((sum, bill) => sum + bill.value, 0);
  const cost = 400;
  dom.toolArea.innerHTML = `
    <div class="tool-grid">
      ${bills.map((bill) => `
        <div class="money-card ${toolState.money.includes(bill.id) ? "selected" : ""}">
          <strong>${bill.label}</strong>
          <button type="button" data-bill="${bill.id}">${toolState.money.includes(bill.id) ? "拿回" : "付出"}</button>
        </div>
      `).join("")}
    </div>
    <div class="computed">
      兩份套餐共 ${cost} 元。<br>
      目前付出 ${paid} 元。${paid >= cost ? `可找回 ${paid - cost} 元。` : `還差 ${cost - paid} 元。`}
    </div>
  `;
  dom.toolArea.querySelectorAll("[data-bill]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.bill;
      toolState.money = toolState.money.includes(id)
        ? toolState.money.filter((billId) => billId !== id)
        : [...toolState.money, id];
      renderMoneyTool();
    });
  });
}

function renderBusTool() {
  toolState.large = toolState.large ?? 2;
  toolState.medium = toolState.medium ?? 3;
  const seats = toolState.large * 40 + toolState.medium * 25;
  const cost = toolState.large * 9000 + toolState.medium * 5000;
  dom.toolArea.innerHTML = `
    <div class="bus-row">
      <span><strong>大客車</strong><br>40 人，9,000 元</span>
      <div>
        <button type="button" data-bus="large" data-step="-1">-</button>
        <strong>${toolState.large}</strong>
        <button type="button" data-bus="large" data-step="1">+</button>
      </div>
    </div>
    <div class="bus-row">
      <span><strong>中型巴士</strong><br>25 人，5,000 元</span>
      <div>
        <button type="button" data-bus="medium" data-step="-1">-</button>
        <strong>${toolState.medium}</strong>
        <button type="button" data-bus="medium" data-step="1">+</button>
      </div>
    </div>
    <div class="computed">
      座位數：${seats} 人，${seats >= 155 ? "人數足夠" : `還差 ${155 - seats} 個座位`}。<br>
      總金額：${cost.toLocaleString("zh-TW")} 元。<br>
      目標：座位至少 155 人，總金額越低越好。
    </div>
  `;
  dom.toolArea.querySelectorAll("[data-bus]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.bus;
      const step = Number(button.dataset.step);
      toolState[key] = Math.max(0, Math.min(7, toolState[key] + step));
      renderBusTool();
    });
  });
}

function renderHourglassTool() {
  const steps = [
    "0 分鐘：啟動 7 分鐘沙漏，同時啟動發電機",
    "7 分鐘：翻轉 7 分鐘沙漏，並啟動 10 分鐘沙漏",
    "14 分鐘：7 分鐘沙漏空，立刻翻轉 7 分鐘沙漏",
    "17 分鐘：10 分鐘沙漏空，立刻翻轉 10 分鐘沙漏",
    "21 分鐘：7 分鐘沙漏空，立刻翻轉 10 分鐘沙漏",
    "25 分鐘：10 分鐘沙漏空，停止發電機"
  ];
  toolState.hourStep = toolState.hourStep || 0;
  dom.toolArea.innerHTML = `
    <div class="tool-grid">
      ${steps.map((step, index) => `
        <div class="hourglass-row ${index < toolState.hourStep ? "selected" : ""}">
          <span>${step}</span>
          <button type="button" data-hour="${index}" ${index !== toolState.hourStep ? "disabled" : ""}>執行</button>
        </div>
      `).join("")}
    </div>
    <div class="computed">已完成 ${toolState.hourStep} / ${steps.length} 個操作。照順序操作，就能得到剛好 25 分鐘。</div>
  `;
  dom.toolArea.querySelectorAll("[data-hour]").forEach((button) => {
    button.addEventListener("click", () => {
      toolState.hourStep = Math.min(steps.length, toolState.hourStep + 1);
      renderHourglassTool();
    });
  });
}

function renderAnswer() {
  const hasAllClues = getClues(currentStage.id).length === currentStage.clues.length;
  const completed = isCompleted(currentStage.id);
  dom.answerArea.innerHTML = `
    <h3>提交答案</h3>
    ${hasAllClues ? "" : `<p class="empty-note">請先收集所有線索，再提交答案。</p>`}
    <div class="answer-options">
      ${currentStage.choices.map((choice, index) => `
        <button type="button" class="answer-choice ${selectedAnswer === String(index) ? "selected" : ""}" data-answer="${index}" ${!hasAllClues || completed ? "disabled" : ""}>${choice}</button>
      `).join("")}
    </div>
    <button id="submitAnswer" type="button" class="primary" ${!hasAllClues || selectedAnswer === "" || completed ? "disabled" : ""}>送出答案</button>
    ${completed ? `<p class="computed">本關已破關。請完成策略回顧，或回到大廳前往下一關。</p>` : ""}
  `;
  dom.answerArea.querySelectorAll("[data-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      selectedAnswer = button.dataset.answer;
      renderAnswer();
    });
  });
  const submit = dom.answerArea.querySelector("#submitAnswer");
  if (submit) submit.addEventListener("click", submitAnswer);
}

function submitAnswer() {
  const answerText = currentStage.choices[Number(selectedAnswer)];
  const correct =
    answerText.includes(currentStage.answerLabel) ||
    (currentStage.id === "bus" && answerText.includes("2 大 3 中")) ||
    (currentStage.id === "hourglass" && answerText.includes("25 分鐘"));

  if (!correct) {
    state.hints[currentStage.id] = Math.min((state.hints[currentStage.id] || 0) + 1, currentStage.hints.length);
    saveState();
    const hint = currentStage.hints[state.hints[currentStage.id] - 1] || currentStage.hints.at(-1);
    dom.feedback.textContent = `再檢查一次：${hint}`;
    return;
  }

  completeStage();
}

function completeStage() {
  if (!isCompleted(currentStage.id)) {
    state.completed.push(currentStage.id);
    const next = stages[state.completed.length];
    if (next && !isUnlocked(next.id)) state.unlocked.push(next.id);
  }
  saveState();
  dom.feedback.textContent = `破關成功。${currentStage.explanation}`;
  renderAnswer();
  renderStrategy();
}

function renderStrategy() {
  const completed = isCompleted(currentStage.id);
  dom.strategyArea.classList.toggle("hidden", !completed);
  if (!completed) {
    dom.strategyArea.innerHTML = "";
    return;
  }
  dom.strategyArea.innerHTML = `
    <h3>我今天用到的策略</h3>
    <p class="empty-note">請選 1 到 3 個，不需要打字。</p>
    <div class="strategy-list">
      ${strategyOptions.map((item) => `
        <button type="button" class="strategy-option ${selectedStrategies.includes(item) ? "selected" : ""}" data-strategy="${item}">${item}</button>
      `).join("")}
    </div>
    <button id="saveStrategy" type="button" class="primary" ${selectedStrategies.length === 0 ? "disabled" : ""}>儲存並回大廳</button>
  `;
  dom.strategyArea.querySelectorAll("[data-strategy]").forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.strategy;
      if (selectedStrategies.includes(value)) {
        selectedStrategies = selectedStrategies.filter((item) => item !== value);
      } else if (selectedStrategies.length < 3) {
        selectedStrategies.push(value);
      } else {
        dom.feedback.textContent = "最多選 3 個策略。";
      }
      renderStrategy();
    });
  });
  const save = dom.strategyArea.querySelector("#saveStrategy");
  if (save) {
    save.addEventListener("click", () => {
      state.strategies[currentStage.id] = selectedStrategies;
      saveState();
      showHall();
    });
  }
}

function showHint() {
  if (!currentStage) return;
  const count = Math.min((state.hints[currentStage.id] || 0), currentStage.hints.length - 1);
  dom.feedback.textContent = `提示：${currentStage.hints[count]}`;
  state.hints[currentStage.id] = Math.min(count + 1, currentStage.hints.length);
  saveState();
}

function showCertificate() {
  if (!state.chapterComplete) return;
  dom.screenTitle.textContent = "第一章過關證書";
  dom.hallView.classList.add("hidden");
  dom.stageView.classList.add("hidden");
  dom.certificateView.classList.remove("hidden");
  dom.hallButton.classList.remove("hidden");
  dom.certName.textContent = state.playerName;
  dom.certStages.innerHTML = stages.map((stage) => `<span>${stage.title}</span>`).join("");
  dom.certStrategy.textContent = getTopStrategies().join("、") || "完成挑戰、持續思考";
}

function getTopStrategies() {
  const counts = new Map();
  Object.values(state.strategies).flat().forEach((item) => {
    counts.set(item, (counts.get(item) || 0) + 1);
  });
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([item]) => item);
}

function resetAll() {
  const first = confirm("確定要清除所有進度、姓名與證書資料嗎？");
  if (!first) return;
  const second = confirm("再次確認：清除後無法復原，是否重新開始？");
  if (!second) return;
  localStorage.removeItem(STORAGE_KEY);
  state = freshState();
  currentStage = null;
  selectedAnswer = "";
  selectedStrategies = [];
  toolState = {};
  dom.playerName.value = "";
  dom.gameScreen.classList.add("hidden");
  dom.startScreen.classList.remove("hidden");
}

dom.nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = dom.playerName.value.trim() || "冒險者";
  state.playerName = name;
  saveState();
  showGame();
  showHall();
});

dom.resetButton.addEventListener("click", resetAll);
dom.hallButton.addEventListener("click", showHall);
dom.certificateButton.addEventListener("click", showCertificate);
dom.certBackButton.addEventListener("click", showHall);
dom.hintButton.addEventListener("click", showHint);

boot();
