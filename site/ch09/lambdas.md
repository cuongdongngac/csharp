---
title: "Lambda Expressions"
description: "Lambda expressions, switch expressions, LINQ methods with lambdas, and IEnumerable/yield return"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LINQ nâng cao và unit test</span><span class=\"nav-en\">Advanced LINQ and Unit Tests</span></span>"
  link: "/ch09/linq-advanced"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đọc và ghi file</span><span class=\"nav-en\">Reading and Writing Files</span></span>"
  link: "/ch09/files"
---

<BiHeading anchor="lambdas" en="Lambda Expressions" vi="Lambda Expression" />

<Parallel>
<template #en>

You can use the `=>` operator to create **lambda expressions** — a concise way to write a method inline, without giving it a name. The syntax is: `(input-parameters) => expression`. Lambda expressions are used heavily with LINQ methods and anywhere a delegate or `Func` parameter is expected.

</template>
<template #vi>

Bạn có thể dùng toán tử `=>` để tạo **lambda expression** — cách viết method nội tuyến ngắn gọn, không cần đặt tên. Cú pháp là: `(tham-số-đầu-vào) => biểu-thức`. Lambda expression được dùng nhiều với các LINQ method và bất cứ đâu có tham số delegate hay `Func`.

</template>
</Parallel>

<Parallel>
<template #en>

A lambda expression can be as simple as `x => x * 2`, which takes one `int` parameter and returns it doubled. You can use lambda expressions to refactor many methods and properties — anywhere you previously wrote a full method body, a lambda often makes the code shorter and clearer.

</template>
<template #vi>

Lambda expression có thể đơn giản như `x => x * 2`, nhận một tham số `int` và trả về giá trị gấp đôi. Bạn có thể dùng lambda expression để tái cấu trúc nhiều method và thuộc tính — bất cứ đâu bạn từng viết phần thân method đầy đủ, lambda thường làm cho code ngắn hơn và rõ ràng hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="linq-chained" en="LINQ Queries as Chained LINQ Methods" vi="Truy vấn LINQ dưới dạng LINQ method chaining" />

<Parallel>
<template #en>

Every LINQ query clause has an equivalent LINQ method. For example, the `orderby` clause calls the `OrderBy` method under the hood. You can write the entire query as a chain of method calls instead of using query syntax — both styles produce identical results.

</template>
<template #vi>

Mỗi mệnh đề truy vấn LINQ đều có LINQ method tương đương. Ví dụ, mệnh đề `orderby` gọi method `OrderBy` bên dưới. Bạn có thể viết toàn bộ truy vấn dưới dạng chuỗi lời gọi method thay vì dùng cú pháp query — cả hai kiểu đều tạo ra kết quả giống hệt nhau.

</template>
</Parallel>

<Parallel>
<template #en>

The `OrderBy` method sorts a sequence. You pass it a lambda that takes one element and returns the sort key. The `Where` method filters a sequence — its lambda takes an element and returns `true` to keep it or `false` to drop it.

</template>
<template #vi>

Method `OrderBy` sắp xếp chuỗi. Bạn truyền vào nó lambda nhận một phần tử và trả về khóa sắp xếp. Method `Where` lọc chuỗi — lambda của nó nhận phần tử và trả về `true` để giữ hoặc `false` để loại bỏ.

</template>
</Parallel>

<BiHeading :level="2" anchor="switch-expressions" en="Switch Expressions with =>" vi="Switch expression với =>" />

<Parallel>
<template #en>

The `=>` operator also powers **switch expressions**, which are like switch statements but return a value. A switch expression starts with the value to check followed by `switch` and a series of arms in curly brackets separated by commas. Each arm uses `=>` to map a pattern to a result value. The discard pattern `_` acts as the default arm.

</template>
<template #vi>

Toán tử `=>` cũng hỗ trợ **switch expression** — giống switch statement nhưng trả về giá trị. Switch expression bắt đầu bằng giá trị cần kiểm tra theo sau bởi `switch` và một loạt các nhánh trong dấu ngoặc nhọn được phân tách bằng dấu phẩy. Mỗi nhánh dùng `=>` để ánh xạ mẫu sang giá trị kết quả. Mẫu loại bỏ `_` đóng vai trò nhánh mặc định.

</template>
</Parallel>

<Parallel>
<template #en>

Switch expressions are more compact than equivalent switch statements when every case just sets one variable to a value. Not every switch statement can be converted to a switch expression — but when one can, it usually makes the code easier to read.

</template>
<template #vi>

Switch expression gọn hơn switch statement tương đương khi mỗi case chỉ đặt một biến về một giá trị. Không phải mọi switch statement đều có thể chuyển sang switch expression — nhưng khi có thể, nó thường làm code dễ đọc hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="lambda-linq" en="Lambda Expressions and LINQ" vi="Lambda expression và LINQ" />

