/* ==========================================================================
   店铺数据 — 清和大学校内外美食地图
   ========================================================================== */

window.STORES = [
  /* ======================= 校内食堂 (8家) ======================= */
  {
    id: "canteen-1",
    name: "西区第二食堂",
    category: "canteen",
    coverEmoji: "🍚",
    coverTone: "gold",
    price: 12,
    intro: "三楼自营窗口的性价比之王，红烧肉饭、番茄牛腩面是窗口排队最长的两道菜，阿姨手不抖。",
    signature: [
      { name: "红烧肉饭", desc: "肥瘦相间，酱汁拌饭一绝，每周至少吃三次", emoji: "🥘" },
      { name: "番茄牛腩面", desc: "牛腩炖得软烂入味，汤底浓厚不腻", emoji: "🍜" }
    ],
    tags: ["清淡", "性价比", "饭量大"],
    rating: 4.6,
    isTop: true,
    topRank: 1,
    isWarning: false,
    reviews: [
      { user: "大三电气学长", grade: "大三", content: "从大一吃到现在，从来没让我失望过。红烧肉饭加一个卤蛋是永恒的经典。", date: "2026-05-22" },
      { user: "研一学姐", grade: "研究生", content: "外地同学来玩我都带去二食，12 块吃饱吃好，外面同等品质要 30+。", date: "2026-05-18" },
      { user: "大二文科", grade: "大二", content: "中午 12 点去要排队 15 分钟，建议 11:30 或 13:00 之后去。", date: "2026-05-10" }
    ],
    route: {
      walk: { time: "8 分钟", steps: ["出宿舍楼左转沿梧桐道走 200 米", "经过小卖部后右转进入西区生活区", "二食堂是中间那栋白色建筑，二楼东侧窗口"] },
      bike: { time: "3 分钟", steps: ["宿舍楼下扫共享单车", "沿主干道骑到西区生活区路口", "车停在二食堂门口车棚，进二楼东侧"] }
    }
  },
  {
    id: "canteen-2",
    name: "东区风味餐厅",
    category: "canteen",
    coverEmoji: "🌶️",
    coverTone: "red",
    price: 15,
    intro: "川湘窗口的麻辣香锅和剁椒鱼头让无辣不欢的同学三天不去就难受，建议自带纸巾。",
    signature: [
      { name: "麻辣香锅", desc: "自选食材现炒，重辣加蒜，吃完整个人都通透了", emoji: "🍲" },
      { name: "剁椒鱼头", desc: "鱼头新鲜剁椒够味，配米饭能干三碗", emoji: "🐟" }
    ],
    tags: ["重辣", "下饭", "学生推荐"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "湖南老乡", grade: "大二", content: "剁椒鱼头很正宗，比我高中食堂强十条街，唯一缺点是排队久。", date: "2026-05-20" },
      { user: "无辣不欢", grade: "大三", content: "麻辣香锅必点，加宽粉加午餐肉加重辣，谁吃谁知道。", date: "2026-05-15" }
    ],
    route: {
      walk: { time: "12 分钟", steps: ["出校门左转走 500 米到东区路口", "右转进入东区生活区", "风味餐厅在第二栋楼的二楼"] },
      bike: { time: "4 分钟", steps: ["宿舍楼下扫车", "沿东区环路骑行 800 米", "停在风味餐厅楼下"] }
    }
  },
  {
    id: "canteen-3",
    name: "北区清真食堂",
    category: "canteen",
    coverEmoji: "🥙",
    coverTone: "jade",
    price: 14,
    intro: "兰州拉面现拉现煮，牛肉片给得大方，是学校里唯一有清真认证的窗口。",
    signature: [
      { name: "兰州牛肉面", desc: "二细毛细可选，汤清面筋道，10 块一碗良心价", emoji: "🍜" },
      { name: "羊肉泡馍", desc: "冬天来一碗暖到脚趾，羊肉不膻料足", emoji: "🍲" }
    ],
    tags: ["清淡", "清真", "面食"],
    rating: 4.5,
    isTop: true,
    topRank: 3,
    isWarning: false,
    reviews: [
      { user: "西北小哥", grade: "研一", content: "拉面师傅手艺在线，毛细二细都正宗，比外面馆子还地道。", date: "2026-05-25" },
      { user: "南方同学", grade: "大二", content: "第一次吃羊肉泡馍，没想到学校食堂能有这水准。", date: "2026-05-12" }
    ],
    route: {
      walk: { time: "10 分钟", steps: ["从主教学楼出门右转", "经过图书馆北侧小路", "北区生活区第一栋一楼"] },
      bike: { time: "4 分钟", steps: ["教学楼门口扫车", "绕过图书馆北门", "停在北区食堂门口"] }
    }
  },
  {
    id: "canteen-4",
    name: "南区网红麻辣烫",
    category: "canteen",
    coverEmoji: "🍢",
    coverTone: "red",
    price: 18,
    intro: "去年翻新后突然在小红书火起来，骨汤底 + 自选调料台，下课点排队 40 分钟起步。",
    signature: [
      { name: "骨汤麻辣烫", desc: "汤底真的能喝，自选芝麻酱蒜泥香菜，蘸料自由", emoji: "🍲" },
      { name: "杨梅冰汤圆", desc: "夏天解辣神器，限定供应", emoji: "🍧" }
    ],
    tags: ["微辣", "网红", "可定制"],
    rating: 4.3,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "美食博主同款", grade: "大三", content: "确实比老式麻辣烫精致，但 18 块人均偏贵，值不值看你。", date: "2026-05-23" },
      { user: "南方同学", grade: "大二", content: "蘸料台 yyds，可以调出自己专属味道，但高峰期别去。", date: "2026-05-08" }
    ],
    route: {
      walk: { time: "15 分钟", steps: ["宿舍区南门出", "沿南环路走 800 米", "南区餐厅一楼西侧"] },
      bike: { time: "5 分钟", steps: ["南门扫车", "南环路直行", "南区餐厅车棚"] }
    }
  },
  {
    id: "canteen-5",
    name: "教工食堂",
    category: "canteen",
    coverEmoji: "🥢",
    coverTone: "coffee",
    price: 16,
    intro: "学生也能进，小炒现点现炒分量足，缺点是中午和老师抢饭压力大。",
    signature: [
      { name: "回锅肉小炒", desc: "现炒肉片青椒蒜苗，分量比窗口多一倍", emoji: "🥘" },
      { name: "酸菜鱼", desc: "小份够两人吃，鱼片嫩汤底酸", emoji: "🐟" }
    ],
    tags: ["性价比", "饭量大", "现炒"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "教职工家属", grade: "其他", content: "比学生食堂贵几块但品质明显高一档，回锅肉必点。", date: "2026-05-19" },
      { user: "大三学霸", grade: "大三", content: "考试周躲这里自习顺便吃饭，老师少环境安静。", date: "2026-05-14" }
    ],
    route: {
      walk: { time: "7 分钟", steps: ["主楼东门出右转", "沿行政楼前小路走", "教工食堂在行政楼一层"] },
      bike: { time: "3 分钟", steps: ["主楼扫车", "绕行政楼", "停门口"] }
    }
  },
  {
    id: "canteen-6",
    name: "三食堂二楼自选",
    category: "canteen",
    coverEmoji: "🍱",
    coverTone: "gold",
    price: 11,
    intro: "自选快餐 11 块随便装，是月底吃土同学的最后避难所，菜色比楼下窗口丰富。",
    signature: [
      { name: "宫保鸡丁", desc: "花生多鸡丁嫩，自选必拿", emoji: "🍗" },
      { name: "麻婆豆腐", desc: "一块钱一份，拌饭神器", emoji: "🥘" }
    ],
    tags: ["性价比", "饭量大", "清淡"],
    rating: 4.1,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "月底吃土", grade: "大三", content: "11 块能装一整盘，月底救星没有之一。", date: "2026-05-21" },
      { user: "饭量大", grade: "大二", content: "分量管够，缺点是高峰期菜色补得慢，要赶早。", date: "2026-05-09" }
    ],
    route: {
      walk: { time: "9 分钟", steps: ["西区生活区主路直走", "三食堂在二食堂北侧", "上二楼"] },
      bike: { time: "3 分钟", steps: ["生活区扫车", "沿主路骑到三食堂", "门口停车"] }
    }
  },
  {
    id: "canteen-7",
    name: "留学生食堂",
    category: "canteen",
    coverEmoji: "🌍",
    coverTone: "plum",
    price: 20,
    intro: "韩式拌饭、日式咖喱、印度咖喱、意大利面四个窗口，人均稍贵但能换口味。",
    signature: [
      { name: "韩式石锅拌饭", desc: "锅巴焦脆辣酱地道，比韩料店便宜", emoji: "🍚" },
      { name: "印度咖喱鸡", desc: "香料味重，配馕或米饭都不错", emoji: "🍛" }
    ],
    tags: ["异国", "清淡", "可定制"],
    rating: 4.2,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "韩剧粉", grade: "大二", content: "石锅拌饭比学校附近韩料店性价比高，锅巴是关键。", date: "2026-05-17" },
      { user: "咖喱爱好者", grade: "研一", content: "印度师傅做的咖喱很正，就是辣度难调，先要微辣试试。", date: "2026-05-06" }
    ],
    route: {
      walk: { time: "11 分钟", steps: ["国际交流中心一楼", "宿舍区北门出右转", "蓝色玻璃幕墙建筑"] },
      bike: { time: "4 分钟", steps: ["北门扫车", "沿国际交流中心路", "停门口"] }
    }
  },
  {
    id: "canteen-8",
    name: "学一食堂早点铺",
    category: "canteen",
    coverEmoji: "🥟",
    coverTone: "gold",
    price: 6,
    intro: "豆浆油条小笼包煎饼果子，从 6 点开到 10 点，期末早八党的生命线。",
    signature: [
      { name: "现磨豆浆油条", desc: "油条现炸酥脆，豆浆免费续杯", emoji: "🥖" },
      { name: "猪肉小笼包", desc: "皮薄汁多，一笼 8 个 5 块钱", emoji: "🥟" }
    ],
    tags: ["性价比", "清淡", "早餐"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "早八人", grade: "大一", content: "早八前一节课的救命稻草，豆浆油条 4 块吃饱。", date: "2026-05-24" },
      { user: "夜猫子", grade: "大三", content: "熬完夜来一份小笼包回去睡，治愈系早餐。", date: "2026-05-11" }
    ],
    route: {
      walk: { time: "5 分钟", steps: ["学一楼一楼西侧", "进门右手边第二个窗口", "建议自带保温杯装豆浆"] },
      bike: { time: "2 分钟", steps: ["学一楼门口", "一楼西侧"] }
    }
  },

  /* ======================= 校外餐厅 (12家) ======================= */
  {
    id: "off-1",
    name: "老王川菜馆",
    category: "offcampus",
    coverEmoji: "🌶️",
    coverTone: "red",
    price: 35,
    intro: "学校西门对面开了 12 年的老店，水煮鱼、回锅肉、夫妻肺片是必点三件套，老板娘记得熟客口味。",
    signature: [
      { name: "水煮鱼", desc: "鱼片嫩滑麻辣鲜香，端上桌还在冒泡", emoji: "🐟" },
      { name: "回锅肉", desc: "肥肉煸得焦香，蒜苗爽脆下饭", emoji: "🥓" }
    ],
    tags: ["重辣", "下饭", "聚餐"],
    rating: 4.7,
    isTop: true,
    topRank: 2,
    isWarning: false,
    reviews: [
      { user: "聚餐常客", grade: "大三", content: "宿舍 6 个人聚餐必来，人均 35 吃到撑，老板娘还会送盘花生米。", date: "2026-05-26" },
      { user: "外地同学", grade: "大二", content: "水煮鱼太顶了，吃完整个人都辣通透，必配冰可乐。", date: "2026-05-13" }
    ],
    route: {
      walk: { time: "15 分钟", steps: ["校西门出门过马路", "沿美食街走 200 米", "红色招牌「老王川菜」二楼"] },
      bike: { time: "5 分钟", steps: ["西门扫车", "过马路右转美食街", "店门口有停车位"] }
    }
  },
  {
    id: "off-2",
    name: "张师傅黄焖鸡",
    category: "offcampus",
    coverEmoji: "🍗",
    coverTone: "gold",
    price: 22,
    intro: "砂锅现炖黄焖鸡，加了土豆香菇更入味，米饭免费续，一个人吃最舒服。",
    signature: [
      { name: "黄焖鸡米饭", desc: "鸡肉嫩土豆沙香菇鲜，汤汁拌饭一绝", emoji: "🍲" },
      { name: "黄焖鸡加宽粉", desc: "宽粉吸满汤汁，比鸡肉还好吃", emoji: "🍜" }
    ],
    tags: ["微辣", "性价比", "一人食"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "一人食爱好者", grade: "大三", content: "砂锅上来咕嘟咕嘟，土豆香菇必加，米饭管够。", date: "2026-05-22" },
      { user: "南方同学", grade: "大二", content: "性价比高，22 块吃得饱饱的，加宽粉是隐藏吃法。", date: "2026-05-10" }
    ],
    route: {
      walk: { time: "12 分钟", steps: ["北门出门右转", "小巷子里走 300 米", "黄色招牌"] },
      bike: { time: "4 分钟", steps: ["北门扫车", "右转进巷子", "门口停车"] }
    }
  },
  {
    id: "off-3",
    name: "兰州牛肉面（西门总店）",
    category: "offcampus",
    coverEmoji: "🍜",
    coverTone: "coffee",
    price: 18,
    intro: "24 小时营业，夜宵党最爱，二细毛细都正宗，加肉加蛋全套 25 块。",
    signature: [
      { name: "二细牛肉面", desc: "面条筋道有嚼劲，汤清油辣子香", emoji: "🍜" },
      { name: "酱牛肉拼盘", desc: "现切黄牛肉，蘸蒜醋一绝", emoji: "🥩" }
    ],
    tags: ["清淡", "面食", "夜宵"],
    rating: 4.6,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "夜猫子", grade: "大三", content: "凌晨 2 点去还能吃到热面，夜宵党福音。", date: "2026-05-23" },
      { user: "兰州人", grade: "研一", content: "面拉得正宗，油辣子香而不燥，比兰州本地一些店还地道。", date: "2026-05-15" }
    ],
    route: {
      walk: { time: "10 分钟", steps: ["西门出门左转", "走 400 米到十字路口", "绿色招牌「兰州牛肉面」"] },
      bike: { time: "3 分钟", steps: ["西门扫车", "左转直行", "门口停车"] }
    }
  },
  {
    id: "off-4",
    name: "韩式炸鸡店",
    category: "offcampus",
    coverEmoji: "🍗",
    coverTone: "gold",
    price: 45,
    intro: "原味、甜辣、蜂蜜黄油、酱油蒜香四种口味，半只起卖，宿舍追剧必备。",
    signature: [
      { name: "蜂蜜黄油半鸡", desc: "外脆里嫩，蜂蜜黄油挂酱不过分甜", emoji: "🍗" },
      { name: "甜辣炸鸡", desc: "韩剧同款，配啤酒绝配（学生配可乐）", emoji: "🌶️" }
    ],
    tags: ["聚会", "重口", "外卖"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "追剧党", grade: "大二", content: "宿舍 4 人拼半鸡配可乐追剧，快乐就是这么简单。", date: "2026-05-21" },
      { user: "炸鸡控", grade: "大三", content: "蜂蜜黄油 yyds，外皮真的脆，比 KFC 韩式款强。", date: "2026-05-09" }
    ],
    route: {
      walk: { time: "18 分钟", steps: ["北门出门", "右转过两个路口", "商场 B1 美食区"] },
      bike: { time: "6 分钟", steps: ["北门扫车", "沿主路直行", "商场地下停车"] }
    }
  },
  {
    id: "off-5",
    name: "平价寿司小店",
    category: "offcampus",
    coverEmoji: "🍣",
    coverTone: "jade",
    price: 38,
    intro: "老板是回国的留学生，三文鱼金枪鱼甜虾现切现做，比连锁寿司店新鲜便宜。",
    signature: [
      { name: "三文鱼刺身", desc: "厚切 6 片，新鲜不腥", emoji: "🐟" },
      { name: "招牌卷物", desc: "招牌龙卷、加州卷，分量足", emoji: "🍣" }
    ],
    tags: ["清淡", "异国", "聚会"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "日料爱好者", grade: "大三", content: "三文鱼厚切新鲜，性价比比连锁店高，老板会送味噌汤。", date: "2026-05-19" },
      { user: "首次尝试", grade: "大二", content: "龙卷很好吃，环境小巧适合两三个人。", date: "2026-05-07" }
    ],
    route: {
      walk: { time: "20 分钟", steps: ["北门出门右转", "走 800 米到商业街", "二楼扶梯右手"] },
      bike: { time: "7 分钟", steps: ["北门扫车", "右转直行", "商业街口停车"] }
    }
  },
  {
    id: "off-6",
    name: "螺蛳粉小馆",
    category: "offcampus",
    coverEmoji: "🍜",
    coverTone: "red",
    price: 19,
    intro: "广西老板娘亲自熬汤，酸笋够臭够爽，辣度分五档，建议新手从中辣开始。",
    signature: [
      { name: "招牌螺蛳粉", desc: "汤底浓酸笋臭腐竹脆，加鸭脚完美", emoji: "🍜" },
      { name: "加料全套", desc: "加鸭脚加猪脚加炸蛋，全套不超 30", emoji: "🥚" }
    ],
    tags: ["重口", "臭味", "一人食"],
    rating: 4.3,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "广西老乡", grade: "大三", content: "在外地能吃到正宗螺蛳粉太幸福，酸笋够味汤底够浓。", date: "2026-05-22" },
      { user: "新手", grade: "大二", content: "第一次吃中辣刚刚好，加鸭脚加炸蛋是标配。", date: "2026-05-11" }
    ],
    route: {
      walk: { time: "13 分钟", steps: ["西门出门右转小巷", "走 300 米", "蓝白招牌"] },
      bike: { time: "4 分钟", steps: ["西门扫车", "右转进巷", "门口停车"] }
    }
  },
  {
    id: "off-7",
    name: "沙县小吃",
    category: "offcampus",
    coverEmoji: "🥟",
    coverTone: "gold",
    price: 15,
    intro: "全国统一的红色招牌，扁肉拌面蒸饺炖罐，深夜打车回家的能量补给站。",
    signature: [
      { name: "扁肉拌面套餐", desc: "经典国民套餐，扁肉 Q 弹拌面花生酱香", emoji: "🥟" },
      { name: "蒸饺", desc: "皮薄馅大，蘸醋蒜泥", emoji: "🥟" }
    ],
    tags: ["清淡", "性价比", "夜宵"],
    rating: 4.0,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "夜归人", grade: "大三", content: "凌晨回家必经之地，扁肉拌面 12 块热乎下肚。", date: "2026-05-20" },
      { user: "南方同学", grade: "大二", content: "稳定输出，不会惊艳但绝不踩雷，懒人友好。", date: "2026-05-08" }
    ],
    route: {
      walk: { time: "8 分钟", steps: ["东门出门左转", "巷子里走 200 米", "红色「沙县小吃」招牌"] },
      bike: { time: "3 分钟", steps: ["东门扫车", "左转进巷", "门口停车"] }
    }
  },
  {
    id: "off-8",
    name: "黄记煌焖锅",
    category: "offcampus",
    coverEmoji: "🍲",
    coverTone: "red",
    price: 55,
    intro: "三个人去最划算，鸡翅焖锅 + 牛肉焖锅双拼，配菜自选，酱汁拌面绝配。",
    signature: [
      { name: "鸡翅焖锅", desc: "10 个鸡翅焖得脱骨，酱汁浓稠", emoji: "🍗" },
      { name: "招牌酱拌面", desc: "焖锅最后加面，吸饱所有汤汁精华", emoji: "🍜" }
    ],
    tags: ["聚餐", "微辣", "下饭"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "聚餐组织者", grade: "大三", content: "三个女生吃双拼加配菜 160 块，性价比高还顶饱。", date: "2026-05-23" },
      { user: "宿舍聚餐", grade: "大二", content: "最后下拌面那一刻是高光，必加！", date: "2026-05-12" }
    ],
    route: {
      walk: { time: "20 分钟", steps: ["北门出门右转", "过两个红绿灯", "商场 4 楼"] },
      bike: { time: "7 分钟", steps: ["北门扫车", "沿主路直行", "商场地下停车"] }
    }
  },
  {
    id: "off-9",
    name: "重庆小面馆",
    category: "offcampus",
    coverEmoji: "🌶️",
    coverTone: "red",
    price: 16,
    intro: "老板是重庆人，豌杂面、肥肠面、牛肉面，麻得跳辣得过瘾，免费续面一次。",
    signature: [
      { name: "豌杂面", desc: "豌豆软糯杂酱香，干溜吃法最地道", emoji: "🍜" },
      { name: "红烧牛肉面", desc: "牛肉大块软烂，汤底麻得过瘾", emoji: "🍲" }
    ],
    tags: ["重辣", "面食", "性价比"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "重庆老乡", grade: "大三", content: "豌杂面干溜yyds，比家乡一些馆子还正宗，免费续面良心。", date: "2026-05-19" },
      { user: "无辣不欢", grade: "大二", content: "牛肉面辣到出汗但是停不下来，吃完一定要免费续一次面。", date: "2026-05-09" }
    ],
    route: {
      walk: { time: "11 分钟", steps: ["西门出门过马路", "美食街左转", "红黑招牌"] },
      bike: { time: "4 分钟", steps: ["西门扫车", "过马路美食街", "门口停车"] }
    }
  },
  {
    id: "off-10",
    name: "东北饺子馆",
    category: "offcampus",
    coverEmoji: "🥟",
    coverTone: "gold",
    price: 24,
    intro: "现包现煮，猪肉酸菜、三鲜、芹菜猪肉，皮薄馅大，蘸蒜泥老陈醋最东北。",
    signature: [
      { name: "猪肉酸菜饺", desc: "酸菜提鲜解腻，东北人记忆中的味道", emoji: "🥟" },
      { name: "三鲜饺", desc: "虾仁韭菜鸡蛋，鲜美不腥", emoji: "🥟" }
    ],
    tags: ["清淡", "面食", "性价比"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "东北老乡", grade: "大三", content: "酸菜饺子绝了，一口下去是家的味道，老板娘东北话超亲切。", date: "2026-05-22" },
      { user: "南方同学", grade: "大二", content: "三鲜饺子第一次吃被惊艳到，蘸蒜醋绝配。", date: "2026-05-11" }
    ],
    route: {
      walk: { time: "14 分钟", steps: ["北门出门左转", "走 500 米", "黄底红字招牌"] },
      bike: { time: "5 分钟", steps: ["北门扫车", "左转直行", "门口停车"] }
    }
  },
  {
    id: "off-11",
    name: "海鲜烧烤大排档",
    category: "offcampus",
    coverEmoji: "🦐",
    coverTone: "red",
    price: 65,
    intro: "夏天晚上 7 点开始排队，生蚝扇贝大虾现烤，配啤酒（学生配可乐）撸串圣地。",
    signature: [
      { name: "蒜蓉生蚝", desc: "现开现烤，蒜蓉粉丝垫底吸汁", emoji: "🦪" },
      { name: "招牌大虾", desc: "整只烤，椒盐味最香", emoji: "🦐" }
    ],
    tags: ["聚会", "夜宵", "重口"],
    rating: 4.3,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "夜宵小队", grade: "大三", content: "夏天宿舍 4 人撸串必来，生蚝扇贝是头牌，建议晚上 9 点后去人少。", date: "2026-05-25" },
      { user: "海鲜控", grade: "大二", content: "现烤生蚝真的鲜，蒜蓉味很正，价格小贵但值。", date: "2026-05-13" }
    ],
    route: {
      walk: { time: "22 分钟", steps: ["西门出门右转", "走过桥", "河边第二条街"] },
      bike: { time: "8 分钟", steps: ["西门扫车", "右转过桥", "排档门口停车"] }
    }
  },
  {
    id: "off-12",
    name: "咖啡简餐 Atelier",
    category: "offcampus",
    coverEmoji: "☕",
    coverTone: "coffee",
    price: 42,
    intro: "工业风装修适合自习，意面、三明治、班尼迪克蛋水准在线，下午茶套餐性价比高。",
    signature: [
      { name: "黑松露蘑菇意面", desc: "奶油酱汁配黑松露，香气扑鼻", emoji: "🍝" },
      { name: "班尼迪克蛋", desc: "溏心蛋配荷兰酱，brunch 首选", emoji: "🍳" }
    ],
    tags: ["清淡", "异国", "自习"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "自习党", grade: "研一", content: "下午 2-5 点人少安静，点杯咖啡能坐一下午，黑松露意面必点。", date: "2026-05-23" },
      { user: "brunch 爱好者", grade: "大三", content: "周末早午餐首选，班尼迪克蛋水准在线。", date: "2026-05-10" }
    ],
    route: {
      walk: { time: "16 分钟", steps: ["北门出门右转", "走到文创园", "一楼拐角"] },
      bike: { time: "6 分钟", steps: ["北门扫车", "右转到文创园", "园内停车"] }
    }
  },

  /* ======================= 清真美食 (5家) ======================= */
  {
    id: "halal-1",
    name: "马家清真牛肉面",
    category: "halal",
    coverEmoji: "🍜",
    coverTone: "jade",
    price: 20,
    intro: "马师傅兰州人三代家传手艺，毛细二细韭叶都有，肉汤熬 6 小时，吃完不口渴。",
    signature: [
      { name: "毛细牛肉面", desc: "细如发丝，吸汤最爽，老兰州吃法", emoji: "🍜" },
      { name: "酱牛肉加盘", desc: "炖 4 小时的腱子肉，蘸蒜醋一绝", emoji: "🥩" }
    ],
    tags: ["清淡", "清真", "面食"],
    rating: 4.7,
    isTop: true,
    topRank: 4,
    isWarning: false,
    reviews: [
      { user: "兰州老乡", grade: "研一", content: "毛细是我从小吃的口感，汤底真的清，不口渴说明没加乱七八糟的。", date: "2026-05-24" },
      { user: "面食爱好者", grade: "大三", content: "酱牛肉加盘 12 块一大盘，性价比惊人，老板是真实在。", date: "2026-05-12" }
    ],
    route: {
      walk: { time: "10 分钟", steps: ["西门出门左转", "走 300 米", "绿色清真招牌"] },
      bike: { time: "4 分钟", steps: ["西门扫车", "左转直行", "门口停车"] }
    }
  },
  {
    id: "halal-2",
    name: "西北清真餐厅",
    category: "halal",
    coverEmoji: "🍗",
    coverTone: "gold",
    price: 48,
    intro: "西北菜系正宗代表，手抓羊肉、酿皮子、面片子是必点三件套，聚餐首选清真。",
    signature: [
      { name: "手抓羊肉", desc: "现煮羊排蘸蒜醋，肉香不膻", emoji: "🍖" },
      { name: "新疆大盘鸡", desc: "土豆鸡块宽面拌汁，三个人吃一份", emoji: "🍗" }
    ],
    tags: ["聚餐", "清淡", "下饭"],
    rating: 4.6,
    isTop: true,
    topRank: 5,
    isWarning: false,
    reviews: [
      { user: "聚餐组织者", grade: "大三", content: "清真聚餐首选，手抓羊肉 + 大盘鸡 + 酿皮子三大件必点，人均 50 吃饱。", date: "2026-05-22" },
      { user: "西北人", grade: "研一", content: "手抓羊肉处理得干净不膻，是家乡的味道。", date: "2026-05-13" }
    ],
    route: {
      walk: { time: "18 分钟", steps: ["北门出门右转", "走 600 米到美食广场", "二楼 218 号"] },
      bike: { time: "6 分钟", steps: ["北门扫车", "右转直行", "美食广场停车"] }
    }
  },
  {
    id: "halal-3",
    name: "新疆大盘鸡专门店",
    category: "halal",
    coverEmoji: "🥘",
    coverTone: "red",
    price: 38,
    intro: "只做大盘鸡一种主食，鸡肉土豆青椒红椒配色漂亮，皮带面拌汁灵魂吃法。",
    signature: [
      { name: "招牌大盘鸡（小）", desc: "2-3 人份，鸡肉入味土豆沙糯", emoji: "🍗" },
      { name: "加皮带面", desc: "宽面拌大盘鸡汁，是整道菜的高光", emoji: "🍜" }
    ],
    tags: ["聚餐", "微辣", "下饭"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "新疆老乡", grade: "大三", content: "专门店就是专业，皮带面是灵魂，一定要加。", date: "2026-05-21" },
      { user: "宿舍聚餐", grade: "大二", content: "3 个人小份加面刚好，性价比高吃得过瘾。", date: "2026-05-09" }
    ],
    route: {
      walk: { time: "15 分钟", steps: ["西门出门过马路", "美食街走到头", "二楼红色招牌"] },
      bike: { time: "5 分钟", steps: ["西门扫车", "过马路美食街", "门口停车"] }
    }
  },
  {
    id: "halal-4",
    name: "兰州老马家烧烤",
    category: "halal",
    coverEmoji: "🍢",
    coverTone: "red",
    price: 55,
    intro: "羊腰羊腿羊肉串现穿现烤，孜然辣椒面给得大方，配烤馕绝配，老板兰州人。",
    signature: [
      { name: "原味羊肉串", desc: "肥瘦相间现烤，只撒孜然辣椒盐", emoji: "🍢" },
      { name: "烤羊腰", desc: "外焦里嫩，爱的人爱死", emoji: "🍖" }
    ],
    tags: ["重口", "夜宵", "聚会"],
    rating: 4.4,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "羊肉串爱好者", grade: "大三", content: "现穿的羊肉串真的不一样，鲜嫩不柴，孜然味浓。", date: "2026-05-22" },
      { user: "羊腰党", grade: "研一", content: "羊腰烤得到位没腥味，配烤馕和可乐，幸福感拉满。", date: "2026-05-11" }
    ],
    route: {
      walk: { time: "20 分钟", steps: ["西门出门右转", "走过桥到河对岸", "第二家亮灯的烧烤摊"] },
      bike: { time: "7 分钟", steps: ["西门扫车", "右转过桥", "河边停车"] }
    }
  },
  {
    id: "halal-5",
    name: "清真西域风情",
    category: "halal",
    coverEmoji: "🍛",
    coverTone: "gold",
    price: 42,
    intro: "维吾尔族老板，抓饭、拉条子、烤包子、酸奶，正宗新疆家常菜，装修也很有特色。",
    signature: [
      { name: "手抓饭", desc: "胡萝卜羊肉焖饭，米粒分明肉香浓", emoji: "🍚" },
      { name: "拉条子拌面", desc: "现拉面拌西红柿青椒羊肉，筋道入味", emoji: "🍜" }
    ],
    tags: ["清淡", "异国", "性价比"],
    rating: 4.5,
    isTop: false,
    isWarning: false,
    reviews: [
      { user: "新疆老乡", grade: "大三", content: "手抓饭和我家做的一个味，胡萝卜甜羊肉香，吃完必配酸奶。", date: "2026-05-23" },
      { user: "首次尝试", grade: "大二", content: "拉条子第一次吃被惊艳，面条筋道拌料香。", date: "2026-05-10" }
    ],
    route: {
      walk: { time: "16 分钟", steps: ["北门出门右转", "走到文创园二楼", "民族风装修的店面"] },
      bike: { time: "5 分钟", steps: ["北门扫车", "右转直行", "文创园门口停车"] }
    }
  }
];

