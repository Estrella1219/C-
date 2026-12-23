/* C Primer Plus（第6版）书摘：C 语言基础与 C++ 对照 */
const BOOK_META = {
  title: "C Primer Plus（第6版）中文版",
  author: "Stephen Prata",
  publisher: "人民邮电出版社，2016",
  warning: "先说明：这份 PDF 是《C Primer Plus（第6版）》，讲的是 C 语言，不是《C++ Primer Plus》。下面按 C 语言书摘整理，并标出和 C++ 的对应关系。",
  intro: "C++ 的底层语法、指针、数组、函数、内存和文件操作大量继承了 C 语言。把这本书当作“C++ 的地基”来读：重点看第 9～17 章，特别是数组与指针、字符串、动态内存、结构体、文件和位运算。"
};

const BOOK_PARTS = [
  { id: "p1", title: "第一部分 · 基础入门", chapters: ["ch1", "ch2", "ch3", "ch4", "ch5"] },
  { id: "p2", title: "第二部分 · 控制流与函数", chapters: ["ch6", "ch7", "ch8", "ch9"] },
  { id: "p3", title: "第三部分 · 数组、指针与字符串", chapters: ["ch10", "ch11"] },
  { id: "p4", title: "第四部分 · 内存、文件与结构", chapters: ["ch12", "ch13", "ch14"] },
  { id: "p5", title: "第五部分 · 位、预处理器与高级数据结构", chapters: ["ch15", "ch16", "ch17"] }
];

