---
title: "Chapter 4: Types and References"
description: "Kiểu dữ liệu, chuỗi, literal và suffix trong C#"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ, field và refactoring</span><span class=\"nav-en\">Memory, Fields, and Refactoring</span></span>"
  link: "/ch03/memory-fields"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chuyển đổi kiểu và ép kiểu</span><span class=\"nav-en\">Conversion and Casting</span></span>"
  link: "/ch04/casting"
---

<BiHeading :level="1" anchor="ch04" en="Chapter 4: Types and References" vi="Chương 4: Kiểu dữ liệu và tham chiếu" />

<Parallel>
<template #en>

What would your apps be without data? Think about it for a minute. Without data, your programs are…well, it's actually hard to imagine writing code without data. You need information from your users, and you use that to look up or produce new information to give back to them. In fact, almost everything you do in programming involves working with data in one way or another. In this chapter, you'll learn the ins and outs of C#'s data types and references, see how to work with data in your program, and even learn a few more things about objects — objects are data, too.

</template>
<template #vi>

Ứng dụng của bạn sẽ ra sao nếu không có dữ liệu? Hãy nghĩ về điều đó một chút. Không có dữ liệu, chương trình của bạn sẽ… thật khó tưởng tượng viết code mà không có dữ liệu. Bạn cần thông tin từ người dùng, rồi dùng thông tin đó để tra cứu hoặc tạo ra thông tin mới để trả lại cho họ. Thực ra, hầu như mọi thứ bạn làm trong lập trình đều liên quan đến việc làm việc với dữ liệu theo cách này hay cách khác. Trong chương này, bạn sẽ tìm hiểu tường tận về kiểu dữ liệu và tham chiếu của C#, xem cách làm việc với dữ liệu trong chương trình, và thậm chí học thêm một vài điều về đối tượng — đối tượng cũng là dữ liệu đấy.

</template>
</Parallel>

<BiHeading :level="2" anchor="owen-game-master" en="Owen could use our help!" vi="Owen đang cần sự giúp đỡ!" />

<Parallel>
<template #en>

Owen is a game master — a really good one. He hosts a group that meets at his place every week to play different roleplaying games (RPGs), and like any good game master, he really works hard to keep things interesting for the players. Owen is a particularly good storyteller. Over the last few months he's created an intricate fantasy world for his party, but he's not so happy with the mechanics of the game that they've been playing.

Ability score (like strength, stamina, charisma, and intelligence) is an important mechanic in a lot of role-playing games. Players frequently roll dice and use a formula to determine their character's scores.

</template>
<template #vi>

Owen là một game master — một game master thực sự giỏi. Anh ấy tổ chức một nhóm gặp nhau tại nhà mỗi tuần để chơi các trò chơi nhập vai (RPG) khác nhau, và như bất kỳ game master giỏi nào, anh thực sự nỗ lực để giữ mọi thứ thú vị cho người chơi. Owen đặc biệt giỏi kể chuyện. Trong vài tháng qua anh đã tạo ra một thế giới fantasy phức tạp cho nhóm của mình, nhưng anh không thực sự hài lòng với cơ chế của trò chơi họ đang chơi.

Chỉ số năng lực (ability score) như sức mạnh, thể lực, sức hút và trí tuệ là cơ chế quan trọng trong nhiều trò chơi nhập vai. Người chơi thường xuyên tung xúc xắc và dùng một công thức để xác định chỉ số của nhân vật.

</template>
</Parallel>

<BiHeading :level="2" anchor="variable-types" en="A variable's type determines what kind of data it can store" vi="Kiểu của biến quyết định loại dữ liệu nó có thể lưu trữ" />

<Parallel>
<template #en>

There are many types built into C#, and you'll use them to store many different kinds of data. You've already seen some of the most common ones, like `int`, `string`, `bool`, and `float`. Here are some types you'll use a lot:

