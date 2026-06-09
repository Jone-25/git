const muscles = {
  chest: {
    name: "胸大肌",
    region: "上肢 / 推",
    summary: "负责肩水平内收、肩屈和推举动作，是卧推、俯卧撑和夹胸训练的核心发力肌群。",
    sets: "3-5",
    reps: "8-12",
    rest: "60-90s",
    view: "front",
    category: "hot",
    pins: [
      ["male", "50%", "30%", "120px", "74px", "0deg"],
      ["female", "50%", "31%", "104px", "66px", "0deg"]
    ],
    exercises: [
      exercise("杠铃卧推", "bench-press.gif", "复合推举，优先建立胸部力量。", "杠铃卧推 标准动作 教程"),
      exercise("俯卧撑", "push-up.gif", "自重训练，适合热身和容量训练。", "俯卧撑 胸肌 动作 教程"),
      exercise("哑铃飞鸟", "fly.gif", "拉伸和夹胸感更明显，重量不宜过大。", "哑铃飞鸟 胸肌 教程")
    ]
  },
  delts: {
    name: "三角肌",
    region: "上肢 / 肩",
    summary: "覆盖肩部前束、中束、后束，影响推举、外展、水平外展以及上肢稳定。",
    sets: "3-4",
    reps: "10-15",
    rest: "45-75s",
    view: "front",
    category: "hot",
    pins: [
      ["male", "29%", "28%", "48px", "86px", "16deg"],
      ["male", "71%", "28%", "48px", "86px", "-16deg"],
      ["female", "31%", "29%", "42px", "76px", "15deg"],
      ["female", "69%", "29%", "42px", "76px", "-15deg"]
    ],
    exercises: [
      exercise("哑铃推举", "shoulder-press.gif", "训练前束和中束，注意肋骨不要外翻。", "哑铃肩推 标准动作 教程"),
      exercise("侧平举", "lateral-raise.gif", "中束孤立动作，保持肩胛稳定。", "哑铃侧平举 教程"),
      exercise("面拉", "face-pull.gif", "补足后束和肩袖稳定。", "绳索面拉 教程")
    ]
  },
  biceps: {
    name: "肱二头肌",
    region: "上肢 / 拉",
    summary: "主要参与肘屈和前臂旋后，常见于弯举、引体向上和划船辅助发力。",
    sets: "3-4",
    reps: "10-14",
    rest: "45-75s",
    view: "front",
    category: "hot",
    pins: [
      ["male", "23%", "43%", "36px", "104px", "10deg"],
      ["male", "77%", "43%", "36px", "104px", "-10deg"],
      ["female", "25%", "43%", "32px", "96px", "10deg"],
      ["female", "75%", "43%", "32px", "96px", "-10deg"]
    ],
    exercises: [
      exercise("哑铃弯举", "curl.gif", "控制离心，避免身体摆动借力。", "哑铃弯举 标准动作 教程"),
      exercise("锤式弯举", "hammer-curl.gif", "兼顾肱肌和前臂。", "锤式弯举 教程"),
      exercise("反手引体", "chin-up.gif", "复合拉力动作，对背和二头都有刺激。", "反手引体向上 教程")
    ]
  },
  abs: {
    name: "腹直肌 / 腹斜肌",
    region: "核心 / 抗伸展",
    summary: "负责躯干屈曲、抗伸展和旋转控制，训练时优先保证骨盆稳定与呼吸节奏。",
    sets: "3-5",
    reps: "10-20",
    rest: "30-60s",
    view: "front",
    category: "cool",
    pins: [
      ["male", "50%", "48%", "78px", "126px", "0deg"],
      ["female", "50%", "49%", "68px", "116px", "0deg"]
    ],
    exercises: [
      exercise("卷腹", "crunch.gif", "短幅度卷起胸椎，避免拉脖子。", "卷腹 标准动作 教程"),
      exercise("平板支撑", "plank.gif", "抗伸展核心训练，保持身体一条线。", "平板支撑 教程"),
      exercise("悬垂举腿", "leg-raise.gif", "难度较高，适合核心进阶。", "悬垂举腿 教程")
    ]
  },
  quads: {
    name: "股四头肌",
    region: "下肢 / 膝伸",
    summary: "负责伸膝和深蹲起身阶段发力，是深蹲、腿举、弓步蹲的重要目标肌群。",
    sets: "3-5",
    reps: "8-15",
    rest: "75-120s",
    view: "front",
    category: "warm",
    pins: [
      ["male", "41%", "72%", "54px", "166px", "-5deg"],
      ["male", "59%", "72%", "54px", "166px", "5deg"],
      ["female", "42%", "73%", "48px", "158px", "-4deg"],
      ["female", "58%", "73%", "48px", "158px", "4deg"]
    ],
    exercises: [
      exercise("深蹲", "squat.gif", "复合下肢动作，注意膝盖和脚尖方向一致。", "深蹲 标准动作 教程"),
      exercise("腿举", "leg-press.gif", "稳定高容量动作，适合增加训练量。", "腿举 股四头肌 教程"),
      exercise("保加利亚分腿蹲", "split-squat.gif", "单侧腿部训练，兼顾平衡和臀腿。", "保加利亚分腿蹲 教程")
    ]
  },
  lats: {
    name: "背阔肌",
    region: "上肢 / 拉",
    summary: "负责肩内收、伸展和下压，决定背部宽度，常见于引体、下拉、划船动作。",
    sets: "3-5",
    reps: "8-12",
    rest: "75-120s",
    view: "back",
    category: "hot",
    pins: [
      ["male", "37%", "34%", "72px", "158px", "-16deg"],
      ["male", "63%", "34%", "72px", "158px", "16deg"],
      ["female", "39%", "35%", "62px", "146px", "-14deg"],
      ["female", "61%", "35%", "62px", "146px", "14deg"]
    ],
    exercises: [
      exercise("引体向上", "pull-up.gif", "优先做全程控制，可用弹力带辅助。", "引体向上 背阔肌 教程"),
      exercise("高位下拉", "lat-pulldown.gif", "适合建立背阔肌感受，避免耸肩。", "高位下拉 教程"),
      exercise("单臂哑铃划船", "row.gif", "强化单侧背部控制和肩胛后收。", "单臂哑铃划船 教程")
    ]
  },
  triceps: {
    name: "肱三头肌",
    region: "上肢 / 推",
    summary: "负责伸肘，参与卧推和肩推锁定阶段，长头还参与肩伸。",
    sets: "3-4",
    reps: "10-15",
    rest: "45-75s",
    view: "back",
    category: "hot",
    pins: [
      ["male", "23%", "43%", "36px", "110px", "9deg"],
      ["male", "77%", "43%", "36px", "110px", "-9deg"],
      ["female", "25%", "43%", "32px", "98px", "9deg"],
      ["female", "75%", "43%", "32px", "98px", "-9deg"]
    ],
    exercises: [
      exercise("绳索下压", "triceps-pushdown.gif", "保持肘部固定，顶峰收缩。", "绳索下压 肱三头肌 教程"),
      exercise("窄距卧推", "close-grip-press.gif", "复合推举动作，肱三头刺激明显。", "窄距卧推 教程"),
      exercise("臂屈伸", "dip.gif", "自重训练，肩部不适时降低幅度。", "双杠臂屈伸 教程")
    ]
  },
  glutes: {
    name: "臀大肌",
    region: "下肢 / 髋伸",
    summary: "负责髋伸和骨盆稳定，是硬拉、臀推、深蹲和跑跳动作的关键发力肌。",
    sets: "3-5",
    reps: "8-15",
    rest: "75-120s",
    view: "back",
    category: "warm",
    pins: [
      ["male", "50%", "58%", "112px", "88px", "0deg"],
      ["female", "50%", "58%", "122px", "94px", "0deg"]
    ],
    exercises: [
      exercise("臀推", "hip-thrust.gif", "顶峰夹臀，不要用腰椎代偿。", "臀推 标准动作 教程"),
      exercise("罗马尼亚硬拉", "rdl.gif", "髋铰链动作，兼顾臀和腘绳肌。", "罗马尼亚硬拉 教程"),
      exercise("壶铃摆动", "kettlebell-swing.gif", "爆发髋伸，注意不是手臂前平举。", "壶铃摆动 教程")
    ]
  },
  hamstrings: {
    name: "腘绳肌",
    region: "下肢 / 髋伸膝屈",
    summary: "位于大腿后侧，负责屈膝和髋伸，跑跳、硬拉和腿弯举中非常关键。",
    sets: "3-4",
    reps: "8-12",
    rest: "75-120s",
    view: "back",
    category: "warm",
    pins: [
      ["male", "41%", "74%", "48px", "160px", "5deg"],
      ["male", "59%", "74%", "48px", "160px", "-5deg"],
      ["female", "42%", "74%", "44px", "152px", "5deg"],
      ["female", "58%", "74%", "44px", "152px", "-5deg"]
    ],
    exercises: [
      exercise("腿弯举", "leg-curl.gif", "孤立腘绳肌，离心阶段慢放。", "腿弯举 腘绳肌 教程"),
      exercise("罗马尼亚硬拉", "rdl.gif", "保持背部中立，感受大腿后侧拉伸。", "罗马尼亚硬拉 教程"),
      exercise("北欧腿弯举", "nordic-curl.gif", "高难度离心训练，逐步进阶。", "北欧腿弯举 教程")
    ]
  }
};