/* ======================= 避雷店铺 ======================= */
window.WARNINGS = [
  {
    id: "warn-1",
    type: "分量虚",
    icon: "🥡",
    title: "外卖分量对折",
    reason: "近一个月多位同学反映，外卖包装看着大但实际分量只有堂食一半，特别是米饭给得极少，人均 25 块吃不饱。",
    stores: ["东门某便当店", "网红拌饭外卖"]
  },
  {
    id: "warn-2",
    type: "卫生堪忧",
    icon: "⚠️",
    title: "差评集中卫生问题",
    reason: "美食街尽头那家东北菜馆近半年多次被反映菜里有异物、油腻有异味，美团差评集中在 4-5 月，建议绕行。",
    stores: ["美食街尽头东北菜馆"]
  },
  {
    id: "warn-3",
    type: "价格刺客",
    icon: "💸",
    title: "扫码点餐暗藏加价",
    reason: "商场二楼某网红餐厅扫码点餐默认勾选「餐具费」「服务费」「小份米饭加价」，结账才发现多出十几块，下单前务必核对。",
    stores: ["商场二楼网红餐厅"]
  },
  {
    id: "warn-4",
    type: "图片不符",
    icon: "📸",
    title: "宣传图严重失真",
    reason: "某 App 上的高分西餐厅实物与图片严重不符，菜品分量小、摆盘敷衍，学生反馈「人均 80 吃了个寂寞」。",
    stores: ["App 高分西餐厅"]
  }
];

