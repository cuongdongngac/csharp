---
title: "Variables, Types, and Operators"
description: "Declaring variables, common types, var keyword, equality/relational/logical operators, if/else"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Câu lệnh, lớp và code</span><span class=\"nav-en\">Statements, Classes, and Code</span></span>"
  link: "/ch02/statements-classes"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Vòng lặp và điều kiện</span><span class=\"nav-en\">Loops and Conditionals</span></span>"
  link: "/ch02/loops-conditionals"
---

<BiHeading :level="2" anchor="variables" en="Your programs use variables to work with data" vi="Chương trình dùng biến để làm việc với dữ liệu" />

<Parallel>
<template #en>

Every program, no matter how big or small, works with data. A variable is what your program uses to store that data. When you declare a variable you tell C# two things: its **type** and its **name**. Once C# knows the type, it generates errors if you try to do something that doesn't make sense — like subtracting the string `"Fido"` from an integer.

</template>
<template #vi>

Mọi chương trình, dù lớn hay nhỏ, đều làm việc với dữ liệu. Biến là thứ chương trình dùng để lưu trữ dữ liệu đó. Khi khai báo biến, bạn nói cho C# biết hai điều: **kiểu** (type) và **tên** (name) của nó. Khi đã biết kiểu, C# sẽ báo lỗi nếu bạn cố làm điều gì đó vô nghĩa — chẳng hạn như trừ chuỗi `"Fido"` khỏi một số nguyên.

</template>
</Parallel>

<BiHeading :level="3" anchor="declare-variables" en="Declare your variables" vi="Khai báo biến" />

<Parallel>
<template #en>

A variable's value varies — that's the point. You declare a variable with its type followed by its name. The three most common types to start with are `int` (whole numbers), `string` (text), and `bool` (true/false). You can combine the declaration and assignment into one statement:

</template>
<template #vi>

Giá trị của biến có thể thay đổi — đó là bản chất của nó. Bạn khai báo biến bằng cách viết kiểu theo sau là tên. Ba kiểu phổ biến nhất để bắt đầu là `int` (số nguyên), `string` (văn bản), và `bool` (đúng/sai). Bạn có thể gộp phần khai báo và gán giá trị vào một câu lệnh:

</template>
</Parallel>

<CodeCaption en="Declaring and assigning variables" vi="Khai báo và gán biến" />

```csharp
int maxWeight = 25000;
string message = "Hi!";
bool boxChecked = true;
```

<Parallel>
<template #en>

You must assign a value to a variable before you use it. If you write code that uses an unassigned variable, your code won't build. The easiest way to avoid this is to combine declaration and assignment in a single statement, as shown above.

</template>
<template #vi>

Bạn phải gán giá trị cho biến trước khi dùng nó. Nếu viết code sử dụng biến chưa được gán giá trị, code sẽ không build được. Cách đơn giản nhất để tránh điều này là gộp khai báo và gán giá trị trong một câu lệnh duy nhất, như ví dụ trên.

</template>
</Parallel>

<BiHeading :level="3" anchor="generate-method" en="Generate a new method to work with variables" vi="Tạo method mới để làm việc với biến" />

<Parallel>
<template #en>

Visual Studio can generate code for you. Replace the `Console.WriteLine("Hello World!")` line in `Main` with a call to `OperatorExamples()`. The IDE will draw a red squiggly underline because that method doesn't exist yet. Press **Alt+Enter** and choose to generate the method — Visual Studio will create a stub inside your `Program` class, ready for you to fill in.

</template>
<template #vi>

Visual Studio có thể tạo code cho bạn. Thay dòng `Console.WriteLine("Hello World!")` trong `Main` bằng một lời gọi đến `OperatorExamples()`. IDE sẽ vẽ đường gạch đỏ vì method đó chưa tồn tại. Nhấn **Alt+Enter** và chọn tạo method — Visual Studio sẽ tạo một stub bên trong class `Program` của bạn, sẵn sàng để bạn điền vào.

</template>
</Parallel>

<BiHeading :level="2" anchor="operators" en="Use operators to work with variables" vi="Dùng toán tử để làm việc với biến" />

<Parallel>
<template #en>

Once you have data in a variable, operators let you do something with it. Mathematical operators like `+`, `-`, `*`, and `/` work on numbers. The `+` operator also **concatenates** strings — joining `"abc"` and `"def"` produces `"abcdef"`. The `++` operator increments a variable by 1.

</template>
<template #vi>