const BOOK_CHAPTERS = [
  {
    id: "ch1", no: 1, title: "初识 C 语言", priority: false,
    summary: "了解 C 的来历、C 标准、编译过程和写程序的 7 个步骤。",
    points: [
      "C 语言为程序员而设计：高效、可移植、灵活，但留给程序员的边界责任也更多。",
      "编译过程：源文件 .c → 目标文件 .o/.obj → 链接 → 可执行文件。",
      "C 标准从 K&R C、ANSI C/C89、C99 到 C11，本书按 C11 更新。",
      "写程序步骤：明确目标 → 设计 → 写代码 → 编译 → 运行 → 测试调试 → 维护。"
    ],
    cpp: "C++ 继承了 C 的语法与编译模型，又增加了类、模板、异常、命名空间和 STL。"
  },
  {
    id: "ch2", no: 2, title: "C 语言概述", priority: false,
    summary: "看懂第一个 C 程序：预处理、main、函数、变量、printf 和注释。",
    points: [
      "程序从 main 开始；main 返回 int，0 通常表示正常结束。",
      "函数原型、函数调用和函数定义要分清；printf 里的 %d 等格式说明要与参数类型匹配。",
      "声明变量后使用；变量命名要合法、可读，区分大小写。",
      "编译器报错分语法错误和语义错误；先看第一条错误，再改。"
    ],
    cpp: "C++ 用 iostream 的 cin/cout 做输入输出；printf/scanf 仍可在 C++ 中通过 cstdio 使用。"
  },
  {
    id: "ch3", no: 3, title: "数据和 C", priority: false,
    summary: "C 的基本数据类型、常量、溢出、printf 转换说明和 sizeof。",
    points: [
      "int、char、short、long、long long 是整数类型；float、double、long double 是浮点类型。",
      "整数溢出会回绕或产生未定义行为；两个 int 相乘前先转 long long。",
      "char 是字符类型，底层是整数；'A' 和 \"A\" 不是一回事。",
      "使用 sizeof 查看类型大小；类型大小与平台有关，不要假设 int 一定是 4 字节。",
      "printf 的 %d、%c、%f、%lf、%s、%zu 要与参数类型对应。"
    ],
    cpp: "C++ 有 bool、nullptr、引用和类型更安全的流式 I/O；整数和浮点类型基本沿用 C。"
  },
  {
    id: "ch4", no: 4, title: "字符串和格式化输入/输出", priority: false,
    summary: "C 字符串以 '\\0' 结尾；用 printf/scanf 格式化读写。",
    points: [
      "char 数组保存字符串时，最后一个字符必须是 '\\0'。",
      "strlen 只数字符，不包含 '\\0'；数组容量要比字符数多 1。",
      "const 修饰只读数据；#define 和 const 都可定义常量，const 有类型检查。",
      "scanf 读字符串时不需要 &，读 int/double 等要加 &。",
      "printf 的字段宽度、精度、* 修饰符可以控制输出格式。"
    ],
    cpp: "C++ 用 std::string 自动管理长度和扩容；C 风格字符串和字符串函数仍然要和 C 库、系统接口打交道。",
    code: String.raw`char name[20];
int age;

scanf("%19s %d", name, &age);
printf("%s is %d years old\n", name, age);`
  },
  {
    id: "ch5", no: 5, title: "运算符、表达式和语句", priority: false,
    summary: "赋值、算术、优先级、类型转换和语句块。",
    points: [
      "= 是赋值，== 是比较；整数除法 / 会截断小数，% 只能用于整数。",
      "乘除取余优先于加减；优先级和结合性决定求值顺序，必要时加括号。",
      "++ / -- 有前缀和后缀；不要在一个表达式里对同一变量多次自增，避免未定义行为。",
      "混合类型运算会发生自动类型转换；可能有精度损失。",
      "语句以分号结束；复合语句是 { ... }。"
    ],
    cpp: "C++ 支持运算符重载，但算术运算符的优先级与 C 基本一致；整数 / 和 % 的行为也相同。"
  },
  {
    id: "ch6", no: 6, title: "C 控制语句：循环", priority: false,
    summary: "while、for、do while、关系表达式、break/continue 和嵌套循环。",
    points: [
      "while 先判断；do while 至少执行一次；for 适合计数循环。",
      "关系表达式的结果是 0 或 1；C 中 0 为假，非 0 为真。",
      "break 跳出当前循环，continue 跳过本轮。",
      "嵌套循环中要注意变量和边界；数组常和 for 搭配使用。",
      "使用整数计数时，注意 <= 与 < 的边界。"
    ],
    cpp: "C++ 支持范围 for（for (int x : v)），底层仍是迭代器/数组遍历；循环语义与 C 相同。"
  },
  {
    id: "ch7", no: 7, title: "C 控制语句：分支和跳转", priority: false,
    summary: "if/else、逻辑运算符、条件运算符、switch 和 goto。",
    points: [
      "if/else 可以嵌套；else 与最近的未配对 if 匹配，建议始终加花括号。",
      "逻辑运算符 &&、|| 有短路求值；! 取反。",
      "条件运算符 ?: 可以替代简单的 if/else 赋值。",
      "switch 的 case 后要写 break，否则会继续执行下一个 case。",
      "goto 会破坏结构化控制流，除跳出多层循环等少数场景外尽量不用。"
    ],
    cpp: "switch、if/else 基本一致；C++ 还可使用 enum class 和 constexpr，减少魔法数字。"
  },
  {
    id: "ch8", no: 8, title: "字符输入/输出和输入验证", priority: false,
    summary: "getchar/putchar、缓冲区、EOF、重定向和混合输入。",
    points: [
      "getchar 返回 int，能表示 EOF；用 int c 接收，不要用 char。",
      "标准输入通常带缓冲；回车后数据才被程序看到。",
      "EOF 是文件结束标记；在 Windows 上可用 Ctrl+Z，Linux/macOS 用 Ctrl+D。",
      "输入验证：先检查 scanf 的返回值，再决定是否继续。",
      "混合读数字和字符时，换行符常常会留在缓冲区里。"
    ],
    cpp: "C++ 的 cin 会自动跳过空白，但 getline 前仍要处理残留换行；C++ 流的状态位也可用于输入验证。"
  },
  {
    id: "ch9", no: 9, title: "函数", priority: true,
    summary: "函数原型、参数、返回值、递归、多文件程序和指针初登场。",
    points: [
      "函数原型告诉编译器参数和返回值类型；定义写具体实现。",
      "C 的参数默认按值传递；想修改调用者的变量，要传地址（指针）。",
      "return 返回一个值；void 函数不返回值。",
      "递归要有终止条件，并注意调用层数。",
      "多个源文件编译时用头文件声明函数原型，链接器把调用和定义接起来。",
      "& 取地址，* 解引用；这是 C 指针的入口。"
    ],
    cpp: "C++ 还支持函数重载、默认参数、引用参数、模板和内联函数；C 的函数指针在 C++ 中仍然有效。",
    code: String.raw`#include <stdio.h>

void addOne(int *p) {
    if (p != NULL) ++*p;
}

int main() {
    int x = 1;
    addOne(&x);
    printf("%d\n", x);
    return 0;
}`,
    output: String.raw`2`
  },
  {
    id: "ch10", no: 10, title: "数组和指针", priority: true,
    summary: "数组边界、二维数组、指针运算、指针与数组的关系、const 和变长数组。",
    points: [
      "数组长度在编译期确定（C99 的 VLA 例外）；下标越界不会自动检查。",
      "二维数组 a[i][j] 按行存储；a[i] 是第 i 行。",
      "数组名在多数表达式中会退化成首元素指针。",
      "a[i] 等价于 *(a + i)；指针 +1 跳过一个元素，不是 1 个字节。",
      "const 可以保护数组/指针指向的数据不被修改。",
      "指针减法只有在同一数组内才有意义；不要越过数组末尾解引用。"
    ],
    cpp: "C++ 仍保留指针和数组；std::array、std::vector 提供了更安全、更现代的替代。",
    code: String.raw`int a[3] = {10, 20, 30};
int *p = a;

printf("%d %d\n", *(p + 1), p[2]);`
  },
  {
    id: "ch11", no: 11, title: "字符串和字符串函数", priority: true,
    summary: "C 字符串的输入输出、strlen/strcat/strcmp、字符串转换和命令行参数。",
    points: [
      "C 字符串是 char 数组，以 '\\0' 结尾；strlen 不把 '\\0' 算进去。",
      "不要用 gets；它不检查长度。用 fgets 限制读入长度。",
      "strcpy/strcat/strncpy/strcmp 等函数要自己保证目标空间足够。",
      "sprintf 把格式化结果写入字符串；snprintf 可以限制长度。",
      "命令行参数通过 main(int argc, char *argv[]) 传入。"
    ],
    cpp: "C++ 的 std::string 自动管理内存、可直接比较和拼接；但很多 C 库和系统 API 仍使用 C 字符串。",
    code: String.raw`char s[100];

fgets(s, sizeof s, stdin);
printf("length = %zu\n", strlen(s));`
  },
  {
    id: "ch12", no: 12, title: "存储类别、链接和内存管理", priority: true,
    summary: "作用域、存储期、链接、static/extern、malloc/free 和随机数。",
    points: [
      "自动变量在块内创建、离开块销毁；static 局部变量只初始化一次，生命周期贯穿程序。",
      "文件作用域的 static 表示内部链接；extern 用于访问其他文件的外部变量。",
      "栈内存自动管理；堆内存需要 malloc/calloc 分配、free 释放。",
      "malloc 返回 void *；分配后检查是否为 NULL；free 后指针置 NULL。",
      "内存泄漏是没有 free；重复 free 是未定义行为。",
      "rand/srand 用来产生伪随机数，srand 通常用时间做种子。"
    ],
    cpp: "C++ 用 new/delete、RAII 和智能指针管理内存；malloc/free 仍然在 C 接口中很常见。",
    code: String.raw`int *a = malloc(n * sizeof(int));
if (a == NULL) {
    printf("out of memory\n");
    return 1;
}

free(a);
a = NULL;`
  },
  {
    id: "ch13", no: 13, title: "文件输入/输出", priority: true,
    summary: "FILE 指针、打开/关闭、格式化读写、文本/二进制模式和随机访问。",
    points: [
      "用 FILE * 表示文件流；fopen 失败返回 NULL，必须检查。",
      "fopen 模式：r/w/a 读/写/追加，加 b 表示二进制。",
      "fprintf/fscanf 类似 printf/scanf；fgets/fputs 按字符串读写。",
      "读写后要 fclose；文件流有缓冲区，必要时 fflush。",
      "fseek/ftell 做随机访问；二进制模式更适合直接读写结构体。",
      "检查 ferror 和 feof，不要只靠循环条件猜文件结束。"
    ],
    cpp: "C++ 使用 ifstream/ofstream/fstream，配合 << >> 和字符串读写；FILE* 在 C 库和系统编程中仍常用。",
    code: String.raw`FILE *fp = fopen("data.txt", "r");
if (fp == NULL) {
    printf("open failed\n");
    return 1;
}

int x;
fscanf(fp, "%d", &x);
fclose(fp);`
  },
  {
    id: "ch14", no: 14, title: "结构和其他数据形式", priority: true,
    summary: "struct、结构数组、结构指针、union、enum、typedef 和函数指针。",
    points: [
      "结构把不同类型的数据打包成一个整体；成员用 . 访问。",
      "指向结构的指针用 -> 访问成员；(*p).value 也可以。",
      "结构可以按值传递，但大结构用指针/const 指针更省；函数里修改要用指针。",
      "union 的所有成员共享同一块内存；同一时间通常只使用一个成员。",
      "enum 给整数常量起名字；typedef 给类型起别名。",
      "函数指针可以把函数当参数传进去；C 的 qsort 就靠回调比较函数工作。"
    ],
    cpp: "C++ 的 class 是对 struct 的扩展：可以有方法、构造/析构、访问控制和继承。C++ 还有 std::function 和 lambda。",
    code: String.raw`struct Node {
    int value;
    struct Node *next;
};

struct Node n = {1, NULL};
struct Node *p = &n;

printf("%d\n", p->value);`
  },
  {
    id: "ch15", no: 15, title: "位操作", priority: true,
    summary: "二进制、位运算符、掩码、移位、位字段和内存对齐。",
    points: [
      "有符号整数的负数通常用补码表示；无符号整数按位权解释。",
      "按位与 &、或 |、异或 ^、取反 ~；移位 << >>。",
      "掩码用法：设置位 x |= (1 << k)，清空位 x &= ~(1 << k)，检查位 x & (1 << k)。",
      "异或两次会还原：a ^ b ^ b == a；这是前缀异或和 Nim 的基础。",
      "位字段可以节省空间，但布局依赖实现；对齐会影响结构体大小。"
    ],
    cpp: "C++ 也有同样的位运算符；std::bitset 可以更方便地表示固定长度的位集合。",
    code: String.raw`x |=  (1 << k);   // 设置第 k 位
x &= ~(1 << k);   // 清除第 k 位
x ^=  (1 << k);   // 翻转第 k 位

if (x & (1 << k)) {
    printf("bit %d is 1\n", k);
}`
  },
  {
    id: "ch16", no: 16, title: "C 预处理器和 C 库", priority: false,
    summary: "#define、宏、#include、条件编译、assert、qsort、内存函数。",
    points: [
      "预处理器在编译前处理 # 开头的指令；#define 是文本替换。",
      "宏参数要加括号，并注意多次求值副作用；能用函数/const 就别用复杂宏。",
      "头文件保护：#ifndef、#define、#endif，防止重复包含。",
      "条件编译 #if/#ifdef/#else/#endif 可以按平台选择代码。",
      "assert 用于调试；发布版可用 NDEBUG 关闭。",
      "qsort 需要比较函数；memcpy/memmove 用于按字节复制内存。"
    ],
    cpp: "C++ 仍使用预处理指令，但更推荐 constexpr、inline、模板和类型安全的常量。",
    code: String.raw`#define MAX(a, b) ((a) > (b) ? (a) : (b))

#ifndef MY_HEADER_H
#define MY_HEADER_H
#endif`
  },
  {
    id: "ch17", no: 17, title: "高级数据表示", priority: true,
    summary: "抽象数据类型、链表、队列、二叉查找树，以及数组和链表的取舍。",
    points: [
      "ADT 把“接口”和“实现”分开：使用者只关心能做什么，不关心里面怎么做。",
      "链表节点包含数据和 next 指针；插入/删除只改指针，但查找是 O(n)。",
      "数组随机访问快、内存连续；链表插入删除快、但额外指针和缓存不友好。",
      "队列用链表或数组实现；BFS 和模拟常用队列。",
      "二叉查找树：左小右大；平均 O(log n)，最坏退化成链表 O(n)。",
      "树遍历：前序、中序、后序；中序遍历 BST 得到有序序列。"
    ],
    cpp: "C++ STL 的 vector、list、queue、map、set 已经实现了这些 ADT；理解底层结构才知道什么时候该用哪个。",
    code: String.raw`struct Node {
    int value;
    struct Node *next;
};

struct Node *head = NULL;
// 插入、查找、删除都要处理 head 和 next`
  }
];

