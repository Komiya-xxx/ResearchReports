# 科研报告库

[打开在线目录](https://komiya-xxx.github.io/ResearchReports/)

静态 HTML 站点，使用 GitHub Pages 从 main 分支根目录发布。直接打开 index.html 也可浏览。下载单个专题的 ZIP 并完整解压，可离线阅读。

## 添加专题

1. 在根目录建立新的英文短目录，例如 `study-02/`，放入公开版 HTML 和配套资料。文件引用使用相对路径，遵守大小写。
2. 在 `reports.js` 的数组中复制一项，修改标题、学科、日期、摘要、检索关键词与目录名。primary 填写主报告的标题和相对文件名，chapters 填写分册标题、说明与文件名。无分册时写空数组。image、caption、source 和 archive 可省略。archive 相对网站根目录，报告与图片相对专题目录。
3. 核对内容授权、敏感信息与附件链接。摘要、标题等字段由维护者编辑，使用纯文本。若提供离线包，更新 ZIP 后再提交。推送到 main 后等待 Pages 发布。

## 资料说明

古蛋白质专题为研究方案和方法练习，未在待鉴定标本上完成实测。随附论文、图表与补充材料的作者、来源和许可见原文及各报告图注。首页示例采用 [Zesch 等，2020，图 15](https://doi.org/10.1371/journal.pone.0240900.g015)，[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。参考蛋白序列来自 [UniProt](https://www.uniprot.org/)，登录号见数据复核分册。
