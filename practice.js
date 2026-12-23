/* 每个知识点对应的外部练习：洛谷 / 力扣 */
const PRACTICE = {
  basics: [
    { source: "洛谷", title: "P1001 A+B Problem", url: "https://www.luogu.com.cn/problem/P1001", note: "输入输出" },
    { source: "洛谷", title: "P5703 苹果采购", url: "https://www.luogu.com.cn/problem/P5703", note: "基础运算" }
  ],
  array: [
    { source: "洛谷", title: "P5728 旗鼓相当的对手", url: "https://www.luogu.com.cn/problem/P5728", note: "数组统计" },
    { source: "洛谷", title: "P5731 蛇形方阵", url: "https://www.luogu.com.cn/problem/P5731", note: "二维数组" }
  ],
  func: [
    { source: "洛谷", title: "P5735 距离函数", url: "https://www.luogu.com.cn/problem/P5735", note: "函数返回值" },
    { source: "洛谷", title: "P5461 赦免战俘", url: "https://www.luogu.com.cn/problem/P5461", note: "函数 / 递归" }
  ],
  pointer: [
    { source: "力扣", title: "344. 反转字符串", url: "https://leetcode.cn/problems/reverse-string/", note: "双指针" },
    { source: "力扣", title: "977. 有序数组的平方", url: "https://leetcode.cn/problems/squares-of-a-sorted-array/", note: "双指针" }
  ],
  class: [
    { source: "洛谷", title: "P1093 奖学金", url: "https://www.luogu.com.cn/problem/P1093", note: "结构体 / 排序" },
    { source: "洛谷", title: "P1068 分数线划定", url: "https://www.luogu.com.cn/problem/P1068", note: "结构体 / 排序" }
  ],
  vector: [
    { source: "洛谷", title: "P3156 询问学号", url: "https://www.luogu.com.cn/problem/P3156", note: "vector 下标" },
    { source: "洛谷", title: "P3613 寄包柜", url: "https://www.luogu.com.cn/problem/P3613", note: "vector 嵌套" }
  ],
  setmap: [
    { source: "洛谷", title: "P1059 明明的随机数", url: "https://www.luogu.com.cn/problem/P1059", note: "排序 / 去重" },
    { source: "洛谷", title: "P5250 木材仓库", url: "https://www.luogu.com.cn/problem/P5250", note: "set / lower_bound" }
  ],
  hash: [
    { source: "洛谷", title: "P1102 A-B 数对", url: "https://www.luogu.com.cn/problem/P1102", note: "哈希 / map" },
    { source: "洛谷", title: "P3370 字符串哈希", url: "https://www.luogu.com.cn/problem/P3370", note: "字符串哈希" }
  ],
  stack: [
    { source: "洛谷", title: "P1739 表达式括号匹配", url: "https://www.luogu.com.cn/problem/P1739", note: "栈" },
    { source: "洛谷", title: "P1540 机器翻译", url: "https://www.luogu.com.cn/problem/P1540", note: "队列" }
  ],
  sort: [
    { source: "洛谷", title: "P1177 快速排序", url: "https://www.luogu.com.cn/problem/P1177", note: "sort" },
    { source: "洛谷", title: "P2249 查找", url: "https://www.luogu.com.cn/problem/P2249", note: "lower_bound" }
  ],
  number: [
    { source: "洛谷", title: "P3383 线性筛素数", url: "https://www.luogu.com.cn/problem/P3383", note: "线性筛" },
    { source: "洛谷", title: "P1029 最大公约数和最小公倍数", url: "https://www.luogu.com.cn/problem/P1029", note: "gcd / lcm" }
  ],
  prefix: [
    { source: "洛谷", title: "P8218 求区间和", url: "https://www.luogu.com.cn/problem/P8218", note: "前缀和" },
    { source: "洛谷", title: "P2004 领地选择", url: "https://www.luogu.com.cn/problem/P2004", note: "二维前缀和" }
  ],
  seg: [
    { source: "洛谷", title: "P3372 线段树 1", url: "https://www.luogu.com.cn/problem/P3372", note: "线段树" },
    { source: "洛谷", title: "P3379 最近公共祖先", url: "https://www.luogu.com.cn/problem/P3379", note: "倍增 / LCA" }
  ],

  sim: [
    { source: "洛谷", title: "P1042 乒乓球", url: "https://www.luogu.com.cn/problem/P1042", note: "规则模拟" },
    { source: "洛谷", title: "P1563 玩具谜题", url: "https://www.luogu.com.cn/problem/P1563", note: "位置模拟" }
  ],
  greedy: [
    { source: "洛谷", title: "P1090 合并果子", url: "https://www.luogu.com.cn/problem/P1090", note: "贪心 / 优先队列" },
    { source: "洛谷", title: "P1803 线段覆盖", url: "https://www.luogu.com.cn/problem/P1803", note: "区间贪心" }
  ],
  dep: [
    { source: "洛谷", title: "P1113 杂务", url: "https://www.luogu.com.cn/problem/P1113", note: "前置依赖" },
    { source: "洛谷", title: "P4017 最大食物链计数", url: "https://www.luogu.com.cn/problem/P4017", note: "拓扑计数" }
  ],
  interval: [
    { source: "洛谷", title: "P1182 数列分段 Section II", url: "https://www.luogu.com.cn/problem/P1182", note: "二分答案" },
    { source: "洛谷", title: "P2678 跳石头", url: "https://www.luogu.com.cn/problem/P2678", note: "二分答案" }
  ],
  state: [
    { source: "洛谷", title: "P1067 多项式输出", url: "https://www.luogu.com.cn/problem/P1067", note: "分类模拟" },
    { source: "洛谷", title: "P1328 生活大爆炸版石头剪刀布", url: "https://www.luogu.com.cn/problem/P1328", note: "状态 / 规则" }
  ],
  integer: [
    { source: "洛谷", title: "P1601 A+B Problem（高精）", url: "https://www.luogu.com.cn/problem/P1601", note: "高精度加法" },
    { source: "洛谷", title: "P1303 A*B Problem", url: "https://www.luogu.com.cn/problem/P1303", note: "高精度乘法" }
  ],
  graph: [
    { source: "洛谷", title: "P2661 信息传递", url: "https://www.luogu.com.cn/problem/P2661", note: "函数图 / 最小环" },
    { source: "洛谷", title: "P2921 Trick or Treat on the Farm", url: "https://www.luogu.com.cn/problem/P2921", note: "函数图 / 环" }
  ],
  nim: [
    { source: "洛谷", title: "P2197 Nim 游戏", url: "https://www.luogu.com.cn/problem/P2197", note: "Nim" },
    { source: "洛谷", title: "P1247 取火柴游戏", url: "https://www.luogu.com.cn/problem/P1247", note: "Nim 构造" }
  ],
  memory: [
    { source: "力扣", title: "146. LRU 缓存", url: "https://leetcode.cn/problems/lru-cache/", note: "容量 / 资源管理" },
    { source: "力扣", title: "155. 最小栈", url: "https://leetcode.cn/problems/min-stack/", note: "状态维护" }
  ]
};
