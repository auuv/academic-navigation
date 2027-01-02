(function (root, factory) {
  const profiles = factory();
  if (typeof module === "object" && module.exports) module.exports = profiles;
  else root.SocialProfiles = profiles;
})(typeof window !== "undefined" ? window : globalThis, function () {
  const rows = [
    ["Donald Trump / 特朗普", "政界 · 北美", "美国政治人物", "realDonaldTrump"],
    ["英国首相办公室 / 10 Downing Street", "政界 · 欧洲", "英国首相办公室运营的职位账号", "10DowningStreet"],
    ["Emmanuel Macron / 马克龙", "政界 · 欧洲", "法国政治人物", "EmmanuelMacron"],
    ["德国总理府 / Bundeskanzler", "政界 · 欧洲", "德国总理府职位账号", "bundeskanzler"],
    ["Narendra Modi / 莫迪", "政界 · 南亚", "印度政治人物", "narendramodi", "https://www.pmindia.gov.in/en/social-media-updates/"],
    ["日本首相官邸 / Japan PM", "政界 · 东亚", "日本首相官邸职位账号", "JPN_PMO"],
    ["Tsai Ing-wen / 蔡英文", "政界 · 东亚", "台湾地区前领导人", "iingwen", "https://multilingual.mofa.gov.tw/web/web_UTF-8/out/3703/No.37-3.pdf"],
    ["Lula / 卢拉", "政界 · 拉美", "巴西政治人物", "LulaOficial"],
    ["南非总统府 / The Presidency", "政界 · 非洲", "南非总统府职位账号", "PresidencyZA", "https://www.gov.za/links/government-social-media-accounts"],
    ["William Ruto / 鲁托", "政界 · 非洲", "肯尼亚政治人物", "WilliamsRuto", "https://app.president.go.ke/social-media"],
    ["King Abdullah II / 阿卜杜拉二世", "政界 · 中东", "约旦国王账号", "KingAbdullahII"],
    ["Mohamed bin Zayed / 穆罕默德·本·扎耶德", "政界 · 中东", "阿联酋政治人物", "MohamedBinZayed"],
    ["Lawrence Wong / 黄循财", "政界 · 东南亚", "新加坡政治人物，Facebook 页面", "https://www.facebook.com/LawrenceWongST", "https://www.mof.gov.sg/news-resources/newsroom/2025-budget-statement-to-be-delivered-on-tuesday-18-february-2025-at-3-30pm/"],
    ["Anwar Ibrahim / 安瓦尔", "政界 · 东南亚", "马来西亚政治人物", "anwaribrahim"],
    ["Prabowo Subianto / 普拉博沃", "政界 · 东南亚", "印度尼西亚总统活动职位账号", "https://www.instagram.com/presidenrepublikindonesia/"],
    ["Ferdinand Marcos Jr. / 小马科斯", "政界 · 东南亚", "菲律宾政治人物", "bongbongmarcos"],
    ["Hun Manet / 洪玛奈", "政界 · 东南亚", "柬埔寨政治人物", "https://www.facebook.com/dr.hunmanetofcambodia"],
    ["Anutin Charnvirakul / 阿努廷", "政界 · 东南亚", "泰国政治人物", "https://www.facebook.com/nituna1966"],
    ["越南政府信息门户 / Vietnam Government", "政界 · 东南亚", "越南政府及总理活动信息账号", "https://www.facebook.com/thongtinchinhphu", "https://chinhphu.vn/"],
    ["Kao Kim Hourn / 高金洪", "国际组织与央行", "东盟秘书长，东南亚区域事务", "hourn_kao", "https://asean.org/"],
    ["ASEAN / 东盟秘书处", "东盟与东南亚机构", "东盟官方账号", "ASEAN", "https://asean.org/"],
    ["ISEAS – Yusof Ishak Institute / 尤索夫·伊萨东南亚研究所", "东盟与东南亚机构", "新加坡东南亚研究机构", "https://www.facebook.com/iseas.edu.sg", "https://www.iseas.edu.sg/"],
    ["ERIA / 东盟与东亚经济研究院", "东盟与东南亚机构", "东盟与东亚经济政策研究机构", "ERIAorg", "https://www.eria.org/"],
    ["CSIS Indonesia / 印度尼西亚战略与国际研究中心", "东盟与东南亚机构", "印度尼西亚政策研究机构", "csisindonesia", "https://www.csis.or.id/"],
    ["António Guterres / 古特雷斯", "国际组织与央行", "联合国秘书长公共发声账号", "antonioguterres", "https://www.un.org/sg/en/about-secretary-general"],
    ["Kristalina Georgieva / 格奥尔基耶娃", "国际组织与央行", "国际货币基金组织总裁", "KGeorgieva", "https://www.imf.org/en/Social-Hub"],
    ["Christine Lagarde / 拉加德", "国际组织与央行", "欧洲央行行长", "lagarde", "https://www.ecb.europa.eu/services/socialmedia/html/index.en.html"],
    ["Isabel Schnabel / 施纳贝尔", "国际组织与央行", "欧洲央行执行委员会成员", "Isabel_Schnabel", "https://www.ecb.europa.eu/services/socialmedia/html/index.en.html"],
    ["Tedros Adhanom Ghebreyesus / 谭德塞", "国际组织与央行", "世界卫生组织总干事", "DrTedros", "https://www.who.int/news-room/events/detail/2025/09/09/default-calendar/who-at-the-united-nations-general-assembly-2025"],
    ["Paul Krugman / 克鲁格曼", "经济与公共政策", "经济学家，国际贸易与宏观经济", "paulkrugman"],
    ["Joseph Stiglitz / 斯蒂格利茨", "经济与公共政策", "经济学家，公共经济与发展", "JosephEStiglitz"],
    ["Dani Rodrik / 罗德里克", "经济与公共政策", "经济学家，全球化与产业政策", "rodrikdani"],
    ["Thomas Piketty / 皮凯蒂", "经济与公共政策", "经济学家，收入与财富分配", "PikettyLeMonde"],
    ["Bill Gates / 比尔·盖茨", "科技与科研", "科技企业家，全球健康与气候议题", "BillGates"],
    ["Satya Nadella / 纳德拉", "科技与科研", "微软负责人，科技与产业", "satyanadella"],
    ["Sundar Pichai / 皮查伊", "科技与科研", "Alphabet 负责人，科技与 AI", "sundarpichai"],
    ["Tim Cook / 库克", "科技与科研", "苹果负责人，科技与产业", "tim_cook"],
    ["Sam Altman / 奥尔特曼", "科技与科研", "AI 企业家，人工智能产业", "sama"],
    ["Demis Hassabis / 哈萨比斯", "科技与科研", "AI 研究者，科学与人工智能", "demishassabis"],
    ["Andrew Ng / 吴恩达", "科技与科研", "人工智能研究者与教育者", "AndrewYNg"],
    ["Fei-Fei Li / 李飞飞", "科技与科研", "人工智能研究者", "drfeifei"],
    ["Michael Bloomberg / 彭博", "财经与产业", "财经媒体创办人，城市与气候政策", "MikeBloomberg"],
    ["Ray Dalio / 达利欧", "财经与产业", "投资人，宏观经济与市场", "RayDalio"]
  ];
  return rows.map(([title, category, level, account, reference]) => {
    const url = account.startsWith("https://") ? account : `https://x.com/${account}`;
    const platform = url.includes("facebook.com") ? "Facebook" : url.includes("instagram.com") ? "Instagram" : url.includes("youtube.com") ? "YouTube" : url.includes("x.com/") ? "X" : "网站";
    const extras = {
      "Lawrence Wong / 黄循财": [{ label: "YouTube", url: "https://www.youtube.com/@Lawrence_Wong" }, { label: "Instagram", url: "https://www.instagram.com/lawrencewongst/" }],
      "Christine Lagarde / 拉加德": [{ label: "Instagram", url: "https://www.instagram.com/christinelagarde/" }],
      "Tedros Adhanom Ghebreyesus / 谭德塞": [{ label: "Instagram", url: "https://www.instagram.com/drtedros/" }],
      "William Ruto / 鲁托": [{ label: "Instagram", url: "https://www.instagram.com/williamruto/" }]
    };
    return { title, category, level, url, linkText: platform, tags: [platform], description: `${level}的公开信息入口。`,
      actions: [...(extras[title] || []), ...(reference ? [{ label: "官方参考", url: reference }] : [])] };
  });
});