/* ======================= TOP 推荐理由 ======================= */
window.TOP_REASONS = {
  1: "12 块人均天花板，红烧肉饭 + 番茄牛腩面窗口排队最长，阿姨手不抖的良心食堂。",
  2: "聚餐首选川菜老店，水煮鱼回锅肉 12 年品质稳定，老板娘记得熟客口味。",
  3: "校内唯一清真认证，兰州师傅现拉现煮，羊肉泡馍冬季限定必吃。",
  4: "兰州人三代家传手艺，毛细口感正宗，酱牛肉加盘 12 块良心价。",
  5: "清真聚餐首选，手抓羊肉 + 大盘鸡 + 酿皮子西北三件套，外地同学吃了都说好。"
};

/* =========================== 工具函数 =========================== */
window.CATEGORY_MAP = {
  canteen: { name: "校内食堂", emoji: "🏫", desc: "校内自营与学生食堂窗口" },
  offcampus: { name: "校外餐厅", emoji: "🍴", desc: "校门周边步行 20 分钟内的口碑餐厅" },
  halal: { name: "清真美食", emoji: "☪️", desc: "清真认证店铺与西北新疆风味" }
};

window.ALL_TASTES = ["清淡", "微辣", "重辣", "重口", "下饭", "性价比", "饭量大", "面食", "聚餐", "一人食", "夜宵", "异国", "清真"];
