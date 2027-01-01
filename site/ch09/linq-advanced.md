---
title: "Advanced LINQ and Unit Tests"
description: "var keyword, LINQ versatile, deferred execution, group queries, join queries, anonymous types, unit tests, Test Explorer"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LINQ cơ bản</span><span class=\"nav-en\">LINQ Basics</span></span>"
  link: "/ch09/linq-basics"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lambda expression</span><span class=\"nav-en\">Lambda Expressions</span></span>"
  link: "/ch09/lambdas"
---

<BiHeading :level="1" anchor="linq-advanced" en="Advanced LINQ and Unit Tests" vi="LINQ nâng cao và Unit Test" />

<Parallel>
<template #en>

LINQ queries use deferred evaluation — they do not run until something actually reads from the result sequence. Assigning a query to a variable does not execute the query; the query runs when a `foreach` loop enumerates the result, or when you call a method like `Count()` or `ToList()` that forces enumeration. This means that if the underlying data changes between query definition and enumeration, the query reflects the updated data.

</template>
<template #vi>

Truy vấn LINQ dùng đánh giá trì hoãn — chúng không chạy cho đến khi có gì đó thực sự đọc từ chuỗi kết quả. Gán truy vấn vào biến không thực thi truy vấn; truy vấn chạy khi vòng lặp `foreach` liệt kê kết quả, hoặc khi bạn gọi method như `Count()` hay `ToList()` buộc phải liệt kê. Điều này có nghĩa là nếu dữ liệu bên dưới thay đổi giữa lúc định nghĩa và lúc liệt kê truy vấn, truy vấn sẽ phản ánh dữ liệu đã cập nhật.

</template>
</Parallel>

<BiHeading :level="2" anchor="group-queries" en="Group queries with group...by" vi="Nhóm truy vấn với group...by" />

<Parallel>
<template #en>

The `group...by` clause divides a sequence into groups, each identified by a key. The result is an `IEnumerable<IGrouping<TKey, TElement>>`. Every group object has a `Key` property and can itself be enumerated. To process the results, use nested `foreach` loops — an outer loop over the groups and an inner loop over each group's elements.

</template>
<template #vi>

Mệnh đề `group...by` chia chuỗi thành các nhóm, mỗi nhóm được xác định bởi một khóa. Kết quả là `IEnumerable<IGrouping<TKey, TElement>>`. Mọi đối tượng nhóm có thuộc tính `Key` và bản thân nó có thể liệt kê được. Để xử lý kết quả, dùng vòng lặp `foreach` lồng nhau — vòng ngoài trên các nhóm và vòng trong trên các phần tử của mỗi nhóm.

</template>
</Parallel>

<CodeCaption en="Grouping comics by price range" vi="Nhóm truyện tranh theo khoảng giá" />

```csharp
enum PriceRange { Cheap, Expensive }

IEnumerable<IGrouping<PriceRange, Comic>> grouped =
    from comic in Comic.Catalog
    orderby Comic.Prices[comic.Issue]
    group comic by (Comic.Prices[comic.Issue] < 100
                    ? PriceRange.Cheap
                    : PriceRange.Expensive)
    into priceGroup
    select priceGroup;

foreach (var group in grouped) {
    Console.WriteLine($"{group.Key} comics:");
    foreach (var comic in group)
        Console.WriteLine($"  #{comic.Issue} {comic.Name}");
}
```

<BiHeading :level="2" anchor="join-queries" en="Join queries combine two sequences" vi="Truy vấn join kết hợp hai chuỗi" />

<Parallel>
<template #en>

The `join` clause combines two sequences by matching elements using a key expression. It compares every element of the first sequence with every element of the second and includes matched pairs in the result. If a key appears multiple times in the second sequence, the result includes one row for every match. If a key has no match in the other sequence, it is excluded from the results entirely.

</template>
<template #vi>

Mệnh đề `join` kết hợp hai chuỗi bằng cách khớp các phần tử sử dụng biểu thức khóa. Nó so sánh mọi phần tử của chuỗi thứ nhất với mọi phần tử của chuỗi thứ hai và đưa các cặp khớp vào kết quả. Nếu khóa xuất hiện nhiều lần trong chuỗi thứ hai, kết quả bao gồm một hàng cho mỗi lần khớp. Nếu khóa không có kết quả khớp trong chuỗi kia, nó bị loại khỏi kết quả hoàn toàn.

</template>
</Parallel>

<CodeCaption en="Join query combining comics with their reviews" vi="Truy vấn join kết hợp truyện tranh với đánh giá" />

```csharp
var joined =
    from comic in Comic.Catalog
    orderby comic.Issue
    join review in Comic.Reviews on comic.Issue equals review.Issue
    select $"{review.Critic} rated #{comic.Issue} '{comic.Name}' {review.Score:0.00}";

foreach (var line in joined)
    Console.WriteLine(line);
```

<BiHeading :level="2" anchor="anonymous-types" en="Anonymous types with select new" vi="Kiểu ẩn danh với select new" />

<Parallel>
<template #en>

The `select new { ... }` syntax creates an anonymous type — an object with a well-defined structure that has no named class declaration. The compiler generates the class automatically based on the properties you specify. Anonymous types are useful when a LINQ query needs to project a result that combines fields from multiple sources and you do not want to create a named class just for that purpose. You must use `var` to hold an anonymous type because there is no type name to write.

</template>
<template #vi>