- `int` can store any integer from -2,147,483,648 to 2,147,483,647. Integers don't have decimal points.
- `float` can store real numbers from ±1.5 × 10⁻⁴⁵ to ±3.4 × 10³⁸ with up to 8 significant digits.
- `string` can hold text of any length (including the empty string `""`).
- `bool` is a Boolean value — it's either `true` or `false`. You'll use it to represent anything that only has two options.
- `double` can store real numbers from ±5.0 × 10⁻³²⁴ to ±1.7 × 10³⁰⁸ with up to 16 significant digits. It's a really common type when you're working with XAML properties.

</template>
<template #vi>

C# có nhiều kiểu dữ liệu tích hợp sẵn, và bạn sẽ dùng chúng để lưu trữ nhiều loại dữ liệu khác nhau. Bạn đã thấy một số kiểu phổ biến nhất, như `int`, `string`, `bool`, và `float`. Đây là một số kiểu bạn sẽ dùng nhiều:

- `int` có thể lưu bất kỳ số nguyên nào từ -2.147.483.648 đến 2.147.483.647. Số nguyên không có dấu thập phân.
- `float` có thể lưu số thực từ ±1,5 × 10⁻⁴⁵ đến ±3,4 × 10³⁸ với tối đa 8 chữ số có nghĩa.
- `string` có thể chứa văn bản với độ dài bất kỳ (kể cả chuỗi rỗng `""`).
- `bool` là giá trị Boolean — nó hoặc là `true` hoặc là `false`. Bạn sẽ dùng nó để đại diện cho bất cứ thứ gì chỉ có hai lựa chọn.
- `double` có thể lưu số thực từ ±5,0 × 10⁻³²⁴ đến ±1,7 × 10³⁰⁸ với tối đa 16 chữ số có nghĩa. Đây là kiểu rất phổ biến khi làm việc với các thuộc tính XAML.

</template>
</Parallel>

<BiHeading :level="2" anchor="integer-types" en="C# has several types for storing integers" vi="C# có nhiều kiểu để lưu số nguyên" />

<Parallel>
<template #en>

C# has several different types for integers, as well as `int`. Why have so many types for numbers without decimals? If you're writing a program that has to keep track of millions and millions of integer values, choosing a smaller integer type like `byte` instead of a bigger type like `long` can save you a lot of memory.

- `byte` can store any integer between 0 and 255.
- `sbyte` can store any integer from -128 to 127.
- `short` can store any integer from -32,768 to 32,767.
- `long` can store any integer from -9,223,372,036,854,775,808 to 9,223,372,036,854,775,807.

`byte` only stores positive numbers, while `sbyte` stores negative numbers too — that's why those are called **signed types** (the "s" in `sbyte` stands for signed). There are also unsigned versions of `short`, `int`, and `long`: `ushort`, `uint`, and `ulong`.

</template>
<template #vi>

C# có nhiều kiểu khác nhau cho số nguyên ngoài `int`. Tại sao lại cần nhiều kiểu cho số không có phần thập phân như vậy? Nếu bạn đang viết chương trình phải theo dõi hàng triệu giá trị số nguyên, việc chọn kiểu số nguyên nhỏ hơn như `byte` thay vì kiểu lớn hơn như `long` có thể tiết kiệm cho bạn rất nhiều bộ nhớ.

- `byte` có thể lưu bất kỳ số nguyên nào từ 0 đến 255.
- `sbyte` có thể lưu bất kỳ số nguyên nào từ -128 đến 127.
- `short` có thể lưu bất kỳ số nguyên nào từ -32.768 đến 32.767.
- `long` có thể lưu bất kỳ số nguyên nào từ -9.223.372.036.854.775.808 đến 9.223.372.036.854.775.807.

`byte` chỉ lưu số dương, trong khi `sbyte` cũng lưu số âm — đó là lý do chúng được gọi là **kiểu có dấu** (signed type, chữ "s" trong `sbyte` là viết tắt của signed). Cũng có các phiên bản không dấu (unsigned) của `short`, `int`, và `long`: `ushort`, `uint`, và `ulong`.

</template>
</Parallel>

<BiHeading :level="2" anchor="huge-tiny-numbers" en="Types for storing really huge and really tiny numbers" vi="Kiểu lưu trữ số rất lớn và rất nhỏ" />

