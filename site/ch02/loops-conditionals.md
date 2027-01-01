---
title: "Loops and Conditionals"
description: "while, do/while, for loops, code snippets, IDE tips for brackets, useful C# tips"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Biến, kiểu dữ liệu và toán tử</span><span class=\"nav-en\">Variables, Types, and Operators</span></span>"
  link: "/ch02/variables-operators"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Điều khiển giao diện WPF</span><span class=\"nav-en\">WPF Controls</span></span>"
  link: "/ch02/wpf-controls"
---

<BiHeading :level="2" anchor="loops" en="Loops perform an action over and over" vi="Vòng lặp thực hiện một hành động lặp đi lặp lại" />

<Parallel>
<template #en>

Most programs — especially games — involve doing certain things over and over. Loops tell your program to keep executing a set of statements as long as some condition is true or false. C# has three main loop types: `while`, `do/while`, and `for`.

</template>
<template #vi>

Hầu hết các chương trình — đặc biệt là game — đều liên quan đến việc làm đi làm lại một số thứ nhất định. Vòng lặp nói với chương trình tiếp tục thực thi một tập câu lệnh miễn là một điều kiện nào đó đúng hay sai. C# có ba loại vòng lặp chính: `while`, `do/while`, và `for`.

</template>
</Parallel>

<BiHeading :level="3" anchor="while-loop" en="while loops keep looping while a condition is true" vi="Vòng lặp while tiếp tục lặp khi điều kiện đúng" />

<Parallel>
<template #en>

In a `while` loop all statements inside the curly brackets execute as long as the condition in the parentheses is `true`. The condition is checked **before** each iteration, so if it starts out false the body never runs.

</template>
<template #vi>

Trong vòng lặp `while`, tất cả câu lệnh bên trong dấu ngoặc nhọn thực thi miễn là điều kiện trong dấu ngoặc tròn là `true`. Điều kiện được kiểm tra **trước** mỗi lần lặp, vì vậy nếu ngay từ đầu điều kiện đã là false thì phần thân vòng lặp sẽ không bao giờ chạy.

</template>
</Parallel>

<CodeCaption en="while loop syntax" vi="Cú pháp vòng lặp while" />

```csharp
while (x > 5)
{
    // statements run while x is greater than 5
}
```

<BiHeading :level="3" anchor="dowhile-loop" en="do/while loops run the statements then check the condition" vi="Vòng lặp do/while chạy câu lệnh trước rồi mới kiểm tra điều kiện" />

<Parallel>
<template #en>

A `do/while` loop is like a `while` loop with one difference: it runs the statements first, then checks the condition. This guarantees the body runs at least once, even if the condition is immediately false.

</template>
<template #vi>

Vòng lặp `do/while` giống vòng lặp `while` với một điểm khác biệt: nó chạy các câu lệnh trước, rồi mới kiểm tra điều kiện. Điều này đảm bảo phần thân vòng lặp chạy ít nhất một lần, ngay cả khi điều kiện ngay lập tức là false.

</template>
</Parallel>

<CodeCaption en="do/while loop syntax" vi="Cú pháp vòng lặp do/while" />

```csharp
do
{
    // runs once, then keeps looping while x > 5
} while (x > 5);
```

<BiHeading :level="3" anchor="for-loop" en="for loops run a statement after each iteration" vi="Vòng lặp for chạy một câu lệnh sau mỗi lần lặp" />

<Parallel>
<template #en>

A `for` loop has four sections: an **initializer** that sets up a variable, a **condition** that is tested before each iteration, an **iterator** that runs after each iteration, and a **body**. The initializer typically declares a counter variable that exists only for the duration of the loop.

</template>
<template #vi>

Vòng lặp `for` có bốn phần: một **bộ khởi tạo** (initializer) thiết lập một biến, một **điều kiện** được kiểm tra trước mỗi lần lặp, một **bộ lặp** (iterator) chạy sau mỗi lần lặp, và **phần thân** (body). Bộ khởi tạo thường khai báo một biến đếm chỉ tồn tại trong suốt thời gian vòng lặp chạy.

