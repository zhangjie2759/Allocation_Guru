// 配货达人 v1
// 规则：每位顾客隐藏 6 件合心意商品；玩家每次选 6 件。
// 试探：只反馈命中数量，最多 3 次。
// 成交：命中数达到顾客接受线即可成交；否则增加投诉。
// 每天 5 位顾客；每天有加成品；投诉满 5 被开除。

const GOODS = [
  {
    id: "silk_01",
    name: "冷宫灰真丝方巾",
    type: "丝巾",
    price: 1880,
    tags: ["优雅", "低调", "送礼", "轻奢"]
  },
  {
    id: "silk_02",
    name: "孔雀蓝大披肩",
    type: "丝巾",
    price: 2680,
    tags: ["显眼", "阔太", "高级", "拍照"]
  },
  {
    id: "perfume_01",
    name: "雨后皮革香水",
    type: "香氛",
    price: 1580,
    tags: ["高级", "冷淡", "年轻", "中性"]
  },
  {
    id: "perfume_02",
    name: "暴富桂花香薰",
    type: "香氛",
    price: 980,
    tags: ["送礼", "玄学", "好彩头", "便宜"]
  },
  {
    id: "shoe_01",
    name: "白金小羊皮乐福鞋",
    type: "鞋履",
    price: 6200,
    tags: ["稳妥", "优雅", "通勤", "贵"]
  },
  {
    id: "shoe_02",
    name: "荧光绿厚底拖鞋",
    type: "鞋履",
    price: 4900,
    tags: ["潮流", "显眼", "年轻", "怪"]
  },
  {
    id: "belt_01",
    name: "黑金双面腰带",
    type: "腰带",
    price: 4200,
    tags: ["稳妥", "商务", "送礼", "男士"]
  },
  {
    id: "belt_02",
    name: "巨型方扣腰封",
    type: "腰带",
    price: 6800,
    tags: ["显眼", "贵", "阔太", "造型"]
  },
  {
    id: "wallet_01",
    name: "赤茶色短钱夹",
    type: "小皮具",
    price: 3600,
    tags: ["稳妥", "送礼", "低调", "实用"]
  },
  {
    id: "wallet_02",
    name: "银色迷你硬币包",
    type: "小皮具",
    price: 2900,
    tags: ["年轻", "潮流", "便宜", "可爱"]
  },
  {
    id: "home_01",
    name: "鳄鱼纹茶杯四件套",
    type: "家居",
    price: 5200,
    tags: ["送礼", "商务", "怪", "贵"]
  },
  {
    id: "home_02",
    name: "老板办公室纸巾盒",
    type: "家居",
    price: 3900,
    tags: ["商务", "荒唐", "送礼", "稳妥"]
  },
  {
    id: "pet_01",
    name: "宠物羊绒围脖",
    type: "宠物",
    price: 2500,
    tags: ["可爱", "荒唐", "阔太", "送礼"]
  },
  {
    id: "pet_02",
    name: "小狗专用皮革雨衣",
    type: "宠物",
    price: 4600,
    tags: ["荒唐", "贵", "阔太", "怪"]
  },
  {
    id: "sport_01",
    name: "限量瑜伽垫",
    type: "运动",
    price: 3200,
    tags: ["年轻", "实用", "低调", "健康"]
  },
  {
    id: "sport_02",
    name: "奢华登山水壶",
    type: "运动",
    price: 1800,
    tags: ["户外", "便宜", "实用", "年轻"]
  },
  {
    id: "art_01",
    name: "金箔招财摆件",
    type: "摆件",
    price: 7600,
    tags: ["玄学", "贵", "送礼", "显眼"]
  },
  {
    id: "art_02",
    name: "看不懂的限量版画",
    type: "摆件",
    price: 8800,
    tags: ["艺术", "贵", "怪", "高级"]
  },
  {
    id: "food_01",
    name: "黑松露月饼礼盒",
    type: "食品",
    price: 1280,
    tags: ["送礼", "便宜", "荒唐", "好彩头"]
  },
  {
    id: "food_02",
    name: "鱼子酱辣条礼盒",
    type: "食品",
    price: 2280,
    tags: ["荒唐", "年轻", "怪", "送礼"]
  },
  {
    id: "tech_01",
    name: "真皮手机背夹",
    type: "数码",
    price: 3100,
    tags: ["实用", "年轻", "低调", "通勤"]
  },
  {
    id: "tech_02",
    name: "镀金充电线收纳器",
    type: "数码",
    price: 2600,
    tags: ["荒唐", "便宜", "送礼", "怪"]
  },
  {
    id: "hat_01",
    name: "羊毛贝雷帽",
    type: "帽子",
    price: 2400,
    tags: ["优雅", "年轻", "拍照", "低调"]
  },
  {
    id: "hat_02",
    name: "水钻鸭舌帽",
    type: "帽子",
    price: 3300,
    tags: ["显眼", "潮流", "年轻", "怪"]
  }
];

