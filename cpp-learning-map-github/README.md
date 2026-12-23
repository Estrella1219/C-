# C++ 像素学习地图

一个**星露谷风**的 C++ 学习地图：把语法、STL、解题思维、C++ Primer Plus 章节、C Primer Plus 书摘、GitHub 学习资源、错题本和完成证明放在一个静态页面里。

纯 HTML / CSS / JavaScript，不需要后端、数据库、构建工具或安装依赖。

![页面预览](docs/preview.png)

## 功能

- **地图学习**：点击节点打开全屏“冒险手账”，查看要点、代码、推荐题目。
- **C++ Primer Plus 融合地图**：18 章直接作为地图第三分区节点，不是独立页面。
- **C Primer Plus 书摘**：顶部“C 书摘”打开 17 章摘要，带 C/C++ 对照。
- **搜索与筛选**：支持标题、代码、专题、易错点、章节内容搜索；可筛选未掌握、已掌握、语法、工具箱、思维、C++书摘、有错题。
- **外部题目**：每个核心节点推荐 2 道洛谷/力扣题，点击新标签页打开。
- **完成证明**：上传截图、代码文件或直接粘贴代码，提交后获得 20 XP；证明保存在浏览器 IndexedDB。
- **错题本**：节点内记录错题，顶部“错题本”集中查看、搜索、删除、去复习；有错题的节点会显示红色 `!`。
- **进度系统**：等级、XP、完成度、主线任务、成就徽章。
- **GitHub 高星项目**：8 个 C++ 学习仓库，按 stars 排序（2026-12-22 快照），含使用建议和考试建议。
- **代码复制**：代码块右上角一键复制。
- **响应式**：桌面/平板/手机都能看。

## 内容规模

- 地图节点：**40 个**
  - 原有 C++ 语法/工具箱/思维节点：22 个
  - C++ Primer Plus 章节节点：18 个
- C++ Primer Plus：18 章、105 条要点、18 段示例代码
- C Primer Plus：17 章摘要
- 语法深入专题：49 个
- 易错点：55 个
- 本卷练习题：18 道
- 外部推荐题：44 道（洛谷 / 力扣）
- GitHub 学习项目：8 个

## 本地运行

直接双击 `index.html` 即可。

也可以在当前目录启动一个静态服务器：

```bash
python -m http.server 8000
```

然后访问 `http://localhost:8000/`。

不需要 `npm install`，不需要打包。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库。
2. 把本目录下的**全部内容**上传到仓库根目录（`index.html` 必须在根目录）。
3. 进入仓库的 `Settings` → `Pages`。
4. `Build and deployment` 选择 `Deploy from a branch`。
5. 分支选择 `main`，目录选择 `/ (root)`，保存。
6. 等 1～2 分钟，访问：

```text
https://<你的用户名>.github.io/<仓库名>/
```

详细步骤见 [GITHUB上传指南.md](GITHUB上传指南.md)。

## 文件结构

```text
.
├── index.html               页面入口
├── style.css                星露谷风页面样式
├── app.js                   地图、搜索、筛选、进度、错题本、证明上传
├── data.js                  22 个核心节点的内容与连线
├── practice.js              外部题目链接
├── syntax_deep.js           语法深入专题、易错点
├── book_data.js             C Primer Plus 17 章摘要
├── cppbook_data.js          C++ Primer Plus 18 章摘要
├── github_data.js           GitHub 高星 C++ 项目
├── favicon.svg              页面图标
├── docs/
│   ├── preview.png          页面预览
│   ├── C Primer Plus 第6版_精简复习笔记.docx
│   └── C Primer Plus 第6版_精简复习笔记.pdf
├── .gitignore
├── .nojekyll
├── README.md
└── GITHUB上传指南.md
```

## 数据存在哪里

- 学习进度、错题：浏览器 `localStorage`
- 完成证明（图片/代码）：浏览器 `IndexedDB`
- 节点、章节、题目、GitHub 项目：静态 JS 数据文件

网站没有后端，所以：

- 换浏览器/换设备不会同步
- 清除浏览器数据会丢失进度和证明
- 上传证明不会发送到服务器
- 不能做账号、排行榜、老师后台
- GitHub / 洛谷 / 力扣都是外部链接

## 修改内容

- 改核心节点、代码、题目：`data.js`
- 改外部题目：`practice.js`
- 改语法专题和易错点：`syntax_deep.js`
- 改 C Primer Plus 章节：`book_data.js`
- 改 C++ Primer Plus 章节：`cppbook_data.js`
- 改 GitHub 推荐项目：`github_data.js`
- 改样式：`style.css`
- 改交互逻辑：`app.js`

地图坐标使用 `1200 × 1200` 的坐标系，节点 `x`、`y` 是中心点。新增 C++ Primer Plus 章节时，`app.js` 会自动把 `cppbook_data.js` 的 18 章转成地图节点。

## 内容说明

- 《C Primer Plus（第6版）》是 **C 语言**书。
- 《C++ Primer Plus（第6版）》才是 **C++** 书。网站里已分别标注。
- C++ Primer Plus 章节参考了公开仓库 [ShujiaHuang/Cpp-Primer-Plus-6th](https://github.com/ShujiaHuang/Cpp-Primer-Plus-6th) 的章节结构，并结合 C++ 知识点重新整理。
- GitHub 榜单中的 Star/Forks 数来自 GitHub API，抓取时间为 **2026-12-22**，之后会变化。
- 书摘是对知识点的归纳，不是原书全文；相关书籍/仓库版权归原作者和出版社所有，仅供个人学习使用。
- 本项目不包含原书 PDF。

## License

本仓库暂未声明开源许可证。代码可自由用于个人学习；如果公开发布或用于其他用途，请自行确认书籍摘录、第三方链接和内容的授权范围。