</template>
</Parallel>

<CodeCaption en="for loop — iterates 4 times (i = 0, 2, 4, 6)" vi="Vòng lặp for — lặp 4 lần (i = 0, 2, 4, 6)" />

```csharp
for (int i = 0; i < 8; i = i + 2)
{
    // body executes 4 times
}
```

<Parallel>
<template #en>

Each time through a loop is called an **iteration**. The conditional test always runs at the beginning of each iteration, and the iterator always runs at the end. This `for` loop prints ten lines to the console:

</template>
<template #vi>

Mỗi lần đi qua vòng lặp được gọi là một **lần lặp** (iteration). Bài kiểm tra điều kiện luôn chạy ở đầu mỗi lần lặp, và bộ lặp luôn chạy ở cuối. Vòng lặp `for` này in ra mười dòng lên console:

</template>
</Parallel>

<CodeCaption en="for loop counting from 0 to 9" vi="Vòng lặp for đếm từ 0 đến 9" />

```csharp
for (int i = 0; i < 10; i++)
{
    Console.WriteLine("Iteration #" + i);
}
```

<BiHeading :level="2" anchor="snippets" en="Use code snippets to write loops faster" vi="Dùng code snippet để viết vòng lặp nhanh hơn" />

<Parallel>
<template #en>

Visual Studio provides **snippets** — simple templates that expand into boilerplate code. To insert a `while` loop, type `while` and press **Tab** twice. The IDE adds a template with the condition highlighted so you can type your test immediately. The same works for `do` (do/while) and `for`. After expanding the `for` snippet, press **Tab** to switch between the counter variable name `i` and `length`; renaming one automatically updates the others.

</template>
<template #vi>

Visual Studio cung cấp các **snippet** — các template đơn giản tự mở rộng thành code mẫu (boilerplate). Để chèn một vòng lặp `while`, gõ `while` rồi nhấn **Tab** hai lần. IDE thêm một template với phần điều kiện được tô sáng để bạn có thể gõ điều kiện kiểm tra ngay lập tức. Tương tự hoạt động với `do` (do/while) và `for`. Sau khi mở rộng snippet `for`, nhấn **Tab** để chuyển qua lại giữa tên biến đếm `i` và `length`; đổi tên một cái sẽ tự động cập nhật các cái còn lại.

</template>
</Parallel>

<BiHeading :level="2" anchor="ide-brackets" en="IDE Tip: Matching brackets" vi="Mẹo IDE: Khớp dấu ngoặc" />

<Parallel>
<template #en>

If your brackets don't match up, your program won't build. Put your cursor on any bracket (or brace) and the IDE highlights its matching partner. You can also use the collapse/expand button on the left margin to fold an entire block. Keeping brackets matched is one of the most important habits you can build early.

</template>
<template #vi>

Nếu các dấu ngoặc không khớp, chương trình của bạn sẽ không build được. Đặt con trỏ vào bất kỳ dấu ngoặc nào và IDE sẽ tô sáng dấu ngoặc tương ứng của nó. Bạn cũng có thể dùng nút thu gọn/mở rộng ở lề trái để thu gọn toàn bộ một khối. Giữ cho các dấu ngoặc luôn khớp là một trong những thói quen quan trọng nhất bạn nên xây dựng ngay từ sớm.

</template>
</Parallel>

<BiHeading :level="2" anchor="csharp-tips" en="Useful things to keep in mind about C# code" vi="Những điều hữu ích cần nhớ về code C#" />

<Parallel>
<template #en>

A few rules that apply everywhere in C#:

- All statements must end with a semicolon: `name = "Joe";`
- Start a single-line comment with `//` — that text is ignored by the compiler.
- Use `/* ... */` for multi-line comments.
- Variables are declared as `type name;` — for example `int weight;`.
- Extra whitespace is usually fine: `int j = 1234;` and `int j=1234;` are identical.
- `if/else`, `while`, `do`, and `for` all test conditions; every loop runs as long as its condition is `true`.

</template>
<template #vi>

Một số quy tắc áp dụng khắp nơi trong C#:

