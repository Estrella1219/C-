/* 语法模块的深入复习：更多要点、专题讲解、常见错误 */
const SYNTAX_DEEP = {
  basics: {
    morePoints: [
      "int 通常是 32 位，long long 至少 64 位；乘法前先转 1LL。",
      "整数除法 / 会截断小数，% 是取余；优先级上 * / % 高于 + -。",
      "if (x = 1) 是赋值，if (x == 1) 才是比较。",
      "for 适合次数明确，while 适合条件控制，do...while 至少执行一次。",
      "break 只跳出当前一层循环，continue 跳过本轮。",
      "用 getline 读整行时，前面如果 `cin >>` 过，要先 `cin.ignore()`。"
    ],
    deep: [
      {
        title: "整数类型与溢出",
        body: "int 一般能存到约 2.1×10^9，两个 int 相乘很容易溢出。先把其中一个乘数转成 long long，再相乘。",
        file: "overflow.cpp",
        code: String.raw`int a = 100000;
int b = 100000;

long long bad = a * b;        // 错：先按 int 乘，已经溢出
long long ok  = 1LL * a * b;  // 对：先转 long long`
      },
      {
        title: "输入输出与整行读取",
        body: "cin 会自动跳过空格和换行，适合读数字、单词；getline 读一整行。混用时注意先把残留换行吃掉。",
        file: "io.cpp",
        code: String.raw`int n;
cin >> n;

string line;
cin.ignore();        // 吃掉 n 后面的换行
getline(cin, line);

cout << line << '\n';`
      },
      {
        title: "判断、循环与边界",
        body: "for 的三段式分别是初始化、条件、更新；break 只跳出当前循环，continue 只跳过本轮。建议下标统一从 0 或从 1 开始，不要混用。",
        file: "loop.cpp",
        code: String.raw`for (int i = 1; i <= n; ++i) {
    if (i % 2 == 0) continue; // 跳过偶数
    if (i > 10) break;        // 只跳出当前循环
    cout << i << ' ';
}`
      }
    ],
    pitfalls: [
      { title: "赋值写成比较", wrong: "if (x = 1)", right: "if (x == 1)", why: "单个等号是赋值，表达式结果通常为真；比较要用两个等号。" },
      { title: "int 乘法先溢出", wrong: "long long c = a * b;", right: "long long c = 1LL * a * b;", why: "右侧先按 int 计算，再赋给 long long；必须先把一个操作数转成 long long。" },
      { title: "getline 读到空行", wrong: "cin >> n; getline(cin, s);", right: "cin >> n; cin.ignore(); getline(cin, s);", why: "cin >> 留下的换行会让 getline 立刻读到空行。" },
      { title: "break / continue 用反", wrong: "if (i > 10) continue;", right: "if (i > 10) break;", why: "continue 只跳过本轮，不是结束循环。" }
    ]
  },

  array: {
    morePoints: [
      "数组长度必须是编译期常量；动态长度用 vector。",
      "n 个元素的下标是 0 到 n-1；越界不会自动报错。",
      "二维数组 `a[i][j]`：i 是行，j 是列；局部数组不会自动清零。",
      "`sizeof(a)` 只在数组变量本身有效；数组传进函数后会退化成指针。",
      "string 支持 size、find、substr、getline；`find` 找不到返回 `string::npos`。",
      "`s.find(x)` 返回子串第一次出现的下标；不要直接用 `if (s.find(x))` 判断是否找到。",
      "`s.substr(pos, len)` 的第二个参数是长度，不是结束下标。",
      "`s[i]` 是 char，`s[i] - '0'` 可以把数字字符转成整数。"
    ],
    deep: [
      {
        title: "一维、二维与初始化",
        body: "局部数组的值是未定义的，想从 0 开始就写 `= {}`。二维数组按行存储，访问时先想清楚行列含义。",
        file: "array2d.cpp",
        code: String.raw`int a[3][4] = {};

for (int i = 0; i < 3; ++i) {
    for (int j = 0; j < 4; ++j) {
        cin >> a[i][j];
    }
}`
      },
      {
        title: "字符串常用操作",
        body: "`s.size()` 是字符数；`s.find(x)` 返回子串第一次出现的下标（从 0 开始），找不到返回 `string::npos`。判断是否找到要写 `!= string::npos`，不要写 `if (s.find(x))`，因为找到在下标 0 时返回值是 0，会被当成假。`s.substr(pos, len)` 从 pos 开始取 len 个字符，第二个参数是长度，不是结束下标。",
        file: "string_ops.cpp",
        code: String.raw`string s = "hello world";

cout << s.size() << '\n';         // 11
cout << s.find("world") << '\n';  // 6
cout << s.substr(0, 5) << '\n';   // hello

// 找不到时返回 string::npos
if (s.find("xyz") == string::npos) {
    cout << "not found\n";
}`
      },
      {
        title: "字符与数字",
        body: "字符 '0' 到 '9' 在 ASCII 里连续。遍历字符串时，用 `c - '0'` 得到数字，用 `'0' + d` 把数字变回字符。",
        file: "char_digit.cpp",
        code: String.raw`string s = "123";
int x = 0;

for (char c : s) {
    x = x * 10 + (c - '0');
}

char d = char('0' + 7); // '7'`
      }
    ],
    pitfalls: [
      { title: "下标多走一位", wrong: "for (int i = 1; i <= n; ++i) cout << a[i];", right: "// a[0..n-1] 时用 i < n", why: "如果数组是 a[n]，合法下标是 0 到 n-1；从 1 开始循环会越界。" },
      { title: "数组传进函数后 sizeof 变小", wrong: "void f(int a[]) { cout << sizeof(a); }", right: "void f(int a[], int n) { /* 用 n */ }", why: "数组参数会退化成指针，sizeof 得到的是指针大小，不是整个数组。" },
      { title: "局部数组没清零", wrong: "int a[5]; cout << a[0];", right: "int a[5] = {}; cout << a[0];", why: "局部数组默认值不确定，必须显式初始化。" },
      { title: "修改字符串字面量", wrong: "char* s = \"abc\"; s[0] = 'x';", right: "char s[] = \"abc\"; s[0] = 'x';", why: "字符串字面量通常在只读区；要改就复制到字符数组或 string。" },
      { title: "用 find 返回值直接判断", wrong: "if (s.find(\"hello\")) { ... }", right: "if (s.find(\"hello\") != string::npos) { ... }", why: "找到且在下标 0 时 find 返回 0，会被当成假；必须和 npos 比较。" },
      { title: "substr 的第二个参数是长度", wrong: "s.substr(0, 5)  // 想取下标 0..5", right: "s.substr(0, 6)  // 取 6 个字符", why: "substr(pos, len) 的 len 是数量，不是结束下标。" }
    ]
  },

  func: {
    morePoints: [
      "函数三件套：声明（原型）告诉编译器“长什么样”，定义写具体实现，调用让函数真正执行。",
      "调用函数时，实参把值复制给形参；函数执行到 return 才把结果带回调用处。",
      "函数内部的局部变量只在本次调用期间存在，函数结束就销毁。",
      "值传递会复制一份实参；函数里改形参不会影响外面。",
      "引用传递 `int&` 是别名，可以直接改外面；`const int&` 只读且不复制。",
      "函数重载：函数名相同，参数列表不同；返回类型不同不算重载。",
      "默认参数必须从右往左给，调用时不能跳过中间的默认参数。",
      "递归先写终止条件，再拆成更小的子问题；注意递归深度。",
      "不要返回局部变量的引用或指针；函数结束它们就销毁了。"
    ],
    deep: [
      {
        title: "最小函数：从 main 开始看",
        body: "先看懂一次函数调用：main 从 x、y 开始，调用 add(x, y)；进入 add 后，a 复制到 2，b 复制到 3，算出 s=5，return 5；回到 main，z 接到 5，最后打印 5。函数结束后，add 里的 a、b、s 都销毁。",
        file: "min_function.cpp",
        code: String.raw`#include <iostream>
using namespace std;

int add(int a, int b) {
    int s = a + b;
    return s;
}

int main() {
    int x = 2, y = 3;
    int z = add(x, y);
    cout << z << '\n';
    return 0;
}`,
        output: String.raw`5`
      },
      {
        title: "值传递、引用传递、const 引用",
        body: "值传递像把一张纸条复印给函数；函数改复印件，原件不变。引用传递是给原变量起外号；函数改外号，原变量也变。const 引用只读，适合传大对象，避免复制。",
        file: "pass_by.cpp",
        code: String.raw`#include <iostream>
#include <string>
using namespace std;

void addOne(int x) { ++x; }
void addOneRef(int& x) { ++x; }
void print(const string& s) { cout << s << '\n'; }

int main() {
    int a = 1;
    addOne(a);
    cout << a << '\n';      // 1

    addOneRef(a);
    cout << a << '\n';      // 2

    print("hello");
    return 0;
}`,
        output: String.raw`1
2
hello`
      },
      {
        title: "重载与默认参数",
        body: "重载看参数列表，不看返回值。默认参数只能从最右边开始连续给；调用 addOne(3) 时 b 自动取 1。",
        file: "overload.cpp",
        code: String.raw`#include <iostream>
using namespace std;

int add(int a, int b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }

int addOne(int a, int b = 1) { return a + b; }

int main() {
    cout << add(1, 2) << '\n';    // 3
    cout << add(1, 2, 3) << '\n'; // 6
    cout << addOne(3) << '\n';    // 4
    cout << addOne(3, 2) << '\n'; // 5
    return 0;
}`,
        output: String.raw`3
6
4
5`
      },
      {
        title: "递归与返回引用",
        body: "递归就是函数调用自己：fact(5) = 5 * fact(4)，一直拆到 fact(1)=1 再返回。没有终止条件会无限递归。返回值可以返回，引用/指针不能返回局部变量的地址，因为函数结束后局部变量就销毁了。",
        file: "recursion.cpp",
        code: String.raw`#include <iostream>
using namespace std;

int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}

int good() { return 1; }

int main() {
    cout << fact(5) << '\n'; // 120
    cout << good() << '\n';  // 1
    return 0;
}`,
        output: String.raw`120
1`
      }
    ],
    pitfalls: [
      { title: "以为值传递能改实参", wrong: "void f(int x) { x++; } f(a);", right: "void f(int& x) { x++; } f(a);", why: "值传递改的是副本，引用传递才是别名。" },
      { title: "默认参数顺序不对", wrong: "int f(int a = 1, int b);", right: "int f(int a, int b = 1);", why: "默认参数必须从右往左连续给。" },
      { title: "递归没有出口", wrong: "int f(int n) { return n * f(n - 1); }", right: "if (n <= 1) return 1;", why: "没有终止条件会无限递归，最终栈溢出。" },
      { title: "返回局部引用", wrong: "int& f() { int x = 1; return x; }", right: "int f() { return 1; }", why: "局部变量在函数结束时销毁，引用会悬空。" }
    ]
  },

  pointer: {
    morePoints: [
      "`int* p;` p 是变量，存地址；`*p` 是解引用，`&a` 是取地址。",
      "指针必须初始化：不知道指向谁就写 `nullptr`。",
      "空指针不能解引用；解引用前先判断 `if (p)`。",
      "野指针是未初始化的指针；悬空指针是指向已经释放/销毁对象的指针。",
      "指针类型决定步长：`int* p + 1` 跳一个 int，不是 1 字节。",
      "数组名会退化为首元素指针；`a[i]` 等价于 `*(a + i)`。",
      "`const int* p`、`int* const p`、`const int* const p` 的含义不同。",
      "`new` 配 `delete`，`new[]` 配 `delete[]`；释放后把指针置空。",
      "引用是别名，不能为空、不能改指向；指针可以为空、可以改指向。",
      "二级指针 `int** pp` 用来修改“指针本身”；结构体/类指针用 `p->member`。"
    ],
    deep: [
      {
        title: "空指针 nullptr",
        body: "空指针表示“不指向任何对象”。可以比较、赋值，但不能解引用。解引用空指针是未定义行为。",
        file: "null_pointer.cpp",
        code: String.raw`int* p = nullptr;

if (p != nullptr) {
    cout << *p;   // 只有非空才解引用
}

// *p = 1;        // 错：空指针不能解引用`
      },
      {
        title: "野指针",
        body: "野指针是从来没有初始化过的指针，它的值随机，可能指向任意地址。定义指针时就初始化，或者用 `&变量`。",
        file: "wild_pointer.cpp",
        code: String.raw`int* p;        // 野指针：随机地址
// *p = 5;      // 错：不知道 p 指向哪里

int x = 0;
int* q = &x;   // 对：指向有效对象
int* r = nullptr; // 对：明确空指针`
      },
      {
        title: "悬空指针",
        body: "悬空指针指向已经销毁的局部变量，或者已经 delete 的内存。释放后不要再访问，最好立刻置空。",
        file: "dangling_pointer.cpp",
        code: String.raw`int* make() {
    int x = 1;
    return &x;          // 错：x 已销毁
}

int* p = new int(1);
delete p;
// cout << *p;          // 错：访问已释放内存
p = nullptr;            // 好习惯`
      },
      {
        title: "const 与指针",
        body: "区分“指向常量的指针”和“常量指针”：const 在 * 右边表示指针本身不能改，在 * 左边表示指向的值不能改。",
        file: "const_pointer.cpp",
        code: String.raw`int a = 1;
int b = 2;

const int* p1 = &a;       // *p1 只读，p1 可以改指向
int* const p2 = &a;       // p2 不能改指向，*p2 可以改
const int* const p3 = &a; // *p3 和 p3 都不能改

p1 = &b;                  // 对
// *p1 = 2;               // 错
// p2 = &b;               // 错`
      },
      {
        title: "指针与数组",
        body: "数组名在大多数表达式里会退化成首元素指针。`a[i]` 就是 `*(a + i)`；指针可以在数组范围内移动，但越过末尾再解引用就错了。",
        file: "pointer_array.cpp",
        code: String.raw`int a[] = {10, 20, 30};
int* p = a;

cout << *(p + 1);  // 20
cout << p[2];      // 30

for (int* q = a; q < a + 3; ++q) {
    cout << *q << ' ';
}`
      },
      {
        title: "指针做函数参数",
        body: "传指针可以让函数修改外面的对象；调用时传地址。和引用相比，指针更灵活，但要自己处理空指针和生命周期。",
        file: "pointer_param.cpp",
        code: String.raw`void addOne(int* p) {
    if (p != nullptr) ++*p;
}

int x = 1;
addOne(&x);          // x 变成 2

void bad(int* p) { *p = 3; }
// bad(nullptr);     // 错：函数里会解引用空指针`
      },
      {
        title: "new / delete 与动态数组",
        body: "栈上的局部变量离开作用域自动销毁；堆上的对象要用 new 创建、delete 释放。动态数组必须用 delete[]。",
        file: "new_delete.cpp",
        code: String.raw`int n;
cin >> n;

int* a = new int[n];
for (int i = 0; i < n; ++i) a[i] = i;

delete[] a;          // 动态数组用 delete[]
a = nullptr;         // 防止悬空

int* one = new int(7);
delete one;          // 单个对象用 delete`
      },
      {
        title: "指针、引用与二级指针",
        body: "引用是别名，必须绑定且不能改指向；指针可以为空、可以重新指向。二级指针 `int**` 保存“指针的地址”，常用来修改指针本身。",
        file: "ref_ptr.cpp",
        code: String.raw`int x = 1;

int& r = x;          // 引用：x 的别名
int* p = &x;         // 指针：保存 x 的地址
int** pp = &p;       // 二级指针：保存 p 的地址

cout << *p;          // 1
cout << **pp;        // 1`
      },
      {
        title: "对象指针与箭头",
        body: "指向结构体/类对象时，`p->member` 等价于 `(*p).member`。先确认 p 不是空指针，再访问成员。",
        file: "object_pointer.cpp",
        code: String.raw`struct Node {
    int value;
};

Node node{7};
Node* p = &node;

cout << p->value;      // 7
cout << (*p).value;    // 7
// Node* q = nullptr; q->value; // 错`
      }
    ],
    pitfalls: [
      { title: "野指针", wrong: "int* p; *p = 5;", right: "int* p = nullptr; if (p) *p = 5;", why: "未初始化的指针是随机地址，解引用会崩溃或改坏未知内存。" },
      { title: "解引用空指针", wrong: "int* p = nullptr; cout << *p;", right: "if (p) cout << *p;", why: "空指针不指向对象，不能解引用。" },
      { title: "用错 delete", wrong: "int* a = new int[10]; delete a;", right: "int* a = new int[10]; delete[] a;", why: "new[] 必须配 delete[]，否则是未定义行为。" },
      { title: "释放后继续使用", wrong: "delete p; cout << *p;", right: "delete p; p = nullptr;", why: "delete 后原内存不能再用；指针变成悬空指针。" },
      { title: "返回局部地址", wrong: "int* f() { int x = 1; return &x; }", right: "int f() { return 1; }", why: "局部变量在函数结束时销毁，返回的地址会悬空。" },
      { title: "指针越界", wrong: "for (int* p = a; p <= a + n; ++p) cout << *p;", right: "for (int* p = a; p < a + n; ++p) cout << *p;", why: "a+n 是末尾后一位，不能解引用。" }
    ]
  },

  class: {
    morePoints: [
      "类是自定义类型，对象是类的实例；class 默认 private，struct 默认 public。",
      "构造函数名和类名相同，没有返回类型；可以重载。",
      "析构函数在对象销毁时自动调用；动态资源要在析构里释放。",
      "private 成员只能由成员函数访问；public 是对外接口。",
      "成员函数后面的 `const` 表示不修改成员变量。",
      "`this` 指向当前对象；静态成员属于类，不属于某个对象。",
      "拷贝构造和拷贝赋值默认是浅拷贝；有指针成员时要写深拷贝（Rule of Three）。",
      "对象可以作为参数和返回值；按值传参会复制，大对象用 const 引用。"
    ],
    deep: [
      {
        title: "构造函数与析构函数",
        body: "构造负责初始化，析构负责清理。局部对象的构造顺序和析构顺序相反；new 出来的对象要手动 delete。",
        file: "constructor.cpp",
        code: String.raw`class Student {
public:
    Student(string n, int a) : name(n), age(a) {}
    ~Student() { cout << "bye " << name; }

private:
    string name;
    int age;
};

Student s("Tom", 18); // 离开作用域时自动析构`
      },
      {
        title: "this、const 成员与 static",
        body: "成员函数里的 `this` 是当前对象地址；const 成员函数不能改成员。static 成员属于类，可以用 `类名::成员` 访问。",
        file: "this_static.cpp",
        code: String.raw`class Counter {
public:
    void add() { ++value; }
    int get() const { return value; }
    static int total;

private:
    int value = 0;
};

int Counter::total = 0;`
      },
      {
        title: "拷贝与深拷贝",
        body: "默认拷贝是逐成员复制；如果成员里有指针，两个对象会指向同一块内存，析构时可能重复释放。需要自己写拷贝构造、拷贝赋值和析构。",
        file: "copy.cpp",
        code: String.raw`class Buffer {
public:
    Buffer(int n) : data(new int[n]), size(n) {}
    ~Buffer() { delete[] data; }

    Buffer(const Buffer& other)
        : size(other.size), data(new int[other.size]) {
        copy(other.data, other.data + size, data);
    }

private:
    int* data;
    int size;
};`
      }
    ],
    pitfalls: [
      { title: "类定义末尾漏分号", wrong: "class A { }", right: "class A { };", why: "class/struct 定义结束后必须有分号。" },
      { title: "构造函数写了返回类型", wrong: "void Student() {}", right: "Student() {}", why: "构造函数没有返回类型，名字必须和类名相同。" },
      { title: "浅拷贝重复释放", wrong: "Buffer b = a; // 默认复制指针", right: "自定义拷贝构造，分配新内存", why: "两个对象指向同一块内存，析构时会重复 delete。" },
      { title: "const 对象调用非 const 成员", wrong: "const Student s; s.setAge(18);", right: "把只读函数声明为 const", why: "const 对象只能调用 const 成员函数。" }
    ]
  },

  vector: {
    morePoints: [
      "`vector<int> v(n)` 创建 n 个 0；`v(n, x)` 创建 n 个 x；`v = {1,2,3}` 是初始化列表。",
      "`push_back` 追加、`pop_back` 删除末尾；`size` 是元素个数，`empty` 判断是否为空。",
      "`v[i]` 不检查越界；`v.at(i)` 越界会抛异常。",
      "范围 for 默认是拷贝；要修改元素用 `for (int& x : v)`。",
      "`sort(v.begin(), v.end())` 排序；`v.begin()` 和 `v.end()` 是半开区间。",
      "`erase` 删除元素；循环删除时注意迭代器失效。",
      "二维 vector 的写法：`vector<vector<int>> a(n, vector<int>(m));`",
      "`push_back` 可能重新分配内存，之前的迭代器/引用/指针会失效。"
    ],
    deep: [
      {
        title: "构造、遍历与修改",
        body: "vector 是动态数组：元素连续存储，支持随机访问。范围 for 和下标都可以遍历；修改元素时用引用。",
        file: "vector_basic.cpp",
        code: String.raw`vector<int> v(n, 0);
v.push_back(5);

for (int& x : v) {
    x *= 2;          // 直接修改元素
}

cout << v.size() << ' ' << v.empty();`
      },
      {
        title: "增删、排序与去重",
        body: "`push_back` / `pop_back` 在末尾操作；中间插入删除用 `insert` / `erase`，代价是移动元素。去重前必须先排序。",
        file: "vector_sort.cpp",
        code: String.raw`vector<int> v = {3, 1, 2, 2, 3};

sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());

v.insert(v.begin(), 0);      // 开头插入
v.erase(v.begin() + 1);      // 删除第二个元素`
      },
      {
        title: "二维 vector",
        body: "`vector<vector<int>>` 的每一行都是一个独立的 vector。分配 n 行 m 列时，第二维要用 `vector<int>(m)` 初始化。",
        file: "vector_2d.cpp",
        code: String.raw`vector<vector<int>> a(n, vector<int>(m, 0));

for (int i = 0; i < n; ++i) {
    for (int j = 0; j < m; ++j) {
        cin >> a[i][j];
    }
}`
      },
      {
        title: "迭代器失效",
        body: "`push_back`、`insert`、`erase` 可能让迭代器失效。不要在 range-for 里直接 erase；要用下标循环或先记录再删除。",
        file: "iterator_invalid.cpp",
        code: String.raw`// 不要在范围 for 里 erase
for (auto it = v.begin(); it != v.end(); ) {
    if (*it == 0) it = v.erase(it);
    else ++it;
}

// push_back 后不要再使用旧的引用/迭代器
v.push_back(1);
// cout << *it; // 可能已经失效`
      }
    ],
    pitfalls: [
      { title: "访问越界", wrong: "for (int i = 0; i <= v.size(); ++i) cout << v[i];", right: "for (int i = 0; i < v.size(); ++i) cout << v[i];", why: "v.size() 是元素个数，最大下标是 size()-1。" },
      { title: "push_back 后引用失效", wrong: "int& r = v[0]; v.push_back(1); cout << r;", right: "push_back 后重新取 v[0]", why: "扩容可能搬走整块内存，旧引用/迭代器悬空。" },
      { title: "边遍历边 erase", wrong: "for (int x : v) if (x == 0) v.erase(...);", right: "用下标循环或迭代器写法", why: "erase 会让迭代器失效，范围 for 继续使用它会出错。" },
      { title: "去重前没排序", wrong: "v.erase(unique(v.begin(), v.end()), v.end());", right: "先 sort，再 unique", why: "unique 只去掉相邻重复元素。" }
    ]
  },

  setmap: {
    morePoints: [
      "set 自动升序去重；multiset 允许重复；unordered_set 不保证顺序。",
      "map 自动按 key 升序；unordered_map 平均 O(1)，但不排序。",
      "set 不能用 `s[0]`；map 可以用 `mp[key]`，但 key 不存在会插入一个新元素。",
      "常用操作：insert、count、find、erase；`lower_bound(x)` 找第一个 >= x 的元素。",
      "遍历 map 用 `for (auto& p : mp)`，p.first 是 key，p.second 是 value。",
      "不能直接修改 set 里的元素或 map 的 key；要删掉旧 key 再插入新 key。",
      "set/map 的 O(log n) 来自平衡树；unordered 版本平均 O(1)，但最坏可能退化。"
    ],
    deep: [
      {
        title: "set 与 multiset",
        body: "set 用来去重和有序查找；multiset 允许重复元素。迭代器遍历时自动按从小到大输出。",
        file: "set.cpp",
        code: String.raw`set<int> s;
s.insert(3);
s.insert(3);        // 重复，自动忽略

for (int x : s) cout << x << ' ';

multiset<int> ms;
ms.insert(3);
ms.insert(3);       // 允许重复`
      },
      {
        title: "map 与 lower_bound",
        body: "map 是按键排序的键值表。`mp[key]` 不存在会插入默认值；只查询时用 find/count，避免误插入。",
        file: "map.cpp",
        code: String.raw`map<string, int> mp;
mp["apple"] = 2;
mp["banana"] = 3;

for (auto& p : mp) {
    cout << p.first << ' ' << p.second;
}

auto it = mp.find("pear");
if (it != mp.end()) cout << it->second;`
      },
      {
        title: "find、count 与 erase",
        body: "`count(x)` 返回出现次数 0/1；`find(x)` 返回迭代器。删除用 `erase(迭代器)` 或 `erase(key)`。",
        file: "set_find.cpp",
        code: String.raw`set<int> s = {1, 3, 5};

auto it = s.lower_bound(3);  // 第一个 >= 3
if (it != s.end()) cout << *it;

s.erase(3);                  // 按 key 删除
s.erase(it);                 // 按迭代器删除`
      }
    ],
    pitfalls: [
      { title: "set 用下标访问", wrong: "cout << s[0];", right: "for (int x : s) ...", why: "set 没有下标，只能通过迭代器/范围 for 访问。" },
      { title: "map[] 查询导致插入", wrong: "if (mp[x]) ...", right: "if (mp.find(x) != mp.end()) ...", why: "mp[x] 不存在时会插入默认值，改变容器。" },
      { title: "以为 unordered 会排序", wrong: "for (auto& p : um) 期望按 key 排序", right: "需要有序就用 map", why: "unordered_map 不保证遍历顺序。" },
      { title: "修改 set 元素 / map 的 key", wrong: "for (int& x : s) x++;", right: "删掉旧元素再插入新元素", why: "set 的排序依赖元素不变，修改会破坏有序性。" }
    ]
  },

  hash: {
    morePoints: [
      "unordered_map / unordered_set 用哈希表：平均 O(1)，但不保证顺序。",
      "map / set 用平衡树：O(log n)，但可以按 key 排序。",
      "`mp[key]` 不存在会插入；只判断存在用 find/count。",
      "`reserve(n)` 可以提前预留容量，减少 rehash。",
      "哈希表快是平均情况；极端情况下可能退化。",
      "自定义结构体做 key 时需要提供哈希函数和相等比较；pair 做 key 也需要自定义哈希。"
    ],
    deep: [
      {
        title: "频率统计",
        body: "数组元素计数、字符计数最适合 unordered_map；如果 key 是小范围整数，直接开数组更快。",
        file: "frequency.cpp",
        code: String.raw`unordered_map<int, int> cnt;

for (int x : a) {
    cnt[x]++;
}

for (auto& p : cnt) {
    cout << p.first << " " << p.second << '\n';
}`
      },
      {
        title: "存在性判断与遍历",
        body: "find 返回迭代器，count 返回 0/1。遍历时用 auto& 取 pair；unordered 的遍历顺序不确定。",
        file: "find.cpp",
        code: String.raw`unordered_map<string, int> mp;
mp["apple"] = 2;

if (mp.find("apple") != mp.end()) {
    cout << mp["apple"];
}

unordered_set<int> seen;
seen.insert(3);
if (seen.count(3)) cout << "yes";`
      },
      {
        title: "map 还是 unordered_map？",
        body: "需要按键排序、需要稳定的最坏复杂度、需要 lower_bound：用 map/set。只做快速查找/计数、不关心顺序：用 unordered。",
        file: "choose.cpp",
        code: String.raw`// 需要有序：map
map<int, int> ordered;
ordered[1] = 2;

// 只做快速查找：unordered
unordered_map<int, int> fast;
fast[1] = 2;`
      }
    ],
    pitfalls: [
      { title: "用 operator[] 查询", wrong: "if (mp[x] > 0) ...", right: "if (mp.find(x) != mp.end()) ...", why: "mp[x] 不存在会插入默认值。" },
      { title: "依赖 unordered 的顺序", wrong: "for (auto& p : um) 按 key 顺序输出", right: "换成 map", why: "unordered 的遍历顺序由哈希决定，不稳定。" },
      { title: "自定义 key 没写哈希", wrong: "unordered_map<Node, int> mp;", right: "为 Node 提供 hash 和 operator==", why: "标准库不知道怎么把 Node 映射到桶。" }
    ]
  },

  stack: {
    morePoints: [
      "stack 后进先出，queue 先进先出，deque 两端进出。",
      "priority_queue 是堆，默认大根堆；小根堆要写 greater。",
      "它们都没有 begin/end，不能用范围 for 遍历。",
      "访问前先判断 empty；stack 用 top，queue 用 front/back，堆用 top。",
      "栈：括号匹配、表达式、单调栈；队列：BFS、滑动窗口、轮转。",
      "优先队列操作是 O(log n)，stack/queue/deque 是 O(1)。"
    ],
    deep: [
      {
        title: "栈：括号匹配",
        body: "遇到左括号入栈，遇到右括号检查栈顶是否匹配；最后栈必须为空。",
        file: "stack.cpp",
        code: String.raw`stack<char> st;
for (char c : s) {
    if (c == '(' || c == '[') {
        st.push(c);
    } else {
        if (st.empty()) { cout << "no"; break; }
        char t = st.top(); st.pop();
        // 检查 c 和 t 是否配对
    }
}
if (st.empty()) cout << "ok";`
      },
      {
        title: "队列：按顺序处理",
        body: "队列适合“先来先服务”的模拟和 BFS。取队头用 front，取完要 pop。",
        file: "queue.cpp",
        code: String.raw`queue<int> q;
q.push(1);
q.push(2);

while (!q.empty()) {
    int u = q.front();
    q.pop();
    cout << u << ' ';
}`
      },
      {
        title: "优先队列：大根堆 / 小根堆",
        body: "默认 priority_queue 是大根堆，`top()` 是最大值。小根堆用 `greater<int>`。",
        file: "priority_queue.cpp",
        code: String.raw`priority_queue<int> maxHeap;
maxHeap.push(3);

priority_queue<int, vector<int>, greater<int>> minHeap;
minHeap.push(3);
minHeap.push(1);

cout << minHeap.top(); // 1`
      }
    ],
    pitfalls: [
      { title: "对空容器取 top/front", wrong: "cout << q.front();", right: "if (!q.empty()) cout << q.front();", why: "空 stack/queue 取元素是未定义行为。" },
      { title: "以为 priority_queue 是小根堆", wrong: "priority_queue<int> pq; cout << pq.top();", right: "priority_queue<int, vector<int>, greater<int>> pq;", why: "默认是大根堆，top 是最大值。" },
      { title: "用范围 for 遍历 stack", wrong: "for (int x : st) ...", right: "while (!st.empty()) { ... }", why: "stack/queue/priority_queue 不提供迭代器。" },
      { title: "queue 取元素顺序搞反", wrong: "q.pop(); cout << q.front();", right: "cout << q.front(); q.pop();", why: "pop 会直接删掉队头。" }
    ]
  },

  sort: {
    morePoints: [
      "sort 默认升序，平均 O(n log n)；stable_sort 会保持相等元素的相对顺序。",
      "自定义比较函数：返回 true 表示 a 应排在 b 前面；不要用 <= 或 >=。",
      "lower_bound 找第一个 >= x，upper_bound 找第一个 > x，binary_search 只返回是否存在。",
      "lower_bound / binary_search 之前必须先排序。",
      "unique 只去掉相邻重复，通常和 sort + erase 一起用。",
      "二分答案的 mid 写成 l + (r - l) / 2，避免 l+r 溢出。"
    ],
    deep: [
      {
        title: "自定义排序与 tie-break",
        body: "排序结构体时，先按主关键字，再按次关键字。比较函数必须满足严格弱序：不能出现 a 排 b 前、b 又排 a 前。",
        file: "sort_cmp.cpp",
        code: String.raw`struct Node { int x, y; };

sort(v.begin(), v.end(), [](const Node& a, const Node& b) {
    if (a.x != b.x) return a.x > b.x; // x 降序
    return a.y < b.y;                 // x 相同时 y 升序
});`
      },
      {
        title: "lower_bound / upper_bound / binary_search",
        body: "三个函数都要求先排序。lower_bound 返回迭代器，减 begin 得到下标。",
        file: "binary_search.cpp",
        code: String.raw`sort(v.begin(), v.end());

auto lo = lower_bound(v.begin(), v.end(), x);
auto hi = upper_bound(v.begin(), v.end(), x);

int pos = int(lo - v.begin());
bool has = binary_search(v.begin(), v.end(), x);`
      },
      {
        title: "整数二分模板",
        body: "先确定单调性，再写 check。下面模板找最小的满足 check 的值。",
        file: "binary_answer.cpp",
        code: String.raw`int l = 0, r = 1e9;
while (l < r) {
    int mid = l + (r - l) / 2;
    if (check(mid)) r = mid;
    else l = mid + 1;
}
cout << l;`
      },
      {
        title: "去重与 erase",
        body: "unique 返回去重后的新末尾，不改变容器大小；必须再用 erase 删掉尾部。",
        file: "unique.cpp",
        code: String.raw`sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());`
      }
    ],
    pitfalls: [
      { title: "比较函数用了 <=", wrong: "return a.x <= b.x;", right: "return a.x < b.x;", why: "相等时也返回 true，会破坏严格弱序，导致排序行为异常。" },
      { title: "在未排序数组上 lower_bound", wrong: "lower_bound(v.begin(), v.end(), x);", right: "先 sort(v.begin(), v.end());", why: "lower_bound 依赖有序性。" },
      { title: "二分 mid 溢出", wrong: "int mid = (l + r) / 2;", right: "int mid = l + (r - l) / 2;", why: "l+r 可能超过 int 范围。" },
      { title: "unique 前没排序", wrong: "v.erase(unique(v.begin(), v.end()), v.end());", right: "sort 后再 unique", why: "unique 只处理相邻重复元素。" }
    ]
  },

  number: {
    morePoints: [
      "gcd(a, b) 求最大公约数；lcm(a, b) = a / gcd(a, b) * b，先除后乘防止溢出。",
      "素数筛：普通筛 O(n log log n)，线性筛 O(n)。",
      "线性筛可以顺便求 phi、mu 等积性函数。",
      "质因数分解用试除到 sqrt(n)；若最后 x > 1，它也是质因子。",
      "取模运算要区分正负；乘法可能溢出，必要时用 __int128。",
      "容斥原理：先把“至少一个条件”拆成若干交集，再加减交替。",
      "gcd(a, 0) = a；读入负数时先取绝对值。"
    ],
    deep: [
      {
        title: "gcd 与 lcm",
        body: "lcm 不要直接写 a*b/gcd，乘积可能先溢出；先除以 gcd 再乘。",
        file: "gcd_lcm.cpp",
        code: String.raw`long long g = gcd(a, b);
long long l = a / g * b;   // 先除后乘

// 负数先取绝对值
long long x = abs(a);`
      },
      {
        title: "线性筛素数",
        body: "每个合数只被它最小的质因子筛掉一次，所以是 O(n)。`comp` 表示是否被标记为合数。",
        file: "linear_sieve.cpp",
        code: String.raw`vector<int> primes;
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
        title: "质因数分解",
        body: "从小到大试除，除到 i*i > n 停止；最后剩下的 n > 1 也是一个质因子。",
        file: "factorize.cpp",
        code: String.raw`int x = n;
for (int i = 2; 1LL * i * i <= x; ++i) {
    while (x % i == 0) {
        cout << i << ' ';
        x /= i;
    }
}
if (x > 1) cout << x;`
      },
      {
        title: "phi / mu 与积性函数",
        body: "在线性筛里，若 i 是质数，phi[i] = i - 1，mu[i] = -1；若 i 被 p 整除，phi[i*p] = phi[i]*p，mu[i*p] = 0。",
        file: "phi_mu.cpp",
        code: String.raw`// 线性筛中顺便求 phi / mu
// 素数 p:
// phi[p] = p - 1; mu[p] = -1;
// 若 i % p == 0:
// phi[i*p] = phi[i] * p;
// mu[i*p] = 0;
// 否则:
// phi[i*p] = phi[i] * (p - 1);
// mu[i*p] = -mu[i];`
      }
    ],
    pitfalls: [
      { title: "lcm 先乘后除溢出", wrong: "long long l = a * b / gcd(a, b);", right: "long long l = a / gcd(a, b) * b;", why: "a*b 可能先超出 long long 范围。" },
      { title: "筛法下标越界", wrong: "for (int j = i; j <= n; j += i)", right: "从 i*i 开始，并保证 j <= n", why: "筛倍数时要从 i*i 开始，且注意边界。" },
      { title: "gcd 没处理负数", wrong: "gcd(a, b) 直接用于负输入", right: "先取 abs", why: "负数可能让结果不符合预期。" },
      { title: "除法/取模忽略精度", wrong: "用 double 判断整除", right: "用整数 a % b == 0", why: "浮点有误差，整除判断会出错。" }
    ]
  },

  prefix: {
    morePoints: [
      "前缀和：pre[i] = pre[i-1] + a[i]；区间 [l,r] 的和是 pre[r] - pre[l-1]。",
      "二维前缀和：sum = s[x2][y2] - s[x1-1][y2] - s[x2][y1-1] + s[x1-1][y1-1]。",
      "差分数组：区间 [l,r] 加 x，就 diff[l] += x、diff[r+1] -= x，最后求前缀和。",
      "前缀异或：px[i] = px[i-1] ^ a[i]；区间异或 = px[r] ^ px[l-1]。",
      "和可能很大，用 long long；坐标最好从 1 开始，方便处理 l-1。",
      "前缀和适合静态区间查询；频繁修改要用线段树/树状数组。"
    ],
    deep: [
      {
        title: "一维前缀和",
        body: "先预处理 pre，之后每次区间查询都是 O(1)。注意 l=1 时 pre[0] 要初始化为 0。",
        file: "prefix1d.cpp",
        code: String.raw`for (int i = 1; i <= n; ++i) {
    pre[i] = pre[i - 1] + a[i];
}

int sum = pre[r] - pre[l - 1];`
      },
      {
        title: "二维前缀和",
        body: "容斥公式：整个矩形减去上方和左方，再加回多减的左上角。坐标从 1 开始，边界访问 0 行/列。",
        file: "prefix2d.cpp",
        code: String.raw`for (int i = 1; i <= n; ++i) {
    for (int j = 1; j <= m; ++j) {
        s[i][j] = s[i-1][j] + s[i][j-1]
                - s[i-1][j-1] + a[i][j];
    }
}

int sum = s[x2][y2] - s[x1-1][y2]
        - s[x2][y1-1] + s[x1-1][y1-1];`
      },
      {
        title: "前缀异或与差分",
        body: "异或满足 x^x=0，所以区间异或可以用前缀异或。差分适合离线区间加，最后再求一遍前缀。",
        file: "prefix_xor.cpp",
        code: String.raw`px[i] = px[i - 1] ^ a[i];
int xr = px[r] ^ px[l - 1];

diff[l] += x;
diff[r + 1] -= x;
// 最后：
for (int i = 1; i <= n; ++i) {
    diff[i] += diff[i - 1];
}`
      }
    ],
    pitfalls: [
      { title: "忘记 pre[0]", wrong: "int sum = pre[r] - pre[l];", right: "int sum = pre[r] - pre[l - 1];", why: "前缀和区间 [l,r] 要减去 l 前面的部分。" },
      { title: "二维前缀和公式写错", wrong: "s[x2][y2] - s[x1][y2] - s[x2][y1]", right: "再 + s[x1-1][y1-1]", why: "左上角被多减了一次，要加回来。" },
      { title: "用 int 存大和", wrong: "int pre[N];", right: "long long pre[N];", why: "n 个 10^9 相加会超过 int。" },
      { title: "前缀异或写成减法", wrong: "px[r] - px[l-1]", right: "px[r] ^ px[l-1]", why: "异或的逆运算还是异或。" }
    ]
  },

  seg: {
    morePoints: [
      "线段树每个节点存一个区间信息；合并两个子节点得到父节点。",
      "数组要开 4 倍大小；build/update/query 都是 O(log n)。",
      "range update 用 lazy：先标记，查询/更新到子区间时再下传。",
      "倍增：`up[k][v]` 表示从 v 跳 2^k 步到哪；LOG 一般取 20～30。",
      "LCA：先让深度大的跳到同一层，再一起往上跳。",
      "线段树适合复杂区间合并/lazy；树状数组更短，适合前缀和。"
    ],
    deep: [
      {
        title: "线段树：建树与查询",
        body: "每个节点维护区间和；query 时若区间完全覆盖就直接返回，否则递归左右。",
        file: "segment_tree.cpp",
        code: String.raw`void build(int p, int l, int r) {
    if (l == r) { tree[p] = a[l]; return; }
    int mid = (l + r) / 2;
    build(p * 2, l, mid);
    build(p * 2 + 1, mid + 1, r);
    tree[p] = tree[p * 2] + tree[p * 2 + 1];
}

int query(int p, int l, int r, int ql, int qr) {
    if (ql <= l && r <= qr) return tree[p];
    int mid = (l + r) / 2, ans = 0;
    if (ql <= mid) ans += query(p * 2, l, mid, ql, qr);
    if (qr > mid) ans += query(p * 2 + 1, mid + 1, r, ql, qr);
    return ans;
}`
      },
      {
        title: "倍增 / LCA",
        body: "先预处理每个点的深度和 up 表；查询时先把深度对齐，再一起向上跳。",
        file: "lca.cpp",
        code: String.raw`up[0][v] = parent[v];
for (int k = 1; k < LOG; ++k) {
    up[k][v] = up[k - 1][up[k - 1][v]];
}

int lca(int a, int b) {
    if (dep[a] < dep[b]) swap(a, b);
    for (int k = LOG - 1; k >= 0; --k) {
        if (dep[up[k][a]] >= dep[b]) a = up[k][a];
    }
    if (a == b) return a;
    for (int k = LOG - 1; k >= 0; --k) {
        if (up[k][a] != up[k][b]) {
            a = up[k][a];
            b = up[k][b];
        }
    }
    return up[0][a];
}`
      },
      {
        title: "复杂度与注意事项",
        body: "线段树递归深度约 log n；lazy 标记必须在访问子节点前下传。倍增的 LOG 要足够大，通常 `1 << LOG > n`。",
        file: "seg_note.cpp",
        code: String.raw`// 线段树数组开 4*n
// push(p) 把 lazy 下传给左右子节点
// query/update 边界：ql <= l && r <= qr
// 倍增：for (int k = 1; (1 << k) <= n; ++k)`
      }
    ],
    pitfalls: [
      { title: "线段树数组开太小", wrong: "int tree[N];", right: "int tree[4 * N];", why: "递归编号最大接近 4n，开 n 会越界。" },
      { title: "lazy 忘记下传", wrong: "query 直接读子节点", right: "访问子节点前 push 标记", why: "父节点的修改还没传给子节点，答案会错。" },
      { title: "倍增表 LOG 不够", wrong: "LOG = 16", right: "LOG 满足 2^LOG > n", why: "跳不到最高层，LCA 结果会错。" },
      { title: "0/1 下标混用", wrong: "线段树从 0 开始又用 4n 模板", right: "统一按 1 到 n", why: "递归边界和父节点编号容易错。" }
    ]
  }
};
