/* 数据：节点、连线、示例代码与题目 */
const NODES = [
  {
    id: "basics", zone: "syntax", kind: "syntax", icon: "01",
    title: "基础语法", sub: "输入输出 / 判断 / 循环",
    x: 140, y: 90,
    desc: "所有算法的地基。先学会读入、输出、if 判断、for 循环，以及从 1 开始的下标。",
    points: ["cin >> x / cout << x", "for / while / if", "数组下标从 0 或 1 开始，要统一", "ios 加速只在大量输入时需要考虑"],
    code: String.raw`int n;
cin >> n;

for (int i = 1; i <= n; ++i) {
    int x;
    cin >> x;
    if (x % 2 == 0) {
        cout << x << ' ';
    }
}`
  },
  {
    id: "array", zone: "syntax", kind: "syntax", icon: "[]",
    title: "数组与字符串", sub: "下标 / string",
    x: 360, y: 90,
    desc: "数组把同类型的数据排成一排；string 是字符数组的高级封装。",
    points: ["数组是一段连续内存，用下标访问", "字符串可以直接 cin / cout", "s.size() 返回长度", "字符串下标从 0 到 size()-1"],
    code: String.raw`int a[105];
for (int i = 1; i <= n; ++i) {
    cin >> a[i];
}

string s;
cin >> s;
cout << s.size() << '\n';
cout << s[0] << '\n';`
  },
  {
    id: "func", zone: "syntax", kind: "syntax", icon: "fn",
    title: "函数与引用", sub: "参数 / 返回值 / const",
    x: 580, y: 90,
    desc: "函数把一段逻辑拆出来；引用让函数直接修改外面的变量，const 引用只读且不复制。",
    points: ["int f(int x) 返回值", "void f(int& x) 引用，能改外面", "const string& s 只读引用", "函数名不能和变量重名"],
    code: String.raw`#include <iostream>
#include <string>
using namespace std;

int add(int a, int b) {
    return a + b;
}

void addOne(int& x) {
    ++x;
}

void print(const string& s) {
    cout << s << '\n';
}

int main() {
    cout << add(2, 3) << '\n';
    int n = 1;
    addOne(n);
    cout << n << '\n';
    print("hello");
    return 0;
}`,
    output: String.raw`5
2
hello`
  },
  {
    id: "pointer", zone: "syntax", kind: "syntax", icon: "p*",
    title: "指针", sub: "地址 / 解引用",
    x: 140, y: 220,
    desc: "指针是存地址的变量。p 存的是地址，*p 才是那个地址里的值。",
    points: ["&a 取地址", "*p 解引用", "p = &b 改指向", "*p = 20 改值", "不要解引用空指针/野指针"],
    code: String.raw`int a = 10;
int b = 30;
int* p = &a;

*p = 20;      // a 变成 20
p = &b;       // p 改指向 b
cout << *p;   // 30`
  },
  {
    id: "class", zone: "syntax", kind: "syntax", icon: "C++",
    title: "类与对象", sub: "封装 / 构造 / 成员",
    x: 360, y: 220,
    desc: "类是一种自定义类型，对象是它的实例。private 数据，public 接口，构造函数负责初始化。",
    points: ["类 = 数据 + 行为", "构造函数名 = 类名，没有返回类型", "private 成员只能由成员函数访问", "类比对象更抽象"],
    code: String.raw`class Student {
public:
    Student(string n, int a)
        : name(n), age(a) {}

    int getAge() const {
        return age;
    }

private:
    string name;
    int age;
};`
  },
  {
    id: "vector", zone: "syntax", kind: "toolbox", icon: "vec",
    title: "vector", sub: "动态数组",
    x: 580, y: 220,
    desc: "可以自动变长的数组，支持下标、尾部插入、排序和范围 for。",
    points: ["vector<int> v(n) 分配 n 个元素", "push_back / pop_back", "size / empty", "sort(v.begin(), v.end())"],
    code: String.raw`vector<int> v(n, 0);

v.push_back(5);
v[0] = 1;

sort(v.begin(), v.end());
for (int x : v) {
    cout << x << ' ';
}`
  },
  {
    id: "setmap", zone: "syntax", kind: "toolbox", icon: "set",
    title: "set / map", sub: "有序、去重、查找",
    x: 140, y: 350,
    desc: "set 自动升序和去重；map 是按键排序的键值表。它们都不能用下标遍历。",
    points: ["set<int> 自动去重", "insert / count / find / erase", "set 不能用 s[0]", "map 的 key 会自动排序"],
    code: String.raw`set<int> s;
s.insert(3);
s.insert(3);      // 重复，自动忽略
cout << s.count(3);

map<string, int> mp;
mp["apple"] = 2;

for (auto& p : mp) {
    cout << p.first << ' ' << p.second;
}`
  },
  {
    id: "hash", zone: "syntax", kind: "toolbox", icon: "#",
    title: "哈希表", sub: "哈希映射 / 集合",
    x: 360, y: 350,
    desc: "哈希表用 key 直接找值，平均 O(1)。它不保证遍历顺序。",
    points: ["unordered_map<K,V> 统计频率", "count / find 判断存在", "mp[key] 不存在会插入", "unordered_set 去重"],
    code: String.raw`unordered_map<int, int> cnt;

for (int x : a) {
    cnt[x]++;
}

if (cnt.find(5) != cnt.end()) {
    cout << cnt[5];
}`
  },
  {
    id: "stack", zone: "syntax", kind: "toolbox", icon: "stk",
    title: "栈 / 队列 / 堆", sub: "push / top / pop",
    x: 580, y: 350,
    desc: "栈是后进先出，队列是先进先出，优先队列默认是大根堆。",
    points: ["stack: push / top / pop", "queue: push / front / pop", "priority_queue: push / top / pop", "它们都不能用范围 for 遍历"],
    code: String.raw`stack<int> st;
st.push(1);
st.top();
st.pop();

queue<int> q;
q.push(1);
q.front();
q.pop();

priority_queue<int> pq;
pq.push(1);
cout << pq.top();`
  },
  {
    id: "sort", zone: "syntax", kind: "toolbox", icon: "srt",
    title: "排序 / 二分 / 去重", sub: "sort / lower_bound",
    x: 140, y: 480,
    desc: "sort 排序；unique 去相邻重复；lower_bound 在有序数组中二分。",
    points: ["sort 前 lower_bound 必须有序", "unique 前必须 sort", "unique 返回新末尾", "下标 = lower_bound - begin"],
    code: String.raw`sort(v.begin(), v.end());

v.erase(unique(v.begin(), v.end()),
        v.end());

int pos = lower_bound(
    v.begin(), v.end(), x
) - v.begin();`
  },
  {
    id: "number", zone: "syntax", kind: "toolbox", icon: "gcd",
    title: "数论 / 筛选", sub: "gcd / 线性筛",
    x: 360, y: 480,
    desc: "数论题常见 gcd、lcm、质数筛、phi、mu、容斥。线性筛让每个数被标记一次。",
    points: ["gcd(a,b) / lcm(a,b)", "phi / mu 是积性函数", "线性筛 O(n)", "容斥：加减交替"],
    code: String.raw`int g = gcd(a, b);

vector<int> primes;
for (int i = 2; i <= n; ++i) {
    if (!comp[i]) primes.push_back(i);

    for (int p : primes) {
        if (1LL * i * p > n) break;
        comp[i * p] = true;
        if (i % p == 0) break;
    }
}`
  },
  {
    id: "prefix", zone: "syntax", kind: "toolbox", icon: "pre",
    title: "前缀和 / 异或", sub: "区间查询",
    x: 580, y: 480,
    desc: "前缀数组把区间查询变成 O(1)。加法前缀用于求和，异或前缀用于异或和。",
    points: ["pre[i] = pre[i-1] + a[i]", "sum(l,r) = pre[r] - pre[l-1]", "px[i] = px[i-1] ^ a[i]", "xor(l,r) = px[r] ^ px[l-1]"],
    code: String.raw`for (int i = 1; i <= n; ++i) {
    pre[i] = pre[i - 1] + a[i];
    px[i] = px[i - 1] ^ a[i];
}

int sum = pre[r] - pre[l - 1];
int xr = px[r] ^ px[l - 1];`
  },
  {
    id: "seg", zone: "syntax", kind: "toolbox", icon: "seg",
    title: "线段树 / 倍增", sub: "区间与跳跃",
    x: 360, y: 610,
    desc: "线段树维护区间信息；倍增用二进制拆步长，常用于第 k 个祖先、LCA 和函数图跳跃。",
    points: ["线段树: build / update / query", "lazy 下传", "up[k][v] 表示 2^k 步后", "up 数组大小 LOG x (n+1)"],
    code: String.raw`vector<vector<int>> up(
    LOG, vector<int>(n + 1)
);

up[0][v] = parent[v];

for (int k = 1; k < LOG; ++k) {
    up[k][v] =
        up[k - 1][up[k - 1][v]];
}`
  },

  {
    id: "sim", zone: "think", kind: "think", icon: "sim",
    title: "模拟", sub: "P01 / P05 / P06 / P08",
    x: 850, y: 90,
    desc: "模拟就是把题目规则原样翻译成代码。关键不是算法，而是状态定义清楚、循环顺序、边界。",
    points: ["先列出对象和状态", "明确每一步发生什么", "注意时间顺序和队列", "复杂模拟先写框架再补细节"],
    code: String.raw`queue<int> q;
for (int i = 1; i <= n; ++i) {
    q.push(i);
}

while (!q.empty()) {
    int u = q.front();
    q.pop();

    // 处理一个时间片
    if (/* 未完成 */ true) {
        q.push(u);
    }
}`,
    problems: [
      {
        title: "时间片轮转",
        text: "有 n 个任务，每个任务需要 ti 时间。时间片为 q，每次取队头执行 min(q, 剩余时间)，未完成则回到队尾。输出完成顺序。",
        hint: "用 queue 保存任务，每个任务记录剩余时间；注意时间片不足时不要提前回队尾。"
      },
      {
        title: "多 CPU 调度",
        text: "有 m 个 CPU，n 个任务按顺序到达，每个任务有耗时。求每个 CPU 最终完成的任务数。",
        hint: "维护每个 CPU 的空闲时间；新任务到达时，选择空闲时间最早、编号最小的 CPU。"
      }
    ]
  },
  {
    id: "greedy", zone: "think", kind: "think", icon: "grd",
    title: "贪心", sub: "P01 / P07",
    x: 1050, y: 90,
    desc: "每一步选当前看起来最好的。关键是找到一个排序/选择标准，并能说明它不会让答案变差。",
    points: ["按右端点排序", "交换论证", "有平局时按题目继续比较", "区间问题常按结束时间贪心"],
    code: String.raw`sort(v.begin(), v.end(),
     [](auto& x, auto& y) {
         return x.second < y.second;
     });

int last = -1, ans = 0;
for (auto& seg : v) {
    if (seg.first >= last) {
        last = seg.second;
        ++ans;
    }
}`,
    problems: [
      {
        title: "最多不相交区间",
        text: "给出若干闭区间 [l,r]，选择尽量多的区间，使它们两两不重叠。",
        hint: "按右端点从小到大排序，能用就选。"
      },
      {
        title: "最少区间覆盖",
        text: "给定目标线段 [L,R] 和若干区间，求最少用多少个区间覆盖目标。",
        hint: "按左端点排序，每次在能接上的区间里选右端点最远的。"
      }
    ]
  },
  {
    id: "dep", zone: "think", kind: "think", icon: "dep",
    title: "前缀依赖", sub: "P01 / 拓扑",
    x: 850, y: 220,
    desc: "一个操作要在另一个操作之后完成。b_i < i 时天然无环；用 need 计数，归零就能做。",
    points: ["need[i] 统计前置数量", "can[i] = need[i] == 0", "完成 i 后解锁 b_i", "b_i=0 不代表 i 一定能做"],
    code: String.raw`for (int i = 1; i <= m; ++i) {
    if (b[i] != 0) {
        need[b[i]]++;
    }
}

// 选完 i 后
if (b[i] != 0) {
    need[b[i]]--;
    if (need[b[i]] == 0) {
        can[b[i]] = true;
    }
}`,
    problems: [
      {
        title: "摘水果",
        text: "两棵树各有 n 个果子，给出美味度和前置 b_i。每次各摘一个苹果和梨，按异或值、苹果美味度、苹果编号、梨编号依次最大化。",
        hint: "need 计数维护可摘集合；每轮枚举可摘的苹果和梨，按四级优先级比较。"
      },
      {
        title: "课程表",
        text: "有 n 门课和若干先修关系。每次输出当前可以修的课程编号最小的一个。",
        hint: "拓扑排序 + 小根堆。"
      }
    ]
  },
  {
    id: "interval", zone: "think", kind: "think", icon: "int",
    title: "二分与区间", sub: "P04 / P07",
    x: 1050, y: 220,
    desc: "当答案具有单调性时，不在答案上枚举，而是二分答案；区间问题常先排序或离散化。",
    points: ["二分前先确认单调性", "lower_bound 返回迭代器", "区间可按左/右端点排序", "带权区间用 DP + 二分"],
    code: String.raw`sort(v.begin(), v.end());

int l = 0, r = 1e9;
while (l + 1 < r) {
    int mid = l + (r - l) / 2;
    if (check(mid)) r = mid;
    else l = mid;
}
cout << r;`,
    problems: [
      {
        title: "二分答案",
        text: "把 n 个物品分成 m 段，使最大段和最小。",
        hint: "二分答案 mid，check 能否用不超过 m 段使每段和 <= mid。"
      },
      {
        title: "区间覆盖",
        text: "给出 n 个区间，问最少多少个能覆盖 [1,m]。",
        hint: "按左端点排序，维护当前最远覆盖位置。"
      }
    ]
  },
  {
    id: "state", zone: "think", kind: "think", icon: "st",
    title: "状态机", sub: "P06 / 资源分配",
    x: 850, y: 350,
    desc: "复杂模拟里，每个对象可以处在不同状态。先定义状态和转移，再按事件推进。",
    points: ["对象状态: 0/1/2...", "事件触发状态转移", "资源用数组计数", "多 CPU / 轮转用队列"],
    code: String.raw`queue<int> q;
vector<int> state(n + 1, 0);

while (!q.empty()) {
    int u = q.front();
    q.pop();

    if (state[u] == 0) {
        state[u] = 1;
        q.push(u);
    }
}`,
    problems: [
      {
        title: "A/B/C 三类资源",
        text: "有 A、B、C 三类资源，每类有多个槽位。任务按规则申请/释放，模拟所有事件。",
        hint: "把资源数量和任务状态都数组化；每次只改变一个对象的状态。"
      },
      {
        title: "多 CPU 时间片",
        text: "m 个 CPU，n 个任务。每个时间片选择当前可运行的进程，按轮转规则执行。",
        hint: "CPU 状态和就绪队列分开；注意同一时刻多个事件的处理顺序。"
      }
    ]
  },
  {
    id: "integer", zone: "think", kind: "think", icon: "num",
    title: "整数运算", sub: "P09 / 避免浮点误差",
    x: 1050, y: 350,
    desc: "需要精确相等、比例、分数时，永远优先用整数。分数约分，比较交叉相乘，大乘积用 __int128。",
    points: ["不要用 double 判断相等", "分数用 gcd 约分", "a/b ? c/d 用 a*d ? c*b", "大乘积用 __int128"],
    code: String.raw`long long g = gcd(num, den);
num /= g;
den /= g;

// 比较 num/den 与 x/y
// 不要用 num/den > x/y
// 用 num * y > x * den`
    ,
    problems: [
      {
        title: "小数化分数",
        text: "输入 0.32(692307) 这样的纯小数，输出最简分数。",
        hint: "a=不循环位数，b=循环节长度；分子=不循环部分*(10^b-1)+循环节，分母=(10^b-1)*10^a。"
      },
      {
        title: "两人喝果汁",
        text: "给出若干分数比例，要求精确比较、相加或输出最简结果。",
        hint: "通分、约分；可以用 long long + gcd；防止中间乘积溢出。"
      }
    ]
  },
  {
    id: "graph", zone: "think", kind: "think", icon: "G",
    title: "图与环", sub: "P10 / 置换环 / 函数图",
    x: 850, y: 480,
    desc: "置换是一个一一映射，函数图每个点只有一条出边。找环和计算环长是基础操作。",
    points: ["置换环用 vis 数组", "函数图可以入度拓扑删点", "DFS 三色标记找环", "每个点一条出边"],
    code: String.raw`vector<int> vis(n + 1, 0);

for (int i = 1; i <= n; ++i) {
    if (vis[i]) continue;

    int v = i;
    while (!vis[v]) {
        vis[v] = 1;
        v = p[v];
    }
}`,
    problems: [
      {
        title: "置换环",
        text: "给定排列 p[1..n]，求环的个数和每个环的长度。",
        hint: "从每个未访问点出发，沿 p 走，直到回到已访问点。"
      },
      {
        title: "函数图找环",
        text: "每个点有唯一出边，求所有环及每个点是否在环上。",
        hint: "入度拓扑删点，剩下的点就是环；或者 DFS 三色标记。"
      }
    ]
  },
  {
    id: "nim", zone: "think", kind: "think", icon: "xor",
    title: "博弈 / Nim", sub: "P07 / 异或",
    x: 1050, y: 480,
    desc: "普通 Nim 的 SG 是各堆大小的异或；阶梯 Nim 只看奇数级台阶上的数量。",
    points: ["x ^ x = 0", "异或为 0 是必败态", "阶梯 Nim: 奇数级异或", "先手胜 iff SG != 0"],
    code: String.raw`int sg = 0;

for (int i = 1; i <= n; ++i) {
    sg ^= a[i];
}

// 阶梯 Nim：只看奇数编号台阶
// for (int i = 1; i <= n; i += 2) sg ^= a[i];`
    ,
    problems: [
      {
        title: "普通 Nim",
        text: "有 n 堆石子，每次选一堆取走任意多个，不能取的人输。判断先手胜负。",
        hint: "把所有堆大小异或起来，非 0 先手胜。"
      },
      {
        title: "阶梯 Nim",
        text: "硬币在编号 1..n 的台阶上，每次把一枚硬币从第 i 级移到第 i-1 级，不能移的输。",
        hint: "只看奇数级台阶上的硬币数，异或非 0 先手胜。"
      }
    ]
  },
  {
    id: "memory", zone: "think", kind: "think", icon: "mem",
    title: "内存分配", sub: "P05 / 最佳适应 / 环",
    x: 850, y: 610,
    desc: "模拟内存分配时，用有序结构维护空闲块。最佳适应就是找最小的够用块；环用取模处理。",
    points: ["空闲块按长度排序", "lower_bound 找最小够用", "释放时合并相邻块", "环形下标用 % n"],
    code: String.raw`// (空闲块长度, 起始地址)
set<pair<int, int>> free;

auto it = free.lower_bound({need, -1});

// 找到后分配，剩余部分放回
// 释放时和左右相邻空闲块合并`
    ,
    problems: [
      {
        title: "最佳适应分配",
        text: "有若干空闲内存块和请求序列，每次选长度最小的足够块，输出分配地址。",
        hint: "按 (长度, 地址) 排序，lower_bound({need, -1})；分割后的剩余块放回。"
      },
      {
        title: "环形缓冲区",
        text: "容量为 n 的环形缓冲区，读写指针循环移动，模拟入队和出队。",
        hint: "用 (head + size) % n 计算位置；注意临界状态。"
      }
    ]
  }
];

/* 连线：["from", "to"]，只表示“相关/前置”，不是严格依赖 */
const EDGES = [
  ["basics", "array"], ["basics", "func"], ["basics", "pointer"],
  ["array", "pointer"], ["array", "vector"], ["array", "sort"],
  ["func", "class"], ["func", "pointer"],
  ["pointer", "class"], ["pointer", "vector"],
  ["class", "vector"],
  ["vector", "setmap"], ["vector", "hash"], ["vector", "stack"],
  ["setmap", "hash"], ["setmap", "sort"], ["setmap", "stack"],
  ["hash", "stack"],
  ["stack", "seg"],
  ["sort", "number"], ["sort", "prefix"],
  ["number", "prefix"], ["number", "seg"],
  ["prefix", "seg"],
  ["sim", "greedy"], ["sim", "state"], ["sim", "memory"],
  ["dep", "greedy"], ["greedy", "interval"],
  ["interval", "state"], ["state", "memory"],
  ["integer", "dep"], ["graph", "nim"], ["graph", "state"],
  ["sort", "interval"], ["setmap", "memory"], ["number", "nim"],
  ["seg", "interval"], ["stack", "state"], ["vector", "memory"]
];