const CUSTOMERS = [
  {
    name: "冷脸富二代",
    avatar: "😑",
    desc: "话很少，但不差钱。讨厌太像推销的组合。",
    preferTags: ["高级", "冷淡", "年轻", "低调", "贵"],
    avoidTags: ["商务", "好彩头"],
    hints: ["他扫了一眼价格牌，但没有皱眉。", "他不喜欢太热闹的颜色。"],
    acceptNeed: 5,
    budgetMin: 18000,
    budgetMax: 36000
  },
  {
    name: "急着送礼的老板",
    avatar: "📱",
    desc: "边打电话边选货，只关心体面和效率。",
    preferTags: ["送礼", "商务", "稳妥", "贵", "好彩头"],
    avoidTags: ["年轻", "怪"],
    hints: ["他说：要能拿得出手，别太小孩。", "他明显偏向成套、体面的东西。"],
    acceptNeed: 4,
    budgetMin: 16000,
    budgetMax: 33000
  },
  {
    name: "玄学阔太",
    avatar: "🔮",
    desc: "买东西讲眼缘，也讲彩头。",
    preferTags: ["阔太", "玄学", "好彩头", "显眼", "贵"],
    avoidTags: ["冷淡", "通勤"],
    hints: ["她说今天要买一点旺自己的东西。", "太普通的实用品打动不了她。"],
    acceptNeed: 4,
    budgetMin: 20000,
    budgetMax: 42000
  },
  {
    name: "潮流博主",
    avatar: "📸",
    desc: "预算有限，但特别在意出片和话题。",
    preferTags: ["潮流", "显眼", "年轻", "拍照", "怪"],
    avoidTags: ["商务", "稳妥"],
    hints: ["他说：普通就没有内容了。", "他喜欢一眼能被拍出来的东西。"],
    acceptNeed: 5,
    budgetMin: 12000,
    budgetMax: 26000
  },
  {
    name: "理性上班族",
    avatar: "💼",
    desc: "很谨慎，想买包，但不想被配太离谱。",
    preferTags: ["实用", "通勤", "稳妥", "低调", "便宜"],
    avoidTags: ["荒唐", "贵"],
    hints: ["她一直在算总价。", "太夸张的东西会让她立刻警觉。"],
    acceptNeed: 4,
    budgetMin: 9000,
    budgetMax: 19000
  },
  {
    name: "代购老手",
    avatar: "🧾",
    desc: "懂套路，也懂行情。很难糊弄。",
    preferTags: ["贵", "限量", "高级", "稳妥", "显眼"],
    avoidTags: ["便宜", "荒唐"],
    hints: ["他问库存问得非常细。", "便宜小东西很难让他满意。"],
    acceptNeed: 6,
    budgetMin: 26000,
    budgetMax: 52000
  },
  {
    name: "给狗买包的客人",
    avatar: "🐶",
    desc: "主角不是她，是她的狗。",
    preferTags: ["宠物", "可爱", "阔太", "荒唐", "贵"],
    avoidTags: ["商务", "通勤"],
    hints: ["她反复说：我家宝宝喜欢。", "正常人用的东西不一定能打动她。"],
    acceptNeed: 4,
    budgetMin: 14000,
    budgetMax: 31000
  },
  {
    name: "艺术收藏新手",
    avatar: "🖼️",
    desc: "想显得懂艺术，但其实很怕买错。",
    preferTags: ["艺术", "高级", "怪", "贵", "低调"],
    avoidTags: ["好彩头", "商务"],
    hints: ["他说：这个有艺术家背书吗？", "他不怕贵，怕俗。"],
    acceptNeed: 5,
    budgetMin: 18000,
    budgetMax: 39000
  }
];

