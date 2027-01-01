---
title: "LINQ and Lambdas — Basics"
description: "Jimmy comic fan, LINQ intro, Take/TakeLast, method chaining, IEnumerable, query syntax, from/where/select clauses, LINQ with objects"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Queue, Stack và IEnumerable</span><span class=\"nav-en\">Queue, Stack, and IEnumerable</span></span>"
  link: "/ch07/queue-stack"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LINQ nâng cao và unit test</span><span class=\"nav-en\">Advanced LINQ and Unit Tests</span></span>"
  link: "/ch09/linq-advanced"
---

<BiHeading :level="1" anchor="ch09" en="Chapter 9: LINQ and Lambdas" vi="Chương 9: LINQ và Lambda" />

<Parallel>
<template #en>

Modern programs live in a data-driven world. LINQ (Language-Integrated Query) is a feature of C# and .NET that lets you query, group, and merge data from collections in a readable, composable way. It works with any object that implements `IEnumerable<T>` — lists, arrays, queues, stacks, and your own custom sequences. Later in the chapter, lambda expressions let you refactor LINQ queries into compact, expressive code.

</template>
<template #vi>

Các chương trình hiện đại sống trong thế giới hướng dữ liệu. LINQ (Language-Integrated Query — Truy vấn tích hợp vào ngôn ngữ) là tính năng của C# và .NET cho phép bạn truy vấn, nhóm và hợp nhất dữ liệu từ collection theo cách dễ đọc, có thể kết hợp. Nó hoạt động với bất kỳ đối tượng nào cài đặt `IEnumerable<T>` — list, mảng, queue, stack và các chuỗi tùy chỉnh của bạn. Ở phần sau chương, lambda expression cho phép bạn tái cấu trúc truy vấn LINQ thành code ngắn gọn, biểu cảm.

</template>
</Parallel>

<Parallel>
<template #en>

Jimmy is a passionate but disorganized collector of Captain Amazing comics. He needs an app to manage his prize issues. We will use LINQ to answer questions about his collection — which comics are most valuable, how to group them by price, how to join them with review data. The same LINQ tools that work on lists of integers work on lists of `Comic` objects.

</template>
<template #vi>

Jimmy là người sưu tầm truyện tranh Captain Amazing đam mê nhưng lộn xộn. Anh ấy cần một ứng dụng để quản lý các số truyện quý giá của mình. Chúng ta sẽ dùng LINQ để trả lời các câu hỏi về bộ sưu tập của anh — những truyện nào có giá trị nhất, cách nhóm theo giá, cách kết hợp với dữ liệu đánh giá. Các công cụ LINQ hoạt động trên list số nguyên cũng hoạt động trên list đối tượng `Comic`.

</template>
</Parallel>

<BiHeading :level="2" anchor="linq-intro" en="Use LINQ to query your collections" vi="Dùng LINQ để truy vấn collection" />

<Parallel>
<template #en>

Adding `using System.Linq;` to your file gives every `IEnumerable<T>` object a large set of new methods. Methods like `Take`, `TakeLast`, `Skip`, `Reverse`, `Concat`, `Sum`, `Min`, `Max`, `First`, `Last`, `Count`, and `Average` are all part of LINQ. Without the `using` directive, none of these methods appear on the object.

</template>
<template #vi>

Thêm `using System.Linq;` vào file của bạn cung cấp cho mọi đối tượng `IEnumerable<T>` một tập hợp method mới lớn. Các method như `Take`, `TakeLast`, `Skip`, `Reverse`, `Concat`, `Sum`, `Min`, `Max`, `First`, `Last`, `Count`, và `Average` đều là một phần của LINQ. Không có chỉ thị `using`, không có method nào trong số này xuất hiện trên đối tượng.

</template>
</Parallel>

<CodeCaption en="Using Take, TakeLast, and Concat to build a sequence" vi="Dùng Take, TakeLast và Concat để tạo chuỗi" />

```csharp
using System.Collections.Generic;
using System.Linq;

List<int> numbers = new List<int>();
for (int i = 1; i <= 99; i++) numbers.Add(i);

IEnumerable<int> firstAndLastFive =
    numbers.Take(5).Concat(numbers.TakeLast(5));

foreach (int i in firstAndLastFive)
    Console.Write($"{i} ");
// Kết quả: 1 2 3 4 5 95 96 97 98 99
```

<BiHeading :level="2" anchor="method-chaining" en="Use method chaining with LINQ methods" vi="Dùng method chaining với LINQ method" />

<Parallel>
<template #en>

