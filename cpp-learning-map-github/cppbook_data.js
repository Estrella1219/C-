/* C++ Primer Plus（第6版）速查：按 18 章整理，配套 C++ Primer Plus 6th 公共笔记 */
const CPP_BOOK_META = {
  title: "C++ Primer Plus（第6版）速查",
  author: "Stephen Prata",
  source: "依据 C++ Primer Plus（第6版）18 章目录与 ShujiaHuang/Cpp-Primer-Plus-6th 的公开学习笔记归纳",
  note: "这是《C++ Primer Plus（第6版）》，不是《C Primer Plus》（C 语言书）。它覆盖 C++ 基础、类与对象、继承、动态内存、模板、异常、STL、文件 I/O 和 C++11。",
  intro: "适合系统复习 C++：先看第 2～9 章打基础，第 10～13 章学类与继承，第 14～18 章看复用、异常、STL、文件和现代 C++。每章都能直接去地图对应节点。"
};

const CPP_BOOK_PARTS = [
  { id: "cpp-part-1", title: "第 I 部分 · C++ 基础", chapters: ["cpp1", "cpp2", "cpp3", "cpp4", "cpp5", "cpp6", "cpp7", "cpp8", "cpp9"] },
  { id: "cpp-part-2", title: "第 II 部分 · 类设计者的工具", chapters: ["cpp10", "cpp11", "cpp12", "cpp13"] },
  { id: "cpp-part-3", title: "第 III 部分 · 高级主题与标准库", chapters: ["cpp14", "cpp15", "cpp16", "cpp17", "cpp18"] }
];

const CPP_BOOK_QUICK = [
  { label: "const / static", chapter: "cpp3" },
  { label: "引用", chapter: "cpp8" },
  { label: "指针", chapter: "cpp4" },
  { label: "new / delete", chapter: "cpp9" },
  { label: "类与对象", chapter: "cpp10" },
  { label: "构造 / 析构", chapter: "cpp10" },
  { label: "运算符重载", chapter: "cpp11" },
  { label: "拷贝构造", chapter: "cpp12" },
  { label: "继承 / 多态", chapter: "cpp13" },
  { label: "模板", chapter: "cpp14" },
  { label: "异常", chapter: "cpp15" },
  { label: "STL / vector", chapter: "cpp16" },
  { label: "文件 I/O", chapter: "cpp17" },
  { label: "智能指针", chapter: "cpp18" },
  { label: "lambda", chapter: "cpp18" },
  { label: "移动语义", chapter: "cpp18" },
  { label: "命名空间", chapter: "cpp9" },
  { label: "友元", chapter: "cpp15" }
];

const CPP_BOOK_GITHUB = [
  { label: "C++ Primer Plus 6th 配套", url: "https://github.com/ShujiaHuang/Cpp-Primer-Plus-6th" },
  { label: "C++ 那些事", url: "https://github.com/Light-City/CPlusPlusThings" },
  { label: "代码随想录", url: "https://github.com/youngyangyang04/leetcode-master" },
  { label: "C/C++ 面试基础", url: "https://github.com/huihut/interview" },
  { label: "TheAlgorithms C++", url: "https://github.com/TheAlgorithms/C-Plus-Plus" }
];