const foods = [
  food("鸡胸肉", 165, 31, 0, 3.6, "protein", "增肌、减脂期主蛋白"),
  food("鸡蛋", 143, 12.6, 1.1, 9.5, "protein", "早餐、训练后加餐"),
  food("三文鱼", 208, 20, 0, 13, "protein fat", "优质脂肪与蛋白"),
  food("牛肉瘦肉", 187, 26, 0, 8, "protein", "力量训练恢复"),
  food("燕麦", 389, 16.9, 66, 6.9, "carb", "训练前主食"),
  food("米饭", 130, 2.7, 28, 0.3, "carb", "日常碳水补充"),
  food("红薯", 86, 1.6, 20, 0.1, "carb", "饱腹感、控脂"),
  food("牛油果", 160, 2, 8.5, 14.7, "fat", "优质脂肪"),
  food("花生酱", 588, 25, 20, 50, "fat protein", "高热量增重"),
  food("西兰花", 34, 2.8, 6.6, 0.4, "veg", "膳食纤维"),
  food("香蕉", 89, 1.1, 23, 0.3, "carb veg", "训练前后快碳"),
  food("希腊酸奶", 97, 9, 3.9, 5, "protein", "加餐、肠胃友好")
];

const supplements = [
  {
    name: "肌酸一水合物",
    dose: "3-5g / 天",
    detail: "提升高强度训练中的磷酸原供能储备，适合力量、增肌和短爆发训练。每天固定摄入即可，不必纠结训练前后。"
  },
  {
    name: "乳清蛋白粉",
    dose: "按蛋白缺口补足",
    detail: "本质是方便的蛋白质来源。优先保证正餐，蛋白粉用于补齐每日蛋白目标，常见目标为每公斤体重 1.6-2.2g 蛋白。"
  },
  {
    name: "鱼油 Omega-3",
    dose: "看 EPA+DHA 含量",
    detail: "用于补充日常饮食中不足的 Omega-3 脂肪酸。若平时深海鱼摄入少，可考虑随餐补充。"
  },
  {
    name: "咖啡因",
    dose: "训练前 30-60 分钟",
    detail: "有助于提升训练兴奋度和专注度。对睡眠敏感的人应避免傍晚使用，并从低剂量开始。"
  },
  {
    name: "电解质",
    dose: "大量出汗时",
    detail: "长时间训练、夏季训练或大量出汗时更有价值，帮助补充钠、钾、镁等矿物质。"
  },
  {
    name: "维生素 D",
    dose: "按检测和医嘱",
    detail: "日晒不足人群常见缺口。更适合作为健康基础补充，剂量建议结合体检指标。"
  }
];