<Parallel>
<template #en>

Many LINQ methods take a `Func` parameter — a delegate that represents a method signature. Lambda expressions fit naturally as `Func` arguments. For example, `Select`, `Where`, `OrderBy`, `GroupBy`, and `Join` all accept lambdas that define exactly how each element should be transformed, filtered, or compared.

</template>
<template #vi>

Nhiều LINQ method nhận tham số `Func` — delegate đại diện cho chữ ký method. Lambda expression phù hợp tự nhiên làm đối số `Func`. Ví dụ, `Select`, `Where`, `OrderBy`, `GroupBy`, và `Join` đều nhận lambda định nghĩa chính xác cách mỗi phần tử nên được biến đổi, lọc hoặc so sánh.

</template>
</Parallel>

<Parallel>
<template #en>

You can use the `?.` conditional operator inside lambdas with the `?:` ternary operator to make choices: `condition ? valueIfTrue : valueIfFalse`. This keeps lambda bodies concise while still handling branching logic.

</template>
<template #vi>

Bạn có thể dùng toán tử điều kiện `?.` bên trong lambda với toán tử ba ngôi `?:` để đưa ra lựa chọn: `điều_kiện ? giá_trị_nếu_đúng : giá_trị_nếu_sai`. Điều này giữ phần thân lambda ngắn gọn trong khi vẫn xử lý logic rẽ nhánh.

</template>
</Parallel>

<BiHeading :level="2" anchor="enumerable-class" en="The Enumerable Class" vi="Class Enumerable" />

<Parallel>
<template #en>

The static `Enumerable` class provides helper methods for creating sequences. `Enumerable.Range(start, count)` generates a sequence of consecutive integers. `Enumerable.Empty<T>()` returns an empty sequence — useful in unit tests when you need to pass something without any elements. `Enumerable.Repeat(value, count)` returns a sequence of one value repeated a given number of times.

</template>
<template #vi>

Class tĩnh `Enumerable` cung cấp các method trợ giúp để tạo chuỗi. `Enumerable.Range(start, count)` tạo chuỗi số nguyên liên tiếp. `Enumerable.Empty<T>()` trả về chuỗi rỗng — hữu ích trong unit test khi cần truyền thứ gì đó không có phần tử nào. `Enumerable.Repeat(value, count)` trả về chuỗi một giá trị được lặp lại số lần đã cho.

</template>
</Parallel>

<BiHeading :level="2" anchor="yield-return" en="yield return and Custom Sequences" vi="yield return và chuỗi tùy chỉnh" />

<Parallel>
<template #en>

`IEnumerable<T>` is an interface with one member: `GetEnumerator`, which returns an `IEnumerator<T>`. You can implement this by hand, but C# gives you a much easier shortcut: `yield return`. A method that uses `yield return` is called an **iterator method** — each time the caller requests the next value, execution resumes from where it left off and runs until the next `yield return`.

</template>
<template #vi>

`IEnumerable<T>` là interface với một thành viên: `GetEnumerator`, trả về `IEnumerator<T>`. Bạn có thể cài đặt điều này bằng tay, nhưng C# cung cấp cách tắt dễ hơn nhiều: `yield return`. Method dùng `yield return` được gọi là **iterator method** (method lặp) — mỗi lần người gọi yêu cầu giá trị tiếp theo, việc thực thi tiếp tục từ chỗ dừng lại và chạy đến `yield return` tiếp theo.

</template>
</Parallel>

<Parallel>
<template #en>

Iterator methods let you generate sequences lazily — values are computed only when requested, not all at once. This is the same deferred-execution model that LINQ queries use. You can also add an **indexer** to a class that wraps an iterator, so callers can access elements by index using `[]` notation.

</template>
<template #vi>

Iterator method cho phép bạn tạo chuỗi một cách lười biếng — các giá trị chỉ được tính khi được yêu cầu, không phải tất cả cùng lúc. Đây là cùng mô hình thực thi trì hoãn mà truy vấn LINQ dùng. Bạn cũng có thể thêm **indexer** (bộ chỉ mục) vào class bọc iterator, để người gọi có thể truy cập phần tử theo chỉ số bằng ký hiệu `[]`.

</template>
</Parallel>

<Parallel>
<template #en>

Sequences are not collections. A `List<T>` stores all elements in memory at once. An `IEnumerable<T>` only has to produce one element at a time — it may not have a fixed length and cannot be traversed more than once without resetting.

</template>
<template #vi>

Chuỗi không phải collection. `List<T>` lưu trữ tất cả phần tử trong bộ nhớ cùng lúc. `IEnumerable<T>` chỉ cần tạo ra một phần tử mỗi lần — nó có thể không có độ dài cố định và không thể duyệt nhiều hơn một lần mà không reset lại.

</template>
</Parallel>