const CPP_BOOK_CHAPTERS = [
  {
    id: "cpp1", no: 1, title: "预备知识", priority: false,
    summary: "了解 C++ 的位置：C++ 继承 C 的语法，又加入类、模板、异常和 STL。",
    points: [
      "C++ 与 C 的关系：C++ 兼容大部分 C 语法，但增加了面向对象和泛型编程。",
      "C++ 的四个关键词：封装、继承、多态、泛型。",
      "编译过程：源文件 → 目标文件 → 链接 → 可执行文件。",
      "C++ 标准从 C++98、C++11 发展到 C++14、C++17、C++20。",
      "这本书更偏入门，建议边看边写小例子。"
    ],
    code: String.raw`#include <iostream>
int main() {
    std::cout << "C++";
    return 0;
}`,
    mapNodes: ["basics"]
  },
  {
    id: "cpp2", no: 2, title: "开始学习 C++", priority: false,
    summary: "第一个 C++ 程序：头文件、main、cout 和 using 声明。",
    points: [
      "`#include <iostream>` 引入输入输出流；`main` 是程序入口。",
      "`std::cout <<` 把数据输出到屏幕；`endl` 换行并刷新。",
      "`using namespace std;` 可以省去 std::，大项目中要谨慎使用。",
      "函数必须先声明或定义再调用；main 通常返回 0。",
      "注释用 `//` 或 `/* ... */`。"
    ],
    code: String.raw`#include <iostream>
int main() {
    std::cout << "Hello, C++" << std::endl;
    return 0;
}`,
    mapNodes: ["basics", "func"]
  },
  {
    id: "cpp3", no: 3, title: "处理数据", priority: false,
    summary: "变量、基本类型、const、算术运算和类型转换。",
    points: [
      "整数类型：short、int、long、long long；无符号用 unsigned。",
      "字符类型 char，布尔类型 bool；浮点类型 float、double、long double。",
      "`const` 定义只读常量；优先用 const 而不是宏常量。",
      "整数除法会截断；`%` 只能用于整数。",
      "混合类型运算会自动转换；注意溢出和精度损失。",
      "`sizeof` 可以查看类型或变量占多少字节。"
    ],
    code: String.raw`const int N = 5;
long long x = 1LL * 100000 * 100000;
bool ok = (N > 0);`,
    mapNodes: ["basics"]
  },
  {
    id: "cpp4", no: 4, title: "复合类型", priority: false,
    summary: "数组、C 风格字符串、string、结构体、指针和动态内存。",
    points: [
      "数组是连续内存，下标从 0 开始；越界不会自动检查。",
      "C 风格字符串以 `'\\0'` 结尾；string 自动管理长度。",
      "struct 把不同类型的数据组合在一起；用 `.` 访问成员。",
      "指针保存地址；`*p` 解引用，`&a` 取地址；数组名常退化为首元素指针。",
      "`new` 分配堆内存，`delete` 释放；`new[]` 配 `delete[]`。",
      "`cin >>` 与 `getline` 混用时，注意换行符残留。"
    ],
    code: String.raw`int a[3] = {1, 2, 3};
int* p = a;

std::cout << *(p + 1); // 2`,
    mapNodes: ["array", "pointer", "class"]
  },
  {
    id: "cpp5", no: 5, title: "循环和关系表达式", priority: false,
    summary: "for、while、do while、关系比较、递增递减和循环控制。",
    points: [
      "for 适合计数循环；while 先判断；do while 至少执行一次。",
      "关系表达式的结果是 bool；不要用 `=` 代替 `==`。",
      "`++i` 和 `i++` 对简单变量结果相同，但表达式值和副作用不同。",
      "`break` 跳出当前循环，`continue` 跳过本轮。",
      "字符串比较用 string 的 `==`；C 风格字符串要用 `strcmp`。",
      "C++11 范围 for 可以遍历数组/容器。"
    ],
    code: String.raw`for (int i = 0; i < n; ++i) {
    if (a[i] < 0) continue;
    std::cout << a[i] << ' ';
}`,
    mapNodes: ["basics", "sim"]
  },
  {
    id: "cpp6", no: 6, title: "分支语句和逻辑运算符", shortTitle: "分支与逻辑", priority: false,
    summary: "if/else、逻辑运算、条件运算符、switch 和字符分类。",
    points: [
      "if/else 可以嵌套；逻辑与 `&&`、逻辑或 `||` 有短路求值。",
      "条件运算符 `?:` 适合简单的二选一表达式。",
      "switch 的 case 后要写 break，否则会贯穿执行下一个 case。",
      "`cctype` 中的 `isalpha`、`isdigit`、`isspace` 等用于字符判断。",
      "多分支时，if/else 更灵活，switch 更清晰。"
    ],
    code: String.raw`if (score >= 60) {
    std::cout << "pass";
} else {
    std::cout << "fail";
}`,
    mapNodes: ["basics"]
  },
  {
    id: "cpp7", no: 7, title: "函数——C++ 的编程模块", shortTitle: "函数编程模块", priority: false,
    summary: "函数原型、参数传递、数组参数、递归和函数指针。",
    points: [
      "函数原型告诉编译器返回值、参数类型；定义写具体实现。",
      "默认按值传递；要修改调用者的变量，用引用或指针。",
      "数组作为参数会退化成指针，通常还要传入长度。",
      "递归要有终止条件，并注意调用栈深度。",
      "函数调用时，实参复制给形参；return 把结果带回调用处。",
      "函数可以返回基本类型、结构体、引用或指针；不要返回局部变量的引用/指针。"
    ],
    code: String.raw`#include <iostream>
using namespace std;

int sum(int a[], int n) {
    int result = 0;
    for (int i = 0; i < n; ++i) result += a[i];
    return result;
}

int main() {
    int a[4] = {1, 2, 3, 4};
    cout << sum(a, 4) << '\n';
    return 0;
}`,
    output: String.raw`10`,
    mapNodes: ["func", "pointer", "array"]
  },
  {
    id: "cpp8", no: 8, title: "函数探幽", priority: true,
    summary: "内联函数、引用参数、默认参数、函数重载和函数模板。",
    points: [
      "引用 `int&` 是别名，必须绑定；`const int&` 只读且不复制。",
      "默认参数必须从右往左连续给。",
      "函数重载：同名函数、参数列表不同；返回类型不同不算重载。",
      "函数模板把类型参数化：`template <typename T>`。",
      "C++ 还支持内联函数、`auto` 返回类型推导、lambda（见第 18 章）。"
    ],
    code: String.raw`#include <iostream>
using namespace std;

void swap(int& a, int& b) {
    int t = a; a = b; b = t;
}

template <typename T>
T maxOf(T a, T b) { return a > b ? a : b; }

int main() {
    int a = 1, b = 2;
    swap(a, b);
    cout << a << ' ' << b << '\n'; // 2 1
    cout << maxOf(3, 7) << '\n';   // 7
    return 0;
}`,
    output: String.raw`2 1
7`,
    mapNodes: ["func", "pointer"]
  },
  {
    id: "cpp9", no: 9, title: "内存模型和名称空间", priority: true,
    summary: "存储期、作用域、链接、new/delete 与命名空间。",
    points: [
      "存储期：自动、静态、线程、动态；局部变量默认自动存储。",
      "static 局部变量只初始化一次，生命周期贯穿程序。",
      "extern 用于访问其他文件的外部变量；头文件放声明。",
      "new 在堆上分配，delete 释放；忘记 delete 会内存泄漏。",
      "命名空间用 `namespace` 定义，`std::` 就是标准命名空间。",
      "分离编译时，声明放头文件、定义放源文件。"
    ],
    code: String.raw`namespace math {
    int add(int a, int b) { return a + b; }
}

int* p = new int(10);
delete p;
p = nullptr;`,
    mapNodes: ["pointer", "class", "func"]
  },
  {
    id: "cpp10", no: 10, title: "对象和类", priority: true,
    summary: "类、对象、构造函数、析构函数、this、const 成员和静态成员。",
    points: [
      "类是自定义类型；对象是类的实例。class 默认 private，struct 默认 public。",
      "构造函数负责初始化，析构函数负责清理；构造函数没有返回类型。",
      "成员函数可以在类内定义，也可以在类外定义。",
      "`this` 是当前对象指针；const 成员函数不能修改成员变量。",
      "static 成员属于类，不属于某一个对象。",
      "public 接口 + private 数据就是封装。"
    ],
    code: String.raw`class Student {
public:
    Student(std::string n, int a) : name(n), age(a) {}
    int getAge() const { return age; }
private:
    std::string name;
    int age;
};`,
    mapNodes: ["class"]
  },
  {
    id: "cpp11", no: 11, title: "使用类", priority: true,
    summary: "运算符重载、友元、类型转换和类的接口设计。",
    points: [
      "运算符重载让自定义类型也能用 `+`、`-`、`<<` 等运算符。",
      "友元函数/友元类可以访问 private 成员；但会削弱封装。",
      "重载 `<<` 常用于输出自定义对象。",
      "转换构造函数和转换运算符可以让对象与其它类型互转，注意 explicit。",
      "成员函数和运算符的 const 修饰要设计清楚。"
    ],
    code: String.raw`class Point {
public:
    Point(int x, int y) : x(x), y(y) {}
    Point operator+(const Point& o) const {
        return Point(x + o.x, y + o.y);
    }
private:
    int x, y;
};`,
    mapNodes: ["class", "sort"]
  },
  {
    id: "cpp12", no: 12, title: "类和动态内存分配", priority: true,
    summary: "指针成员、深拷贝、拷贝构造、赋值运算符和析构函数。",
    points: [
      "类里有指针成员时，默认拷贝只复制指针值，可能造成浅拷贝。",
      "需要自己写析构函数、拷贝构造函数、拷贝赋值运算符（Rule of Three）。",
      "深拷贝会为新对象分配独立内存并复制内容。",
      "赋值运算符要考虑自赋值，并释放旧内存。",
      "C++11 还引入移动构造/移动赋值（见第 18 章）。",
      "析构函数中 delete 指针，避免内存泄漏。"
    ],
    code: String.raw`Buffer(const Buffer& other)
    : n(other.n), data(new int[other.n]) {
    std::copy(other.data, other.data + n, data);
}

Buffer& operator=(const Buffer& other) {
    if (this == &other) return *this;
    delete[] data;
    n = other.n;
    data = new int[n];
    std::copy(other.data, other.data + n, data);
    return *this;
}`,
    mapNodes: ["class", "vector"]
  },
  {
    id: "cpp13", no: 13, title: "类继承", priority: true,
    summary: "基类与派生类、虚函数、多态、抽象基类。",
    points: [
      "派生类继承基类的成员；构造函数按基类→派生类顺序执行。",
      "虚函数实现动态绑定；基类指针指向派生类对象时调用派生类版本。",
      "含纯虚函数的类是抽象基类，不能直接创建对象。",
      "基类的析构函数通常要声明为 virtual。",
      "多重继承和虚基类用于菱形继承，但要小心二义性。",
      "`override` 可以显式说明覆盖基类虚函数。"
    ],
    code: String.raw`class Base {
public:
    virtual void show() const { std::cout << "Base"; }
    virtual ~Base() = default;
};

class Derived : public Base {
public:
    void show() const override { std::cout << "Derived"; }
};`,
    mapNodes: ["class"]
  },
  {
    id: "cpp14", no: 14, title: "C++ 中的代码重用", priority: true,
    summary: "包含、私有继承、多重继承和类模板。",
    points: [
      "包含（has-a）把已有类作为成员；继承（is-a）表达是一种关系。",
      "私有继承可以实现“用…实现”，但通常包含更清晰。",
      "多重继承可能带来二义性和菱形继承问题，必要时用 virtual 继承。",
      "类模板把类型参数化，例如 `template <class T> class Stack`。",
      "模板代码通常放在头文件中，方便实例化。",
      "选择复用方式时，优先考虑组合而不是复杂继承。"
    ],
    code: String.raw`template <class T>
class Box {
public:
    void set(const T& v) { value = v; }
    T get() const { return value; }
private:
    T value{};
};`,
    mapNodes: ["class", "vector", "stack"]
  },
  {
    id: "cpp15", no: 15, title: "友元、异常和其他", priority: true,
    summary: "友元、嵌套类、异常处理、RTTI 和类型转换。",
    points: [
      "友元函数/友元类可访问私有成员；嵌套类定义在另一个类内部。",
      "异常处理：throw 抛出，try 捕获，catch 处理。",
      "栈展开过程中，局部对象会析构；这是 RAII 的基础。",
      "异常类通常继承 `std::exception`；捕获时可用基类引用。",
      "RTTI：`typeid`、`dynamic_cast`；还有 `static_cast`、`const_cast`、`reinterpret_cast`。",
      "不要用异常代替正常控制流；析构函数不要抛异常。"
    ],
    code: String.raw`try {
    throw std::runtime_error("bad input");
} catch (const std::exception& e) {
    std::cout << e.what();
}`,
    mapNodes: ["class", "func"]
  },
  {
    id: "cpp16", no: 16, title: "string 类和标准模板库", shortTitle: "string 与 STL", priority: true,
    summary: "string、STL 容器、迭代器、算法、函数对象和 lambda。",
    points: [
      "string 支持拼接、比较、查找、子串、c_str()；`find` 找不到返回 `string::npos`。",
      "判断是否找到要写 `s.find(x) != string::npos`，不要用 `if (s.find(x))`；找到在下标 0 时会被当成假。",
      "`s.substr(pos, len)` 的第二个参数是长度，不是结束下标。",
      "STL 容器：vector、deque、list、set、map、unordered_map 等。",
      "迭代器是容器和算法之间的接口；`begin()`/`end()` 是半开区间。",
      "STL 算法：sort、find、count、for_each、transform 等。",
      "函数对象和 lambda 可以作为算法的自定义操作。",
      "选择容器：随机访问用 vector，频繁中间插入用 list，去重/有序用 set。"
    ],
    code: String.raw`std::vector<int> v{3, 1, 2};
std::sort(v.begin(), v.end());

std::string s = "hello";
s += " C++";
std::cout << s.size();`,
    mapNodes: ["vector", "setmap", "hash", "stack", "sort", "prefix", "seg"]
  },
  {
    id: "cpp17", no: 17, title: "输入、输出和文件", priority: true,
    summary: "iostream、格式化输出、文件流、文本/二进制读写。",
    points: [
      "cin/cout 是标准输入输出流；getline 读一行；ignore 清掉换行。",
      "流有状态位：good/fail/eof/bad；读失败后要 clear。",
      "格式化用 setw、setprecision、fixed 等操纵符。",
      "文件流：ifstream 读、ofstream 写、fstream 读写。",
      "打开文件后检查 `is_open()` 或流对象；用完 close。",
      "二进制读写用 read/write；随机访问用 seekg/seekp/tellg/tellp。"
    ],
    code: String.raw`std::ifstream in("data.txt");
if (!in) {
    std::cerr << "open failed";
    return 1;
}

int x;
in >> x;
in.close();`,
    mapNodes: ["array", "pointer", "vector"]
  },
  {
    id: "cpp18", no: 18, title: "探讨 C++ 新特性", priority: true,
    summary: "C++11 的移动语义、智能指针、lambda、auto、并发等新特性。",
    points: [
      "`auto` 类型推导；范围 for；花括号初始化；`nullptr`；enum class。",
      "右值引用 `T&&`、`std::move`、移动构造/移动赋值。",
      "智能指针：`unique_ptr`、`shared_ptr`、`weak_ptr`。",
      "lambda 表达式：`[捕获](参数) { 函数体 }`。",
      "可变参数模板、并发 thread、future、async 等。",
      "C++11 没有改变 C++ 的基本语法，但让资源管理和泛型代码更安全。"
    ],
    code: String.raw`auto p = std::make_unique<int>(42);
auto add = [](int a, int b) { return a + b; };
std::cout << add(1, 2);`,
    mapNodes: ["pointer", "class", "vector", "stack"]
  }
];