const state = {
  sex: "male",
  view: "front",
  selected: "chest"
};

const humanModel = document.querySelector("#humanModel");
const modelShell = document.querySelector("#modelShell");
const rotateSlider = document.querySelector("#rotateSlider");
const exerciseGrid = document.querySelector("#exerciseGrid");
const dialog = document.querySelector("#exerciseDialog");
const dialogContent = document.querySelector("#dialogContent");

function exercise(name, gif, note, query) {
  return {
    name,
    gif: `./assets/gifs/${gif}`,
    note,
    video: `https://www.bilibili.com/search?keyword=${encodeURIComponent(query)}`,
    youtube: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
  };
}

function food(name, calories, protein, carbs, fat, tags, use) {
  return { name, calories, protein, carbs, fat, tags, use };
}

function colorFor(category) {
  return {
    hot: "var(--accent)",
    cool: "var(--accent-2)",
    warm: "var(--accent-3)"
  }[category];
}

function renderPins() {
  humanModel.innerHTML = "";
  humanModel.className = `human-model ${state.sex} ${state.view}`;

  Object.entries(muscles)
    .filter(([, muscle]) => muscle.view === state.view)
    .forEach(([id, muscle]) => {
      muscle.pins
        .filter(([sex]) => sex === state.sex)
        .forEach(([, x, y, w, h, r]) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = `muscle-pin ${id === state.selected ? "is-selected" : ""}`;
          button.setAttribute("aria-label", muscle.name);
          button.style.setProperty("--x", x);
          button.style.setProperty("--y", y);
          button.style.setProperty("--w", w);
          button.style.setProperty("--h", h);
          button.style.setProperty("--r", r);
          button.style.setProperty("--pin", colorFor(muscle.category));
          button.addEventListener("click", () => selectMuscle(id));
          humanModel.append(button);
        });
    });
}

