/* GitHub 高星 C++ 学习项目：按 Star 数整理，数据抓取于 2026-12-22 */
const GITHUB_META = {
  title: "GitHub 高星 C++ 学习项目",
  fetchedAt: "2026-12-22",
  note: "Star 数会随时间变化，下面是 2026-12-22 通过 GitHub API 抓取的快照。Star 高只说明关注的人多，不代表适合你的阶段；先看“怎么用”，再决定收藏。",
  intro: "你之前看的是《C Primer Plus》（C 语言）；这里同时收录了《C++ Primer Plus》和《C++ Primer》的配套仓库，注意它们是不同的书。建议从“一本书 + 一个题库 + 一个参考库”开始，不要一次收藏八个。"
};

const GITHUB_REPOS = [
  {
    id: "awesome-cpp",
    rank: 1,
    fullName: "fffaraz/awesome-cpp",
    displayName: "Awesome C++",
    owner: "fffaraz",
    stars: 75028,
    forks: 8390,
    language: "Markdown",
    category: "资源索引",
    url: "https://github.com/fffaraz/awesome-cpp",
    description: "A curated list of awesome C++ (or C) frameworks, libraries, resources, and shiny things.",
    points: [
      "按主题索引 C++ 生态：标准库、框架、AI、并发、数据库、GUI、图形、网络、数学、序列化等。",
      "同时收录软件工具：编译器、调试器、IDE、构建系统、静态分析、代码风格工具。",
      "还有 Resources 区：文章、书籍、编码规范、API 设计、社区。",
      "它不是教程，而是“查资料的地图”：遇到项目需求时知道有哪些库可选。"
    ],
    use: "当你想知道“C++ 能做什么 / 某个方向有什么库 / 我该用什么工具”时，按主题搜索。不要当教材从头读。",
    exam: "适合扩展视野，不适合考前突击；考前优先看语法和算法。",
    tags: ["资源", "库", "工具", "生态地图"]
  },
  {
    id: "leetcode-master",
    rank: 2,
    fullName: "youngyangyang04/leetcode-master",
    displayName: "代码随想录",
    owner: "youngyangyang04",
    stars: 62886,
    forks: 12238,
    language: "Shell",
    category: "算法题库",
    url: "https://github.com/youngyangyang04/leetcode-master",
    description: "《代码随想录》LeetCode 刷题攻略：200 道经典题目刷题顺序、图文题解、视频和思维导图，支持 C++ 等语言。",
    points: [
      "题目按知识脉络排好顺序：数组 → 链表 → 哈希表 → 字符串 → 二叉树 → 回溯 → 贪心 → 动态规划 → 图论。",
      "每个专题有“理论基础 → 实战题目 → 总结复盘”的结构。",
      "题解以 C++ 为主，同时提供 Java/Python/Go/JS 等多语言实现。",
      "强调刷题顺序和复盘，而不是盲目按题号刷。"
    ],
    use: "如果你要练算法，就从数组/链表/哈希表开始，按目录顺序刷；每刷完一个模块看总结。",
    exam: "适合两周内快速补高频算法题；配合你地图里的“二分、区间、贪心、图与环”节点复习。",
    tags: ["算法", "刷题", "LeetCode", "C++主线"]
  },
  {
    id: "cplusplus-things",
    rank: 3,
    fullName: "Light-City/CPlusPlusThings",
    displayName: "C++ 那些事",
    owner: "Light-City",
    stars: 43657,
    forks: 8775,
    language: "C++",
    category: "知识体系",
    url: "https://github.com/Light-City/CPlusPlusThings",
    description: "C++ 那些事：系统化的现代 C++（C++11–23）、GCC STL 源码剖析、并发编程与工程实战指南。",
    points: [
      "覆盖基础与底层机制：const、static、sizeof/内存对齐、virtual/vptr/vtable、宏、指针与引用。",
      "现代 C++：lambda、右值引用、移动语义、Concepts、Ranges、Modules、Coroutines 等。",
      "GCC STL 源码剖析：vector、deque、list、红黑树、hashtable、traits、EBO。",
      "并发与多线程：thread、mutex、条件变量、原子操作、内存模型。",
      "250+ 可独立编译的示例，支持 CMake/Bazel，有在线文档和多语言版本。"
    ],
    use: "当作 C++ 专题手册：学完基础语法后，按“基础 → 现代 C++ → STL → 并发”查漏补缺。",
    exam: "考前重点看基础与底层机制、STL 容器、const/static/虚函数；现代 C++20/23 可先放一放。",
    tags: ["现代C++", "STL源码", "并发", "面试", "专题"]
  },
  {
    id: "interview",
    rank: 4,
    fullName: "huihut/interview",
    displayName: "C/C++ 面试基础知识",
    owner: "huihut",
    stars: 38351,
    forks: 8037,
    language: "C++",
    category: "面试/基础",
    url: "https://github.com/huihut/interview",
    description: "C/C++ 技术面试基础知识总结：语言、程序库、数据结构、算法、系统、网络、链接装载库、面试经验。",
    points: [
      "知识面很广：C/C++、Effective C++、STL、数据结构、算法、操作系统、计算机网络、数据库、设计模式。",
      "语言部分按知识点列出常考问题，如 const、static、指针、引用、继承、多态、虚函数等。",
      "还包括链接与装载库、网络编程、书籍推荐和面试经验。",
      "适合当“检查清单”：看自己哪些问题答不上来。"
    ],
    use: "别从头背。先看目录，挑自己不会的模块；每个问题先自己答，再对照仓库。",
    exam: "适合期中/面试前的查漏补缺，特别是 const、指针、STL、虚函数、操作系统基础。",
    tags: ["面试", "C/C++基础", "操作系统", "网络", "八股"]
  },
  {
    id: "the-algorithms",
    rank: 5,
    fullName: "TheAlgorithms/C-Plus-Plus",
    displayName: "The Algorithms - C++",
    owner: "TheAlgorithms",
    stars: 34993,
    forks: 7936,
    language: "C++",
    category: "算法实现",
    url: "https://github.com/TheAlgorithms/C-Plus-Plus",
    description: "Collection of various algorithms in mathematics, machine learning, computer science and physics implemented in C++ for educational purposes.",
    points: [
      "对算法给出可直接运行的 C++ 实现，覆盖排序、搜索、动态规划、图、数学、数据结构等。",
      "每个实现尽量独立、使用 STL、不需要外部库，适合教学和阅读源码。",
      "通过 CI 在 Windows、macOS、Linux 上用不同编译器测试。",
      "同一问题可能有不同策略/优化的多个实现，适合对比。"
    ],
    use: "学完一个算法后，来这里对照实现；重点看边界和复杂度，不要只复制代码。",
    exam: "适合把“会写”变成“写对”：排序、二分、图遍历、并查集、动态规划等。",
    tags: ["算法", "数据结构", "C++实现", "教学"]
  },
  {
    id: "cpp-primer-practice",
    rank: 6,
    fullName: "applenob/Cpp_Primer_Practice",
    displayName: "C++ Primer 笔记 & 答案",
    owner: "applenob",
    stars: 8807,
    forks: 1982,
    language: "C++",
    category: "书配套",
    url: "https://github.com/applenob/Cpp_Primer_Practice",
    description: "《C++ Primer 中文版（第5版）》学习仓库，包括笔记和课后练习答案。",
    points: [
      "按《C++ Primer》第 1～19 章组织：基础、标准库、类设计者工具、高级主题。",
      "每章有笔记和练习答案。",
      "覆盖顺序容器、泛型算法、关联容器、动态内存、拷贝控制、重载、面向对象、模板等。",
      "适合配合《C++ Primer》逐章学习。"
    ],
    use: "如果你在看《C++ Primer》，每学完一章就对照笔记和练习；不要只看答案。",
    exam: "适合系统复习 C++ 语言和 STL，但内容较深；两周冲刺时优先看第 1～12 章基础与容器。",
    tags: ["C++ Primer", "书配套", "笔记", "答案"]
  },
  {
    id: "cpp-developer-roadmap",
    rank: 7,
    fullName: "salmer/CppDeveloperRoadmap",
    displayName: "C++ Developer Roadmap",
    owner: "salmer",
    stars: 3592,
    forks: 324,
    language: "Python",
    category: "学习路线",
    url: "https://github.com/salmer/CppDeveloperRoadmap",
    description: "The roadmap for learning the C++ programming language for beginners and experienced developers.",
    points: [
      "用路线图回答“先学什么、后学什么、学到什么程度”。",
      "配套文章：学习动机、应用领域、学习方式、书籍、工具、流行库。",
      "提供 Pet-project 想法，强调通过小项目练手。",
      "有中文、英文、俄文、西班牙文版本。"
    ],
    use: "用它的路线图做长期规划；考前可以只看“基础与核心语言”部分，别被整张图吓到。",
    exam: "适合安排两周复习顺序和长期学习计划；不必在考前追完整个路线。",
    tags: ["路线图", "学习方法", "项目", "规划"]
  },
  {
    id: "cpp-primer-plus-6th",
    rank: 8,
    fullName: "ShujiaHuang/Cpp-Primer-Plus-6th",
    displayName: "C++ Primer Plus 第6版",
    owner: "ShujiaHuang",
    stars: 3326,
    forks: 617,
    language: "C++",
    category: "书配套",
    url: "https://github.com/ShujiaHuang/Cpp-Primer-Plus-6th",
    description: "《C++ Primer Plus 第6版（中文版）》原书代码、习题答案和个人笔记。",
    points: [
      "按《C++ Primer Plus 第6版》18 章组织：C++ 基础、类设计者工具、高级主题和标准库。",
      "有原书代码、课后练习答案和章笔记。",
      "覆盖类、继承、动态内存、STL、文件、C++11 新特性等。",
      "注意：这是 C++ Primer Plus，不是 C Primer Plus。"
    ],
    use: "如果你要学《C++ Primer Plus》，可用它对照代码和习题；先自己做，再参考答案。",
    exam: "适合配合教材系统复习；你的期中如果偏 C++ 语法，优先看类、继承、动态内存、STL、文件。",
    tags: ["C++ Primer Plus", "书配套", "答案", "笔记"]
  }
];

