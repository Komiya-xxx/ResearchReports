// 复制一个条目即可添加一组报告。所有文件路径以网站根目录为起点。
window.reports = [
  {
    title: "颅腔泥样团块的古蛋白质检测",
    field: "考古科学",
    date: "2026-12-16",
    summary: "如何判断古墓遗骸颅腔内的泥样团块是否含有脑组织残留？结合原位影像、对照土样与质谱证据，分别评估组织来源、物种归属和保存情况。",
    keywords: "古脑 古蛋白质组学 LC-MS/MS GFAP NEFL paleoproteomics",
    folder: "ancient-brain",
    image: "figures/zesch-2020-fig15.jpeg",
    imageSize: [1600, 850],
    caption: "颅腔 CT 定位示例 · Zesch 等，2020，图 15，CC BY 4.0",
    source: "https://doi.org/10.1371/journal.pone.0240900.g015",
    primary: [["文献综述","index.html"],["完整操作手册","protocol.html"]],
    chapters: [
      ["原物交接","现场记录、取样与送检","分册/01-原物交接.html"],
      ["自行制样","试剂配制、酶解与脱盐","分册/02-自行制样.html"],
      ["数据复核","质谱验收、搜库与判读","分册/03-数据复核.html"],
      ["工作单","填写、导出与打印","分册/04-工作单.html"]
    ],
    archive: "ancient-brain.zip"
  }
];