- Mọi câu lệnh phải kết thúc bằng dấu chấm phẩy: `name = "Joe";`
- Bắt đầu chú thích một dòng bằng `//` — đoạn chữ đó bị trình biên dịch bỏ qua.
- Dùng `/* ... */` cho chú thích nhiều dòng.
- Biến được khai báo theo dạng `kiểu tên;` — ví dụ `int weight;`.
- Khoảng trắng thừa thường không sao: `int j = 1234;` và `int j=1234;` là giống hệt nhau.
- `if/else`, `while`, `do`, và `for` đều kiểm tra điều kiện; mọi vòng lặp chạy miễn là điều kiện của nó là `true`.

</template>
</Parallel>

<BiHeading :level="2" anchor="infinite-loop" en="Infinite loops" vi="Vòng lặp vô tận" />

<Parallel>
<template #en>

If a loop's condition never becomes `false`, the loop runs forever — this is called an **infinite loop**. Every loop should contain code that, if executed enough times, eventually causes the condition to become `false`. If it doesn't, the loop runs until you kill the program or turn off the computer. There are legitimate uses for intentional infinite loops (for example, a game's main update loop), but accidental ones are a common bug to watch for.

</template>
<template #vi>

Nếu điều kiện của vòng lặp không bao giờ trở thành `false`, vòng lặp sẽ chạy mãi mãi — đây được gọi là **vòng lặp vô tận** (infinite loop). Mọi vòng lặp nên chứa code mà nếu được thực thi đủ số lần, cuối cùng sẽ khiến điều kiện trở thành `false`. Nếu không, vòng lặp sẽ chạy cho đến khi bạn tắt chương trình hoặc tắt máy tính. Có những trường hợp sử dụng hợp lệ cho vòng lặp vô tận có chủ đích (ví dụ, vòng lặp cập nhật chính của game), nhưng những cái vô tình là bug phổ biến cần cảnh giác.

</template>
</Parallel>

<CalloutBox type="note">

**Q: What happens to my loop if the conditional test never becomes false?**

**A:** Then your loop runs forever. Every time your program runs a conditional test, the result is either `true` or `false`. If it's always `true`, your program keeps looping until you kill it or turn the computer off. Make sure your loop body contains code that will eventually cause the test to return `false`.

</CalloutBox>

<BiHeading :level="2" anchor="mechanics" en="Mechanics" vi="Cơ chế vận hành" />

<Parallel>
<template #en>

The **mechanics** of a program are the rules, actions the user can take, and the way the program responds to them — exactly like the mechanics of a video game. The choices you make about how to break up code into methods, when to use fields, and how to structure loops are all mechanics of your classes. Good mechanics make a program easier to use; bad mechanics make it harder.

</template>
<template #vi>

**Cơ chế** của một chương trình là các quy tắc, hành động người dùng có thể thực hiện, và cách chương trình phản hồi lại — giống hệt cơ chế của một trò chơi điện tử. Những lựa chọn bạn đưa ra về cách chia code thành các method, khi nào dùng field, và cách cấu trúc vòng lặp — tất cả đều là cơ chế của các class của bạn. Cơ chế tốt làm cho chương trình dễ dùng hơn; cơ chế xấu làm nó khó dùng hơn.

</template>
</Parallel>

<Parallel>
<template #en>

This idea applies far beyond games. When you design a class, the choices you make about its methods and fields determine how easy or difficult it is for other code to use that class. Just as making Pac-Man faster changes the experience of playing the game, changing the design of a method changes how easy it is to call that method correctly.

</template>
<template #vi>

Ý tưởng này áp dụng rộng rãi hơn nhiều so với game. Khi thiết kế một class, những lựa chọn bạn đưa ra về các method và field của nó quyết định mức độ dễ hay khó cho code khác sử dụng class đó. Giống như việc làm Pac-Man chạy nhanh hơn thay đổi trải nghiệm chơi game, thay đổi thiết kế của một method làm thay đổi mức độ dễ dàng để gọi method đó đúng cách.

</template>
</Parallel>