Because most LINQ methods return an `IEnumerable<T>`, you can call another LINQ method directly on the result without storing it in a variable. That is method chaining. `numbers.Take(5).Concat(numbers.TakeLast(5))` is equivalent to storing the intermediate results in separate variables and calling `Concat` on one of them. Both produce identical output. Compact chained code is not always more readable — break a chain into named variables when that makes the logic clearer.

</template>
<template #vi>

Vì hầu hết LINQ method trả về `IEnumerable<T>`, bạn có thể gọi LINQ method khác trực tiếp trên kết quả mà không cần lưu vào biến. Đó là method chaining (nối chuỗi method). `numbers.Take(5).Concat(numbers.TakeLast(5))` tương đương với việc lưu các kết quả trung gian vào biến riêng lẻ và gọi `Concat` trên một trong số chúng. Cả hai đều tạo ra kết quả giống hệt nhau. Code chaining gọn không phải lúc nào cũng dễ đọc hơn — hãy tách chuỗi thành các biến có tên khi điều đó làm logic rõ ràng hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="linq-query-syntax" en="LINQ query syntax" vi="Cú pháp truy vấn LINQ" />

<Parallel>
<template #en>

LINQ has a second syntax that looks like a SQL query written in C#. A query starts with a `from` clause that declares a range variable and names the sequence to query. An optional `where` clause filters the sequence using a boolean expression. An optional `orderby` clause sorts the results. The query ends with a `select` clause that determines what the result sequence contains.

</template>
<template #vi>

LINQ có cú pháp thứ hai trông giống truy vấn SQL viết bằng C#. Truy vấn bắt đầu bằng mệnh đề `from` khai báo biến phạm vi và đặt tên chuỗi cần truy vấn. Mệnh đề `where` tùy chọn lọc chuỗi bằng biểu thức boolean. Mệnh đề `orderby` tùy chọn sắp xếp kết quả. Truy vấn kết thúc bằng mệnh đề `select` xác định chuỗi kết quả chứa gì.

</template>
</Parallel>

<CodeCaption en="LINQ query with from / where / orderby / select" vi="Truy vấn LINQ với from / where / orderby / select" />

```csharp
int[] values = new int[] { 0, 12, 44, 36, 92, 54, 13, 8 };

IEnumerable<int> result =
    from v in values
    where v < 37
    orderby -v       // âm để sắp xếp giảm dần
    select v;

foreach (int i in result)
    Console.Write($"{i} ");
// Kết quả: 36 13 12 8 0
```

<Parallel>
<template #en>

The `from` clause works like the first line of a `foreach` loop: it declares a variable (`v`) that stands in for each element as the query iterates through the sequence. The `where` clause tests that variable. The `orderby` clause sorts by the expression. The `select` clause picks what goes into the result. You can add the `descending` keyword after an `orderby` expression instead of negating the value.

</template>
<template #vi>

Mệnh đề `from` hoạt động như dòng đầu tiên của vòng lặp `foreach`: nó khai báo biến (`v`) đại diện cho từng phần tử khi truy vấn duyệt qua chuỗi. Mệnh đề `where` kiểm tra biến đó. Mệnh đề `orderby` sắp xếp theo biểu thức. Mệnh đề `select` chọn những gì đưa vào kết quả. Bạn có thể thêm từ khóa `descending` sau biểu thức `orderby` thay vì phủ định giá trị.

</template>
</Parallel>

<BiHeading :level="2" anchor="linq-with-objects" en="LINQ works with objects" vi="LINQ hoạt động với đối tượng" />

<Parallel>
<template #en>

The `Comic` class stores a `Name` and `Issue` number and has a static `Catalog` field — a read-only `IEnumerable<Comic>` — that holds all of Jimmy's prized issues. A separate static `Prices` field uses an `IReadOnlyDictionary<int, decimal>` to store the appraised price of each issue, keyed by issue number. Using `IReadOnlyDictionary` for encapsulation prevents code outside the class from accidentally changing the prices.

</template>
<template #vi>

Class `Comic` lưu trữ `Name` và số `Issue` và có field tĩnh `Catalog` — một `IEnumerable<Comic>` chỉ đọc — chứa tất cả các số quý giá của Jimmy. Field tĩnh `Prices` riêng biệt dùng `IReadOnlyDictionary<int, decimal>` để lưu giá định giá của từng số, được đánh khóa bởi số số. Dùng `IReadOnlyDictionary` để đóng gói ngăn code bên ngoài class vô tình thay đổi giá.

</template>
</Parallel>

<CodeCaption en="Comic class with Catalog and Prices fields" vi="Class Comic với field Catalog và Prices" />