Cú pháp `select new { ... }` tạo ra kiểu ẩn danh (anonymous type) — một đối tượng có cấu trúc rõ ràng nhưng không có khai báo class có tên. Trình biên dịch tự động tạo class dựa trên các thuộc tính bạn chỉ định. Kiểu ẩn danh hữu ích khi truy vấn LINQ cần chiếu kết quả kết hợp các field từ nhiều nguồn và bạn không muốn tạo class có tên chỉ cho mục đích đó. Bạn phải dùng `var` để chứa kiểu ẩn danh vì không có tên kiểu để viết.

</template>
</Parallel>

<CodeCaption en="Using anonymous types in a join query" vi="Dùng kiểu ẩn danh trong truy vấn join" />

```csharp
var playerStats =
    from player in players
    join win in playerWins on player.Name equals win.Name
    orderby player.Name
    select new {
        Name       = player.Name,
        YearsPlayed = player.YearsPlayed,
        GlobalRank  = player.GlobalRank,
        Round       = win.Round,
        Winnings    = win.Winnings,
    };

foreach (var stat in playerStats)
    Console.WriteLine(stat);
```

<BiHeading :level="2" anchor="unit-tests-intro" en="Unit tests help you make sure your code works" vi="Unit test giúp đảm bảo code hoạt động đúng" />

<Parallel>
<template #en>

A unit test is a method that verifies that one specific piece of code — the "unit" — behaves correctly. If the method runs without throwing an exception, the test passes. If it throws, the test fails. Most large programs have a suite of tests covering most or all of their code. Visual Studio includes built-in tooling: the Test Explorer window (View > Test Explorer) shows every test in the solution, lets you run them all at once or individually, and displays results with a green check or a red X.

</template>
<template #vi>

Unit test là method xác minh rằng một đoạn code cụ thể — "đơn vị" — hoạt động đúng. Nếu method chạy mà không ném exception, test thành công. Nếu nó ném, test thất bại. Hầu hết các chương trình lớn có bộ test bao phủ hầu hết hoặc toàn bộ code của chúng. Visual Studio bao gồm công cụ tích hợp sẵn: cửa sổ Test Explorer (View > Test Explorer) hiển thị mọi test trong solution, cho phép chạy tất cả cùng lúc hay riêng lẻ, và hiển thị kết quả bằng dấu kiểm xanh hoặc X đỏ.

</template>
</Parallel>

<Parallel>
<template #en>

To add unit tests to the JimmyLinq app, add a new MSTest (.NET Core) project to the solution, add a project reference from the test project to the main project, and write test methods decorated with `[TestMethod]` inside a class decorated with `[TestClass]`. Each test calls a method from `ComicAnalyzer` and uses `Assert` methods like `Assert.AreEqual` or `CollectionAssert.AreEqual` to verify the results.

</template>
<template #vi>

Để thêm unit test vào ứng dụng JimmyLinq, thêm dự án MSTest (.NET Core) mới vào solution, thêm tham chiếu dự án từ dự án test đến dự án chính, và viết các test method được trang trí bằng `[TestMethod]` bên trong class được trang trí bằng `[TestClass]`. Mỗi test gọi method từ `ComicAnalyzer` và dùng các method `Assert` như `Assert.AreEqual` hay `CollectionAssert.AreEqual` để xác minh kết quả.

</template>
</Parallel>

<CodeCaption en="MSTest unit test for GroupComicsByPrice" vi="Unit test MSTest cho GroupComicsByPrice" />

```csharp
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Collections.Generic;
using System.Linq;

[TestClass]
public class ComicAnalyzerTests {
    [TestMethod]
    public void TestGroupComicsByPrice() {
        var groups = ComicAnalyzer
            .GroupComicsByPrice(Comic.Catalog, Comic.Prices)
            .ToList();
        Assert.AreEqual(PriceRange.Cheap,      groups[0].Key);
        Assert.AreEqual(PriceRange.Expensive,  groups[1].Key);
    }

    [TestMethod]
    public void TestGetReviews() {
        var reviews = ComicAnalyzer
            .GetReviews(Comic.Catalog, Comic.Reviews)
            .ToList();
        Assert.AreEqual(5, reviews.Count);
    }
}
```

<Parallel>
<template #en>

Unit tests pay dividends when you refactor. Before changing any code, run the tests to confirm they all pass. After each refactoring step, run them again. If a test fails, you know exactly which change introduced the problem, because you only changed one thing since the last passing run. This tight feedback loop is far faster than starting the application and manually exercising every feature to find the bug.

</template>
<template #vi>

Unit test mang lại lợi ích khi bạn refactor. Trước khi thay đổi bất kỳ code nào, chạy các test để xác nhận tất cả đều pass. Sau mỗi bước refactoring, chạy lại chúng. Nếu test fail, bạn biết chính xác thay đổi nào gây ra vấn đề, vì bạn chỉ thay đổi một thứ kể từ lần chạy pass cuối cùng. Vòng phản hồi chặt chẽ này nhanh hơn nhiều so với khởi động ứng dụng và thực hiện thủ công mọi tính năng để tìm bug.

</template>
</Parallel>

<CalloutBox type="note">

**Q: What is the group...by clause actually doing?**

A: It partitions the result sequence into subsets. Each subset has a `Key` — the value produced by the `by` expression — and contains all elements for which that expression returned the same key. The result type is `IEnumerable<IGrouping<TKey, TElement>>`, where each `IGrouping` is itself an `IEnumerable<TElement>` with an additional `Key` property.

**Q: Why do I need var for anonymous types?**

A: Anonymous types have no name you can write in code. The compiler generates the class internally, but it gives it an unpronounceable internal name. `var` tells the compiler to figure out the type from the right-hand expression so you do not have to name it. You cannot use `var` for fields or method return types — that is why methods cannot return anonymous types.

</CalloutBox>