function selectMuscle(id) {
  state.selected = id;
  const muscle = muscles[id];
  if (state.view !== muscle.view) {
    state.view = muscle.view;
    syncButtons("[data-view]", state.view, "view");
  }
  renderPins();
  renderDetail();
}

function renderDetail() {
  const muscle = muscles[state.selected];
  document.querySelector("#muscleRegion").textContent = muscle.region;
  document.querySelector("#muscleName").textContent = muscle.name;
  document.querySelector("#muscleSummary").textContent = muscle.summary;
  document.querySelector("#setRange").textContent = muscle.sets;
  document.querySelector("#repRange").textContent = muscle.reps;
  document.querySelector("#restRange").textContent = muscle.rest;

  exerciseGrid.innerHTML = muscle.exercises
    .map(
      (item, index) => `
        <article class="exercise-card" role="button" tabindex="0" data-index="${index}">
          <img src="${item.gif}" alt="${item.name} GIF 动作演示" />
          <div>
            <h3>${item.name}</h3>
            <p>${item.note}</p>
          </div>
        </article>
      `
    )
    .join("");

  exerciseGrid.querySelectorAll(".exercise-card").forEach((card) => {
    card.addEventListener("click", () => openExercise(Number(card.dataset.index)));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openExercise(Number(card.dataset.index));
      }
    });
  });
}

function openExercise(index) {
  const muscle = muscles[state.selected];
  const item = muscle.exercises[index];
  dialogContent.innerHTML = `
    <div class="dialog-body">
      <img src="${item.gif}" alt="${item.name} GIF 动作演示" />
      <div>
        <p class="panel-kicker">${muscle.name}</p>
        <h2>${item.name}</h2>
        <p>${item.note}</p>
        <p>建议训练：${muscle.sets} 组，每组 ${muscle.reps} 次，组间休息 ${muscle.rest}。动作以稳定、可控、无疼痛为准。</p>
        <div class="dialog-actions">
          <a href="${item.video}" target="_blank" rel="noreferrer">B 站教程</a>
          <a href="${item.youtube}" target="_blank" rel="noreferrer">YouTube 教程</a>
        </div>
      </div>
    </div>
  `;
  dialog.showModal();
}

function renderFoods() {
  const search = document.querySelector("#foodSearch").value.trim().toLowerCase();
  const filter = document.querySelector("#foodFilter").value;
  const rows = foods.filter((item) => {
    const matchesFilter = filter === "all" || item.tags.includes(filter);
    const haystack = `${item.name} ${item.tags} ${item.use}`.toLowerCase();
    return matchesFilter && haystack.includes(search);
  });

  document.querySelector("#foodTable").innerHTML = rows
    .map(
      (item) => `
        <tr>
          <td><strong>${item.name}</strong></td>
          <td>${item.calories} kcal</td>
          <td>${item.protein} g</td>
          <td>${item.carbs} g</td>
          <td>${item.fat} g</td>
          <td>${item.use}</td>
        </tr>
      `
    )
    .join("");
}

function renderSupplements() {
  document.querySelector("#supplementGrid").innerHTML = supplements
    .map(
      (item) => `
        <article class="supplement-card">
          <h3>${item.name}</h3>
          <p>${item.detail}</p>
          <span class="dose">${item.dose}</span>
        </article>
      `
    )
    .join("");
}

function syncButtons(selector, value, property) {
  document.querySelectorAll(selector).forEach((button) => {
    const isActive = button.dataset[property] === value;
    button.classList.toggle("is-active", isActive);
  });
}

document.querySelectorAll("[data-sex]").forEach((button) => {
  button.addEventListener("click", () => {
    state.sex = button.dataset.sex;
    syncButtons("[data-sex]", state.sex, "sex");
    renderPins();
  });
});

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.dataset.view;
    syncButtons("[data-view]", state.view, "view");
    const visible = Object.entries(muscles).find(([, muscle]) => muscle.view === state.view);
    if (visible && muscles[state.selected].view !== state.view) {
      state.selected = visible[0];
      renderDetail();
    }
    renderPins();
  });
});

rotateSlider.addEventListener("input", () => {
  modelShell.style.transform = `rotateY(${rotateSlider.value}deg)`;
});

document.querySelector(".close-button").addEventListener("click", () => dialog.close());
document.querySelector("#foodSearch").addEventListener("input", renderFoods);
document.querySelector("#foodFilter").addEventListener("change", renderFoods);

modelShell.style.transform = `rotateY(${rotateSlider.value}deg)`;
renderPins();
renderDetail();
renderFoods();
renderSupplements();