Khi đã có dữ liệu trong biến, toán tử cho phép bạn làm gì đó với nó. Các toán tử số học như `+`, `-`, `*`, và `/` làm việc với số. Toán tử `+` cũng **nối** (concatenate) các chuỗi — nối `"abc"` và `"def"` tạo ra `"abcdef"`. Toán tử `++` tăng biến lên 1.

</template>
</Parallel>

<CodeCaption en="Using arithmetic and string operators" vi="Dùng toán tử số học và chuỗi" />

```csharp
private static void OperatorExamples()
{
    int width = 3;
    width++;                          // width is now 4
    int height = 2 + 4;
    int area = width * height;
    Console.WriteLine(area);

    string result = "The area";
    result = result + " is " + area;  // concatenation
    Console.WriteLine(result);

    bool truthValue = true;
    Console.WriteLine(truthValue);
}
```

<BiHeading :level="3" anchor="equality-operators" en="Equality operators" vi="Toán tử so sánh bằng" />

<Parallel>
<template #en>

The `==` operator compares two values and is `true` if they are equal. The `!=` operator is `true` when they are **not** equal. Always use two equals signs (`==`) to compare; a single `=` assigns a value. Using `=` instead of `==` inside a condition is one of the most common bugs, even among experienced developers.

</template>
<template #vi>

Toán tử `==` so sánh hai giá trị và trả về `true` nếu chúng bằng nhau. Toán tử `!=` trả về `true` khi chúng **không** bằng nhau. Luôn dùng hai dấu bằng (`==`) để so sánh; một dấu bằng `=` là gán giá trị. Dùng `=` thay vì `==` bên trong điều kiện là một trong những bug phổ biến nhất, ngay cả với lập trình viên có kinh nghiệm.

</template>
</Parallel>

<BiHeading :level="3" anchor="relational-operators" en="Relational and logical operators" vi="Toán tử quan hệ và logic" />

<Parallel>
<template #en>

Use `>` and `<` to compare whether one number is bigger or smaller than another. You can also use `>=` (greater than or equal) and `<=` (less than or equal). Combine individual conditions into a single test with `&&` (and) and `||` (or):

</template>
<template #vi>

Dùng `>` và `<` để so sánh xem một số có lớn hơn hay nhỏ hơn số kia không. Bạn cũng có thể dùng `>=` (lớn hơn hoặc bằng) và `<=` (nhỏ hơn hoặc bằng). Kết hợp nhiều điều kiện riêng lẻ vào một bài kiểm tra duy nhất bằng `&&` (và) và `||` (hoặc):

</template>
</Parallel>

<CodeCaption en="Combining conditions with logical operators" vi="Kết hợp điều kiện với toán tử logic" />

```csharp
// true if i equals 3 OR j is less than 5
bool result = (i == 3) || (j < 5);
```

<BiHeading :level="2" anchor="if-else" en="if and if/else statements make decisions" vi="Câu lệnh if và if/else để đưa ra quyết định" />

<Parallel>
<template #en>

An `if` statement tests a condition and executes a block of code only when that test is `true`. An `if/else` statement adds a second block to run when the condition is `false`. The `if` block runs first if the test passes; otherwise the `else` block runs.

</template>
<template #vi>

Câu lệnh `if` kiểm tra một điều kiện và chỉ thực thi một khối code khi điều kiện đó là `true`. Câu lệnh `if/else` thêm một khối thứ hai để chạy khi điều kiện là `false`. Khối `if` chạy trước nếu điều kiện thỏa mãn; ngược lại khối `else` sẽ chạy.

</template>
</Parallel>

<CodeCaption en="if/else example" vi="Ví dụ if/else" />

```csharp
if (someValue == 24)
{
    message = "The value was 24.";
}
else
{
    message = "The value wasn't 24.";
}
```

<Parallel>
<template #en>

Use the debugger to understand how variables change as your code runs. Set a breakpoint on the first line of `OperatorExamples`, press **F11** (Step Into) to enter the method, then press **F10** (Step Over) to advance one statement at a time. Watch the **Locals** window to see values update. You can also right-click a variable name and choose **Add Watch** to track it in the Watch window.

</template>
<template #vi>

Dùng debugger để hiểu cách các biến thay đổi khi code chạy. Đặt breakpoint trên dòng đầu tiên của `OperatorExamples`, nhấn **F11** (Step Into) để vào method, rồi nhấn **F10** (Step Over) để tiến từng câu lệnh một. Theo dõi cửa sổ **Locals** để thấy các giá trị cập nhật. Bạn cũng có thể nhấp chuột phải vào tên biến và chọn **Add Watch** để theo dõi nó trong cửa sổ Watch.

</template>
</Parallel>