const GITHUB_TAKEAWAYS = [
  {
    title: "这些仓库分成 5 类",
    body: "资源索引（awesome-cpp）、算法题库（代码随想录、TheAlgorithms）、知识体系（C++ 那些事、huihut/interview）、书配套（C++ Primer Practice、C++ Primer Plus 6th）、学习路线（CppDeveloperRoadmap）。"
  },
  {
    title: "高星仓库的共同点",
    body: "目录清晰、有阅读顺序、代码可运行、知识点有例子、持续维护、社区活跃。Star 高通常表示“内容被反复验证过”，但不等于适合每个人。"
  },
  {
    title: "最适合期中复习的组合",
    body: "一本教材配套（C++ Primer Plus 6th 或 Cpp_Primer_Practice）+ 一个算法题库（代码随想录）+ 一个查漏清单（huihut/interview）。C++ 那些事留作专题深入。"
  },
  {
    title: "别把收藏当学会",
    body: "Star 高的仓库很容易让人产生“我收藏了 = 我会了”的错觉。选一个仓库，按目录学完 3～5 个模块，比收藏 8 个仓库更有效。"
  },
  {
    title: "书和仓库要对应",
    body: "C Primer Plus 是 C 语言书；C++ Primer 和 C++ Primer Plus 才是 C++ 书。看仓库前先确认它配套的是哪本书、目录是否对得上。"
  }
];

const GITHUB_EXCLUDED = [
  {
    name: "practical-tutorials/project-based-learning",
    stars: 291987,
    reason: "泛语言项目教程索引，不是 C++ 专项；适合以后做项目时找灵感。"
  },
  {
    name: "codecrafters-io/build-your-own-x",
    stars: 570426,
    reason: "泛编程“从零造轮子”索引，包含 C++ 项目但主题很广；不适合作为 C++ 语法主教材。"
  }
];
