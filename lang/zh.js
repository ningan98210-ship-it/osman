// 繁體中文介面文字（劇情與人物在 text.zh.js、story.zh.js）
(window.LANGS = window.LANGS || {}).zh = { ui: {
    html: "zh-Hant-TW", title: "第二十個名字｜奧斯曼四世", labels: ["封面", "穿越", "身分", "專長", "弱點", "能力", "隨身物品", "第一夜", "入宮敕令"],
    noname: "無名氏", safe: "石榴", sep: "、", none: "無",
    back: "上一步", random: "隨機", next: "下一步", close: "關閉", prevP: "上一頁", nextP: "下一頁", people: "人物介紹", music: "音樂", sfx: "音效", progress: "創角進度", language: "語言",
    bookT: "奧斯曼帝國<br>編年史", bookS: "一六四九年一月抄本", bookN: "第四庫藏書閣，不得攜出", fly: "扉頁", flyS: "扉", quote: q => `「${q}」`, tagCat: "願意親近的人不多", tagYes: "可攻略", tagNo: "不可攻略",
    h1: "第二十個名字", lead: "他登基那天，史書劃掉了十九個人。<wbr>下一個，會是你嗎？", start: "開始", restart: "重新開始", cont: "繼續",
    clear: "清除", remove: n => `取消「${n}」`, go: "繼續", namePh: "寫下你的名字", write: "落筆", draw: "掀開紗帳", anyName: "隨機取名", skip: "跳過", needName: "請先寫下名字",
    whoSub: "除了名字以外，其他欄位都可以留白。", fName: "名字", fAge: "年齡", ageNote: "需年滿十八歲", fGender: "性別", fColor: "衣著顏色", fHair: "頭髮", phHair: "例如：黑色長髮，髮尾微捲", fEyes: "眼睛", phEyes: "例如：琥珀色", fBody: "身形", phBody: "例如：中等身高，身形勻稱", fTrait: "個性", phTrait: "例如：嘴硬心軟，生氣時會先笑", fSafe: "安全暗語", safeNote: "說出這個詞，BDSM 情節會立刻暫停，親密互動不會中斷。留白則使用「石榴」。",
    cap: (n, s, c) => `第二十人，${n}，${s}，身披${c}薄紗。`, gnote: (s, n) => `${s}。${n}`, noNameYet: "還沒有名字", ageBad: "年齡需滿十八歲",
    skillSub: "選擇兩項。每項專長都有好處，也會引來某個人的注意。", weakSub: "選擇一到兩項。每項可以多得 2 點能力，但相關的判定會變難。", good: "好處", cost: "代價", effect: "影響", effectT: s => `${s}判定成功率 −15%`,
    needN: n => `還需選擇 ${n} 項`, plusPts: n => `能力點數 +${n}`, clash: n => `和「${n}」互相衝突，只能擇一`, maxN: n => `最多 ${n} 項，請先取消一項`,
    abSub: "拖曳星盤上的寶石，或用加減分配點數。", ptsLeft: "剩餘點數", hintPts: n => `還有 ${n} 點`, plus: s => `${s}加一`, minus: s => `${s}減一`,
    itemSub: "選擇三樣帶在身上。第一夜可以隨時拿出來使用。", uses: n => `${n} 次`, moreN: n => `還能選 ${n} 樣`, itemFull: "最多三樣，請先取消一樣", startNight: "開始第一夜",
    bag: "物品欄", iEmpty: "已經用完", iWait: "請等骰子停下", iDone: "這一回已經結束，可以留到下一回", iFail: "使用後可以重擲一次，成功率 +25%", iOnce: "本回合已經使用過物品", iUse: "使用後，本回合所有選項成功率 +25%", use: "使用", cancel: "取消",
    tip: "可以先使用物品，提高成功率。", within: p => `擲出 ${p} 以內就算成功`, crit: "天意", win: "成功", fumble: "大失敗", lose: "失敗", rolled: (r, p) => `擲出 ${r}，${p} 以內算成功`, result: "查看結果", tipFail: "使用一件物品，可以重擲一次。",
    edH: "入宮敕令", ed1: "他握住你的手，移到還溫熱的火漆上方。", ed2: "「蓋下去，」他說，「你就是第二十個。」", stamp: "蓋下火漆",
    pre: "預計可活", post: () => "夜", full: "完整人設", brief: "精簡人設", copy: "複製人設", saveImg: "儲存敕令", goCard: "帶著人設去見他", again: "重玩第一夜", edit: "修改人設", neu: "建立新角色", note: "夜數僅供娛樂，不影響遊玩。資料只儲存在這台裝置。",
    count: n => `共 ${n} 字。貼進 Caveduck 的玩家設定就能開始。`, copied: "人設已複製", selected: "文字已選取，請長按或按 Ctrl+C 複製", writing: "敕令還在寫，稍等一下", dlHint: "若沒有開始下載，長按或右鍵圖片也能儲存", noMusic: "瀏覽器沒有播放音樂", imgFail: "敕令圖片沒有畫出來，人設文字仍可複製", edAlt: (n, k) => `${n}的入宮敕令，預計可活 ${k} 夜`, file: "入宮敕令.png",
    rows: ["擅長", "弱點", "隨身物"],
    persona: o => o.brief ? [`姓名：${o.name}｜${o.g === "x" ? "" : o.gn + "，"}${o.age} 歲｜${o.title}`, "背景：現代大學歷史系學生，穿越到黃金宮，使用原主的身體", o.looks.length && `外貌：${[o.hair, o.eyes && "眼睛" + o.eyes, o.body].filter(Boolean).join("；")}`, o.trait && `個性：${o.trait}`, `能力：${o.stats.map(s => s.n + s.rank).join("、")}`, `擅長：${o.sk.map(k => k.n).join("、")}`, `弱點：${o.wk.map(k => k.n).join("、")}`, `隨身物：${o.it.map(k => k.n + (k.id === "phone" ? "（剩12%電）" : "")).join("、")}`, `暗語：${o.safe}（說出口時暫停 BDSM 情節，親密互動轉為溫和，後續由玩家決定）`]
      : ["【基本】", `姓名：${o.name}`, `性別：${o.g === "x" ? "未說明，請保持中性描寫" : o.gn}`, `年齡：${o.age} 歲`, `身分：${o.title}。原為現代大學歷史系學生，在圖書館讀《奧斯曼帝國編年史》時穿越到一六四九年一月的黃金宮，使用原主的身體，聽得懂也說得出宮裡的語言。`, o.hair && `頭髮：${o.hair}`, o.eyes && `眼睛：${o.eyes}`, o.body && `身形：${o.body}`, `衣著：常穿${o.color}的薄紗與衣料`, o.trait && `個性：${o.trait}`, "", "【能力】", ...o.stats.map(s => `${s.n}：${s.lv}。`), "", "【擅長】", ...o.sk.map(k => `${k.n}：${k.p}`), "", "【弱點】", ...o.wk.map(k => `${k.n}：${k.p}`), "", "【隨身物】", ...o.it.map(k => `・${k.p}`), "", "【暗語】", `${o.safe}。說出口時，BDSM 情節立即暫停：解開束縛、放下道具、停止支配與命令。親密互動不會因此中斷，轉為溫和的方式，後續由玩家決定。`]
} };