<Parallel>
<template #en>

Sometimes `float` just isn't precise enough. A lot of programs written for finance or scientific research run into these problems all the time, so C# gives us different floating-point types:

- `float` can store any number from ±1.5 × 10⁻⁴⁵ to ±3.4 × 10³⁸ with 6–9 significant digits.
- `double` can store any number from ±5.0 × 10⁻³²⁴ to ±1.7 × 10³⁰⁸ with 15–17 significant digits.
- `decimal` can store any number from ±1.0 × 10⁻²⁸ to ±7.9 × 10²⁸ with 28–29 significant digits. When your program needs to deal with money or currency, you always want to use a `decimal` to store the number.

The `decimal` type has a lot more precision (far more significant digits), which is why it's appropriate for financial calculations. Don't use `double` for money — only use `decimal`.

</template>
<template #vi>

Đôi khi `float` không đủ chính xác. Nhiều chương trình viết cho tài chính hoặc nghiên cứu khoa học thường xuyên gặp vấn đề này, vì vậy C# cung cấp cho chúng ta nhiều kiểu dấu phẩy động khác nhau:

- `float` có thể lưu bất kỳ số nào từ ±1,5 × 10⁻⁴⁵ đến ±3,4 × 10³⁸ với 6–9 chữ số có nghĩa.
- `double` có thể lưu bất kỳ số nào từ ±5,0 × 10⁻³²⁴ đến ±1,7 × 10³⁰⁸ với 15–17 chữ số có nghĩa.
- `decimal` có thể lưu bất kỳ số nào từ ±1,0 × 10⁻²⁸ đến ±7,9 × 10²⁸ với 28–29 chữ số có nghĩa. Khi chương trình cần làm việc với tiền bạc hay tiền tệ, bạn luôn muốn dùng `decimal` để lưu số đó.

Kiểu `decimal` có độ chính xác cao hơn nhiều (nhiều chữ số có nghĩa hơn hẳn), đó là lý do nó phù hợp cho các tính toán tài chính. Đừng dùng `double` cho tiền bạc — chỉ dùng `decimal`.

</template>
</Parallel>

<BiHeading :level="2" anchor="strings" en="Let's talk about strings" vi="Hãy nói về chuỗi" />

<Parallel>
<template #en>

In any .NET app, a `string` is an object. Its full class name is `System.String` — the class name is `String` and it's in the `System` namespace. When you use the C# `string` keyword, you're working with `System.String` objects. The `string` keyword is called an **alias** — as far as your C# code is concerned, `string` and `System.String` mean the same thing.