```csharp
class Comic {
    public string Name  { get; set; }
    public int    Issue { get; set; }
    public override string ToString() => $"{Name} (Issue #{Issue})";

    public static readonly IEnumerable<Comic> Catalog =
        new List<Comic> {
            new Comic { Name = "Johnny America vs. the Pinko",         Issue = 6  },
            new Comic { Name = "Rock and Roll (limited edition)",       Issue = 19 },
            new Comic { Name = "Woman's Work",                         Issue = 36 },
            new Comic { Name = "Hippie Madness (misprinted)",          Issue = 57 },
            new Comic { Name = "Revenge of the New Wave Freak (damaged)", Issue = 68 },
            new Comic { Name = "Black Monday",                         Issue = 74 },
            new Comic { Name = "Tribal Tattoo Madness",                Issue = 83 },
            new Comic { Name = "The Death of the Object",              Issue = 97 },
        };

    public static readonly IReadOnlyDictionary<int, decimal> Prices =
        new Dictionary<int, decimal> {
            { 6, 3600M }, { 19, 500M }, { 36, 650M },  { 57, 13525M },
            { 68, 250M }, { 74, 75M  }, { 83, 25.75M }, { 97, 35.25M },
        };
}
```

<Parallel>
<template #en>

A LINQ query on `Comic.Catalog` filters comics whose price exceeds $500, sorts them by price in descending order, and returns an `IEnumerable<Comic>`. The `foreach` loop then prints each result. The range variable `comic` is declared in the `from` clause and used in the `where`, `orderby`, and `select` clauses — just as `v` was used with integers earlier.

</template>
<template #vi>

Truy vấn LINQ trên `Comic.Catalog` lọc các truyện có giá vượt quá \$500, sắp xếp theo giá giảm dần, và trả về `IEnumerable<Comic>`. Vòng lặp `foreach` sau đó in từng kết quả. Biến phạm vi `comic` được khai báo trong mệnh đề `from` và dùng trong mệnh đề `where`, `orderby` và `select` — giống như `v` được dùng với số nguyên trước đó.

</template>
</Parallel>

<CodeCaption en="LINQ query on a collection of Comic objects" vi="Truy vấn LINQ trên collection đối tượng Comic" />

```csharp
using System.Collections.Generic;
using System.Linq;

IEnumerable<Comic> mostExpensive =
    from comic in Comic.Catalog
    where Comic.Prices[comic.Issue] > 500
    orderby Comic.Prices[comic.Issue] descending
    select comic;

foreach (Comic comic in mostExpensive)
    Console.WriteLine($"{comic} is worth {Comic.Prices[comic.Issue]:c}");
// Hippie Madness (misprinted) is worth $13,525.00
// Johnny America vs. the Pinko is worth $3,600.00
// Woman's Work is worth $650.00
```

<BiHeading :level="2" anchor="var-keyword" en="The var keyword lets C# figure out variable types for you" vi="Từ khóa var để C# tự suy luận kiểu biến" />

<Parallel>
<template #en>

LINQ queries often return types that are long to write — `IOrderedEnumerable<Comic>` instead of `IEnumerable<Comic>` when an `orderby` clause is present, for example. The `var` keyword lets you declare a local variable without stating its type explicitly; the compiler infers the type from the right-hand side of the assignment. You can replace any local variable declaration with `var` as long as the variable is declared and initialized in the same statement.

</template>
<template #vi>

Truy vấn LINQ thường trả về các kiểu viết dài — `IOrderedEnumerable<Comic>` thay vì `IEnumerable<Comic>` khi có mệnh đề `orderby`, chẳng hạn. Từ khóa `var` cho phép bạn khai báo biến cục bộ mà không cần nêu rõ kiểu; trình biên dịch suy luận kiểu từ phía bên phải của phép gán. Bạn có thể thay thế bất kỳ khai báo biến cục bộ nào bằng `var` miễn là biến được khai báo và khởi tạo trong cùng một câu lệnh.

</template>
</Parallel>

<Parallel>
<template #en>

`var` has important restrictions: you can only declare one variable at a time, you cannot initialize it to `null` (the compiler needs something to infer the type from), and you cannot use it for fields or properties — only for local variables inside methods. Within those bounds, many C# developers use `var` for almost every local variable, including the loop variable in a `foreach`.

</template>
<template #vi>

`var` có các hạn chế quan trọng: bạn chỉ có thể khai báo một biến mỗi lần, không thể khởi tạo nó là `null` (trình biên dịch cần thứ gì đó để suy luận kiểu từ đó), và không thể dùng nó cho field hay thuộc tính — chỉ cho biến cục bộ bên trong method. Trong giới hạn đó, nhiều lập trình viên C# dùng `var` cho hầu hết mọi biến cục bộ, kể cả biến vòng lặp trong `foreach`.

</template>
</Parallel>