const state = {
  day: 1,
  customerIndex: 1,
  revenue: 0,
  complaints: 0,
  success: 0,
  totalDeals: 0,
  selectedIds: [],
  currentCustomer: null,
  targetIds: [],
  poolIds: [],
  probesUsed: 0,
  maxProbes: 3,
  history: [],
  dailyBonusIds: [],
  gameOver: false
};

const els = {
  dayValue: document.getElementById("dayValue"),
  revenueValue: document.getElementById("revenueValue"),
  successRateValue: document.getElementById("successRateValue"),
  complaintValue: document.getElementById("complaintValue"),
  customerProgress: document.getElementById("customerProgress"),
  bonusRow: document.getElementById("bonusRow"),
  avatar: document.getElementById("avatar"),
  customerName: document.getElementById("customerName"),
  customerDesc: document.getElementById("customerDesc"),
  hintBox: document.getElementById("hintBox"),
  probeLeft: document.getElementById("probeLeft"),
  selectedCount: document.getElementById("selectedCount"),
  slots: document.getElementById("slots"),
  probeBtn: document.getElementById("probeBtn"),
  dealBtn: document.getElementById("dealBtn"),
  feedbackMain: document.getElementById("feedbackMain"),
  feedbackSub: document.getElementById("feedbackSub"),
  products: document.getElementById("products"),
  poolInfo: document.getElementById("poolInfo"),
  history: document.getElementById("history"),
  restartBtn: document.getElementById("restartBtn"),
  modalMask: document.getElementById("modalMask"),
  modalTitle: document.getElementById("modalTitle"),
  modalBody: document.getElementById("modalBody"),
  modalBtn: document.getElementById("modalBtn"),
  toast: document.getElementById("toast")
};

function money(num) {
  return "¥" + Math.round(num).toLocaleString("zh-CN");
}