There are two special values for strings: an empty string `""` (a string with no characters), and a null string (a string that isn't set to anything at all). Strings are made up of Unicode characters. When you need to store a single character, use the `char` type. Literal values for `char` are always inside single quotes: `'x'`, `'3'`, `'\n'` (line break), `'\t'` (tab).

There's one more important type: `object`. If a variable has `object` as its type, you can assign any value to it. The `object` keyword is an alias for `System.Object`.

</template>
<template #vi>

Trong bất kỳ ứng dụng .NET nào, `string` là một đối tượng. Tên class đầy đủ của nó là `System.String` — tên class là `String` và nó nằm trong namespace `System`. Khi bạn dùng từ khóa `string` của C#, bạn đang làm việc với các đối tượng `System.String`. Từ khóa `string` được gọi là **alias** (bí danh) — theo góc độ code C# của bạn, `string` và `System.String` có nghĩa giống nhau.

Có hai giá trị đặc biệt cho chuỗi: chuỗi rỗng `""` (chuỗi không có ký tự nào), và chuỗi null (chuỗi chưa được gán bất cứ giá trị nào). Chuỗi được tạo thành từ các ký tự Unicode. Khi cần lưu một ký tự đơn, dùng kiểu `char`. Các giá trị literal của `char` luôn nằm trong dấu nháy đơn: `'x'`, `'3'`, `'\n'` (xuống dòng), `'\t'` (tab).

Còn một kiểu quan trọng nữa: `object`. Nếu một biến có kiểu `object`, bạn có thể gán bất kỳ giá trị nào cho nó. Từ khóa `object` là alias của `System.Object`.

</template>
</Parallel>

<BiHeading :level="2" anchor="literals" en="A literal is a value written directly into your code" vi="Literal là giá trị được viết trực tiếp vào code" />

<Parallel>
<template #en>

A literal is a number, string, or other fixed value that you include in your code. You've already used plenty of literals — here are some examples:

```csharp
int number = 15;
string result = "the answer";
public bool GameOver = false;
if (value == 1) return "Ace";
```

When you type `int i = 5;`, the `5` is a literal. C# assumes that an integer literal without a suffix (like `371`) is an `int`, and one with a decimal point (like `27.4`) is a `double`.

</template>
<template #vi>

Literal là một số, chuỗi, hoặc giá trị cố định khác mà bạn đưa thẳng vào code. Bạn đã dùng nhiều literal rồi — đây là một số ví dụ:

```csharp
int number = 15;
string result = "the answer";
public bool GameOver = false;
if (value == 1) return "Ace";
```

Khi bạn gõ `int i = 5;`, thì `5` là một literal. C# giả sử rằng một literal số nguyên không có hậu tố (như `371`) là kiểu `int`, và một literal có dấu thập phân (như `27.4`) là kiểu `double`.

</template>
</Parallel>

<BiHeading :level="2" anchor="suffixes" en="Use suffixes to give your literals types" vi="Dùng hậu tố để chỉ định kiểu cho literal" />

<Parallel>
<template #en>

Literals have types, and C# has rules about how you can combine different types. If you try to assign a `double` literal to an `int` variable, you'll get a compiler error. You can use a **suffix** to change a literal's type:

- `F` (or `f`) makes a literal a `float`: `14.7F`
- `M` (or `m`) makes a literal a `decimal`: `14.7M` — the M actually stands for "money"
- `D` (or `d`) makes a literal a `double`: `14.7D` — or just leave off the suffix

For example, when you write `InvokeRepeating("AddABall", 1.5F, 1)`, the `F` tells C# that `1.5F` is a `float`, not a `double`.

</template>
<template #vi>

Literal có kiểu dữ liệu, và C# có các quy tắc về cách bạn có thể kết hợp các kiểu khác nhau. Nếu bạn cố gán một literal `double` vào biến `int`, bạn sẽ gặp lỗi biên dịch. Bạn có thể dùng **hậu tố** (suffix) để thay đổi kiểu của literal:

- `F` (hoặc `f`) làm literal trở thành `float`: `14.7F`
- `M` (hoặc `m`) làm literal trở thành `decimal`: `14.7M` — chữ M thực ra là viết tắt của "money" (tiền)
- `D` (hoặc `d`) làm literal trở thành `double`: `14.7D` — hoặc đơn giản bỏ hậu tố đi

Ví dụ, khi bạn viết `InvokeRepeating("AddABall", 1.5F, 1)`, chữ `F` nói với C# rằng `1.5F` là `float`, không phải `double`.

</template>
</Parallel>

<BiHeading :level="2" anchor="keywords" en="C# reserved keywords" vi="Từ khóa dành riêng của C#" />

<Parallel>
<template #en>

C# has dozens of reserved words called **keywords** — words reserved by the C# compiler that you can't use for variable names. You've already learned many of them: `namespace`, `for`, `class`, `else`, `new`, `using`, `if`, `while`. If you really want to use a reserved keyword as a variable name, put `@` in front of it, but that's as close as the compiler will let you get.

</template>
<template #vi>

C# có hàng chục từ dành riêng gọi là **từ khóa** (keyword) — những từ được trình biên dịch C# đặt chỗ và bạn không thể dùng làm tên biến. Bạn đã học nhiều từ trong số đó: `namespace`, `for`, `class`, `else`, `new`, `using`, `if`, `while`. Nếu bạn thực sự muốn dùng một từ khóa dành riêng làm tên biến, hãy đặt `@` trước nó, nhưng đó là mức gần nhất mà trình biên dịch cho phép bạn làm.

</template>
</Parallel>