const BOOK_CPP_DIFF = [
  { c: "printf / scanf", cpp: "cin / cout（也可继续用 cstdio）", note: "C++ 流更类型安全，C 格式说明更紧凑。" },
  { c: "malloc / free", cpp: "new / delete、智能指针", note: "C++ 会调用构造/析构；C 只分配原始内存。" },
  { c: "struct + 全局函数", cpp: "class + 成员函数", note: "C++ 支持封装、继承、多态。" },
  { c: "没有函数重载", cpp: "函数重载 / 模板", note: "C++ 按参数列表区分同名函数。" },
  { c: "没有引用", cpp: "引用 int&", note: "C 用指针传地址；C++ 引用必须绑定，不能为空。" },
  { c: "没有命名空间", cpp: "namespace", note: "避免全局名字冲突。" },
  { c: "NULL", cpp: "nullptr", note: "nullptr 是类型安全的空指针。" },
  { c: "函数指针 / qsort 回调", cpp: "lambda / std::function / 模板", note: "C++ 写回调更灵活。" },
  { c: "没有异常", cpp: "try / catch / throw", note: "C++ 用异常处理错误；C 通常靠返回值和 errno。" },
  { c: "没有 RAII", cpp: "构造/析构 + 智能指针", note: "资源在对象生命周期结束时自动释放。" }
];