function sample(arr, count) {
  const copy = [...arr];
  const result = [];
  while (copy.length && result.length < count) {
    const index = Math.floor(Math.random() * copy.length);
    result.push(copy.splice(index, 1)[0]);
  }
  return result;
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getGood(id) {
  return GOODS.find(item => item.id === id);
}

function hasAnyTag(good, tags) {
  return good.tags.some(tag => tags.includes(tag)) || tags.includes(good.type);
}

function scoreGoodForCustomer(good, customer) {
  let score = 0;

  good.tags.forEach(tag => {
    if (customer.preferTags.includes(tag)) score += 3;
    if (customer.avoidTags.includes(tag)) score -= 4;
  });

  if (customer.preferTags.includes(good.type)) score += 4;
  if (customer.avoidTags.includes(good.type)) score -= 5;

  score += Math.random() * 2;

  return score;
}

function createTargetForCustomer(customer) {
  const ranked = GOODS
    .map(good => ({
      id: good.id,
      score: scoreGoodForCustomer(good, customer)
    }))
    .sort((a, b) => b.score - a.score);

  const strong = ranked.slice(0, 10);
  const target = sample(strong, 6).map(item => item.id);

  return target;
}

function createPool(targetIds, customer) {
  const targetSet = new Set(targetIds);
  const distractors = GOODS
    .filter(good => !targetSet.has(good.id))
    .map(good => ({
      id: good.id,
      score: scoreGoodForCustomer(good, customer)
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 14);

  const chosenDistractors = sample(distractors, 6).map(item => item.id);
  return shuffle([...targetIds, ...chosenDistractors]);
}

function createDailyBonus() {
  state.dailyBonusIds = sample(GOODS, 3).map(good => good.id);
}

function startGame() {
  state.day = 1;
  state.customerIndex = 1;
  state.revenue = 0;
  state.complaints = 0;
  state.success = 0;
  state.totalDeals = 0;
  state.selectedIds = [];
  state.probesUsed = 0;
  state.history = [];
  state.gameOver = false;
  createDailyBonus();
  nextCustomer();
  render();
  showToast("新店开张。目标：尽量提高营业额，投诉满 5 次会被开除。");
}

function nextCustomer() {
  const customer = sample(CUSTOMERS, 1)[0];

  state.currentCustomer = {
    ...customer,
    budget: randomInt(customer.budgetMin, customer.budgetMax)
  };

  state.targetIds = createTargetForCustomer(state.currentCustomer);
  state.poolIds = createPool(state.targetIds, state.currentCustomer);
  state.selectedIds = [];
  state.probesUsed = 0;
  state.history = [];

  const minBudgetHint = money(Math.floor(state.currentCustomer.budget * 0.72));
  const maxBudgetHint = money(Math.floor(state.currentCustomer.budget * 1.18));

  state.currentCustomer.roundHints = [
    ...state.currentCustomer.hints,
    `你判断他的心理预算大概在 ${minBudgetHint} ～ ${maxBudgetHint}。`
  ];
}

function randomInt(min, max) {
  return Math.floor(min + Math.random() * (max - min + 1));
}

function getHitCount(ids) {
  const targetSet = new Set(state.targetIds);
  return ids.filter(id => targetSet.has(id)).length;
}

function getCurrentSelectedValue() {
  return state.selectedIds.reduce((sum, id) => {
    const good = getGood(id);
    return sum + (good ? good.price : 0);
  }, 0);
}

function getBonusInfo(ids) {
  const bonusHits = ids.filter(id => state.dailyBonusIds.includes(id));
  let multiplier = 1;

  if (bonusHits.length === 1) multiplier = 1.15;
  if (bonusHits.length === 2) multiplier = 1.35;
  if (bonusHits.length >= 3) multiplier = 1.65;

  return {
    bonusHits,
    multiplier
  };
}

function toggleSelect(id) {
  if (state.gameOver) return;

  if (state.selectedIds.includes(id)) {
    state.selectedIds = state.selectedIds.filter(item => item !== id);
  } else {
    if (state.selectedIds.length >= 6) {
      showToast("最多只能放 6 件配货。先取消一件。");
      return;
    }

    state.selectedIds.push(id);
  }

  renderSelected();
  renderProducts();
  renderActionState();
}

function doProbe() {
  if (state.selectedIds.length !== 6) {
    showToast("需要先选满 6 件商品，才能试探。");
    return;
  }

  if (state.probesUsed >= state.maxProbes) {
    showToast("试探次数用完了，只能直接成交。");
    return;
  }

  state.probesUsed += 1;

  const hit = getHitCount(state.selectedIds);
  const names = state.selectedIds.map(id => getGood(id).name).join(" / ");

  state.history.unshift({
    no: state.probesUsed,
    hit,
    names
  });

  if (hit === 6) {
    els.feedbackMain.innerHTML = `<span class="success">试探命中 6/6！顾客直接心动成交。</span>`;
    els.feedbackSub.textContent = "完美配货，不用再谈了。";
    renderHistory();
    renderActionState();

    setTimeout(() => {
      settleDeal(true, hit, true);
    }, 650);

    return;
  }

  let comment = "顾客表情没有明显变化。";

  if (hit <= 1) comment = "顾客明显冷了一下，这套很危险。";
  if (hit === 2) comment = "顾客有一点兴趣，但离成交还远。";
  if (hit === 3) comment = "顾客开始犹豫，可以继续推理。";
  if (hit === 4) comment = "顾客有点心动，直接成交也许能成。";
  if (hit === 5) comment = "顾客已经很心动，只差最后一点。";

  els.feedbackMain.innerHTML = `试探结果：<span class="blue">合心意 ${hit}/6</span>`;
  els.feedbackSub.textContent = comment;

  renderHistory();
  renderActionState();
}

function doDeal() {
  if (state.selectedIds.length !== 6) {
    showToast("成交前必须放满 6 件配货。");
    return;
  }

  const hit = getHitCount(state.selectedIds);
  const success = hit >= state.currentCustomer.acceptNeed;

  settleDeal(success, hit, false);
}

function settleDeal(isSuccess, hit, fromPerfectProbe) {
  if (state.gameOver) return;

  state.totalDeals += 1;

  const selectedValue = getCurrentSelectedValue();
  const bonus = getBonusInfo(state.selectedIds);
  const finalRevenue = Math.round(selectedValue * bonus.multiplier);

  const selectedNames = state.selectedIds.map(id => getGood(id).name);
  const targetNames = state.targetIds.map(id => getGood(id).name);

  if (isSuccess) {
    state.success += 1;
    state.revenue += finalRevenue;

    let body = "";
    body += `<strong class="success">成交成功！</strong><br>`;
    body += `命中：${hit}/6<br>`;
    body += `本单配货额：${money(selectedValue)}<br>`;

    if (bonus.bonusHits.length > 0) {
      const bonusNames = bonus.bonusHits.map(id => getGood(id).name).join("、");
      body += `今日加成：${bonusNames}<br>`;
      body += `加成倍率：x${bonus.multiplier}<br>`;
    }

    body += `<strong>入账：${money(finalRevenue)}</strong><br><br>`;

    if (fromPerfectProbe) {
      body += `这单是试探时完美命中，顾客直接成交。`;
    } else if (hit < 6) {
      body += `虽然不是完美配货，但已经达到这位顾客的接受线。`;
    } else {
      body += `完美配货，柜员封神。`;
    }

    showModal("成交结算", body, goNextAfterSettle);
  } else {
    state.complaints += 1;

    let body = "";
    body += `<strong class="danger">成交失败，顾客投诉 +1。</strong><br>`;
    body += `命中：${hit}/6<br>`;
    body += `这位顾客至少需要 ${state.currentCustomer.acceptNeed}/6 才愿意接受。<br><br>`;
    body += `<strong>你的方案：</strong><br>${selectedNames.join("、")}<br><br>`;
    body += `<strong>顾客真正合心意：</strong><br>${targetNames.join("、")}`;

    if (state.complaints >= 5) {
      state.gameOver = true;
      showModal("你被开除了", body + `<br><br>投诉已经达到 5 次。最终营业额：${money(state.revenue)}。`, startGame);
    } else {
      showModal("投诉警告", body, goNextAfterSettle);
    }
  }

  renderStats();
}

function goNextAfterSettle() {
  closeModal();

  if (state.gameOver) return;

  if (state.customerIndex >= 5) {
    showDaySummary();
    return;
  }

  state.customerIndex += 1;
  nextCustomer();
  render();
}

function showDaySummary() {
  const rate = state.totalDeals ? Math.round((state.success / state.totalDeals) * 100) : 0;

  let body = "";
  body += `<strong>Day ${state.day} 结束</strong><br>`;
  body += `当前总营业额：${money(state.revenue)}<br>`;
  body += `累计成功率：${rate}%<br>`;
  body += `投诉：${state.complaints}/5<br><br>`;

  if (state.complaints >= 5) {
    state.gameOver = true;
    body += `投诉爆了，你被开除了。`;
    showModal("今日总结", body, startGame);
    return;
  }

  body += `明天会刷新新的加成品，顾客也会更难搞一点。`;

  showModal("今日总结", body, () => {
    closeModal();
    state.day += 1;
    state.customerIndex = 1;
    createDailyBonus();

    // 难度轻微提升：第二天开始减少容错概率
    if (state.day >= 3) {
      state.maxProbes = 3;
    }

    nextCustomer();
    render();
  });
}

function render() {
  renderStats();
  renderBonus();
  renderCustomer();
  renderSelected();
  renderProducts();
  renderHistory();
  renderActionState();
}

function renderStats() {
  const rate = state.totalDeals ? Math.round((state.success / state.totalDeals) * 100) : 0;

  els.dayValue.textContent = `Day ${state.day}`;
  els.revenueValue.textContent = money(state.revenue);
  els.successRateValue.textContent = `${rate}%`;
  els.complaintValue.textContent = `${state.complaints}/5`;
  els.customerProgress.textContent = `${state.customerIndex}/5 位顾客`;
}

function renderBonus() {
  const chips = state.dailyBonusIds
    .map(id => {
      const good = getGood(id);
      return `<span class="bonus-chip">${good.name}</span>`;
    })
    .join("");

  els.bonusRow.innerHTML = `
    <div class="bonus-title">成交方案里包含今日加成品，会提高本单入账。</div>
    ${chips}
  `;
}

function renderCustomer() {
  const c = state.currentCustomer;

  els.avatar.textContent = c.avatar;
  els.customerName.textContent = c.name;
  els.customerDesc.textContent = c.desc;

  els.hintBox.innerHTML = c.roundHints
    .map(hint => `<div class="hint">${hint}</div>`)
    .join("");

  els.feedbackMain.textContent = "先选 6 件商品，再试探顾客反应。";
  els.feedbackSub.textContent = "试探只会告诉你命中了几个合心意商品，不会告诉你是哪几个。";
}

function renderSelected() {
  els.selectedCount.textContent = `${state.selectedIds.length}/6`;

  let html = "";

  for (let i = 0; i < 6; i++) {
    const id = state.selectedIds[i];

    if (id) {
      const good = getGood(id);
      html += `<div class="slot filled">${good.name}</div>`;
    } else {
      html += `<div class="slot">空位</div>`;
    }
  }

  els.slots.innerHTML = html;
}

function renderProducts() {
  els.poolInfo.textContent = `${state.poolIds.length} 件`;

  els.products.innerHTML = state.poolIds
    .map(id => {
      const good = getGood(id);
      const selected = state.selectedIds.includes(id);
      const bonus = state.dailyBonusIds.includes(id);

      return `
        <div class="product-card ${selected ? "selected" : ""}" data-id="${good.id}">
          <div class="product-top">
            <div class="product-name">${bonus ? "★ " : ""}${good.name}</div>
            <div class="product-type">${good.type}</div>
          </div>
          <div class="product-price">${money(good.price)}</div>
          <div class="product-tags">${good.tags.join(" · ")}</div>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".product-card").forEach(card => {
    card.addEventListener("click", () => {
      toggleSelect(card.dataset.id);
    });
  });
}

function renderHistory() {
  if (!state.history.length) {
    els.history.innerHTML = `<div class="empty">还没有试探记录。你需要通过几次“命中数量”反推顾客真正想要的 6 件商品。</div>`;
    return;
  }

  els.history.innerHTML = state.history
    .map(row => {
      return `
        <div class="history-row">
          <strong>第 ${row.no} 次试探：命中 ${row.hit}/6</strong><br>
          ${row.names}
        </div>
      `;
    })
    .join("");
}

function renderActionState() {
  const left = Math.max(0, state.maxProbes - state.probesUsed);
  els.probeLeft.textContent = `试探 ${left} 次`;

  const full = state.selectedIds.length === 6;

  els.probeBtn.disabled = !full || left <= 0 || state.gameOver;
  els.dealBtn.disabled = !full || state.gameOver;
}

function showModal(title, body, onClick) {
  els.modalTitle.textContent = title;
  els.modalBody.innerHTML = body;
  els.modalMask.classList.add("show");

  els.modalBtn.onclick = () => {
    if (typeof onClick === "function") {
      onClick();
    } else {
      closeModal();
    }
  };

  if (state.gameOver) {
    els.modalBtn.textContent = "重新开始";
  } else {
    els.modalBtn.textContent = "继续";
  }
}

function closeModal() {
  els.modalMask.classList.remove("show");
}

let toastTimer = null;

function showToast(text) {
  clearTimeout(toastTimer);
  els.toast.textContent = text;
  els.toast.classList.add("show");

  toastTimer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 1800);
}

els.probeBtn.addEventListener("click", doProbe);
els.dealBtn.addEventListener("click", doDeal);
els.restartBtn.addEventListener("click", startGame);

startGame();
