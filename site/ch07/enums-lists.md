---
title: "Enums and Collections"
description: "Giới thiệu enum, List<T>, so sánh mảng và list, CardGame với enum"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Interface nâng cao và data binding</span><span class=\"nav-en\">Advanced Interfaces and Data Binding</span></span>"
  link: "/ch06/advanced-interfaces"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Sắp xếp, IComparer và Dictionary</span><span class=\"nav-en\">Sorting, IComparer, and Dictionary</span></span>"
  link: "/ch07/sorting-dictionary"
---

<BiHeading :level="1" anchor="ch07" en="Chapter 7: Enums and Collections" vi="Chương 7: Enum và Collection" />

<Parallel>
<template #en>

Data doesn't always arrive in tidy little pieces. Real programs deal with loads, piles, and bunches of data — and that's where enums and collections come in. Enums define a fixed set of valid values to categorize data. Collections are objects that store many values and handle sorting and management for you, so you can focus on writing the logic that works with the data rather than on bookkeeping.

</template>
<template #vi>

Dữ liệu không phải lúc nào cũng đến theo từng mảnh gọn gàng. Các chương trình thực tế xử lý những tải, đống và bộ dữ liệu lớn — và đó là nơi enum và collection xuất hiện. Enum định nghĩa một tập hợp cố định các giá trị hợp lệ để phân loại dữ liệu. Collection là các đối tượng lưu trữ nhiều giá trị và xử lý việc sắp xếp và quản lý thay bạn, để bạn có thể tập trung vào viết logic làm việc với dữ liệu thay vì lo sổ sách.

</template>
</Parallel>

<BiHeading :level="2" anchor="strings-for-categories" en="Strings don't always work for storing categories" vi="Chuỗi không phải lúc nào cũng phù hợp để lưu danh mục" />

<Parallel>
<template #en>

A `Card` class with `string` properties for `Suit` and `Value` compiles fine, but nothing stops you from creating `new Card("Duchess", "Roses")` or `new Card("Fourteen", "Bats")`. Those strings are nonsense as playing-card data. You could add validation code to the constructor, but wouldn't it be better if the compiler caught invalid values before the program ever ran?

</template>
<template #vi>

Class `Card` với thuộc tính `string` cho `Suit` và `Value` biên dịch được, nhưng không có gì ngăn bạn tạo `new Card("Duchess", "Roses")` hay `new Card("Fourteen", "Bats")`. Những chuỗi đó là vô nghĩa khi dùng làm dữ liệu bài. Bạn có thể thêm code kiểm tra vào constructor, nhưng chẳng phải tốt hơn nếu trình biên dịch bắt các giá trị không hợp lệ trước khi chương trình chạy?

</template>
</Parallel>

<BiHeading :level="2" anchor="enums-intro" en="Enums let you work with a set of valid values" vi="Enum cho phép bạn làm việc với tập hợp giá trị hợp lệ" />

<Parallel>
<template #en>

An enum (enumeration type) is a type that allows only a specific set of values. Declaring `enum Suits { Clubs, Diamonds, Hearts, Spades }` creates a new type called `Suits`. The compiler will reject any code that tries to use a value that is not in the enum — it is a compile-time check, not a runtime check. You use an enum value the same way you use any constant: `Suits.Hearts`.

</template>
<template #vi>

Enum (kiểu liệt kê) là kiểu chỉ cho phép một tập hợp giá trị cụ thể. Khai báo `enum Suits { Clubs, Diamonds, Hearts, Spades }` tạo ra kiểu mới tên `Suits`. Trình biên dịch sẽ từ chối bất kỳ code nào cố dùng giá trị không có trong enum — đây là kiểm tra lúc biên dịch, không phải lúc chạy. Bạn dùng giá trị enum giống như dùng hằng số: `Suits.Hearts`.

</template>
</Parallel>

<BiHeading :level="2" anchor="enum-defines-type" en="An enum defines a new type" vi="Enum định nghĩa kiểu mới" />

<Parallel>
<template #en>

Because an enum is a type, you can use it everywhere a type is expected: as a variable type, as a method parameter, as an array element type, and as a property type. You compare enum values with `==`. An enum's `ToString` method returns the value's name as a string, so `Suits.Spades.ToString()` returns `"Spades"`. The compiler enforces that you only use values that belong to the enum — `IsItAHeart(Suits.Oxen)` will not compile.

</template>
<template #vi>

Vì enum là kiểu, bạn có thể dùng nó ở bất cứ đâu một kiểu được mong đợi: làm kiểu biến, làm tham số method, làm kiểu phần tử mảng, và làm kiểu thuộc tính. Bạn so sánh giá trị enum bằng `==`. Method `ToString` của enum trả về tên giá trị dưới dạng chuỗi, vì vậy `Suits.Spades.ToString()` trả về `"Spades"`. Trình biên dịch bắt buộc bạn chỉ dùng các giá trị thuộc enum — `IsItAHeart(Suits.Oxen)` sẽ không biên dịch được.

</template>
</Parallel>

<BiHeading :level="2" anchor="enums-represent-numbers" en="Enums let you represent numbers with names" vi="Enum cho phép biểu diễn số bằng tên" />

<Parallel>
<template #en>

You can assign explicit integer values to enum members. This is useful when the numbers have meaning — for example, card face values. Setting `Ace = 1, Two = 2, ..., King = 13` means you can cast between the enum and an `int`. Casting `(Values)random.Next(1, 14)` gives you a random `Values` enum value, and casting an enum value back to `int` gives you its numeric representation.

</template>
<template #vi>

Bạn có thể gán giá trị số nguyên tường minh cho các thành viên enum. Điều này hữu ích khi các số có ý nghĩa — ví dụ, giá trị mặt bài. Đặt `Ace = 1, Two = 2, ..., King = 13` có nghĩa là bạn có thể ép kiểu giữa enum và `int`. Ép kiểu `(Values)random.Next(1, 14)` cho bạn giá trị enum `Values` ngẫu nhiên, và ép kiểu ngược một giá trị enum về `int` cho bạn biểu diễn số của nó.

</template>
</Parallel>

<CodeCaption en="Card class using Suits and Values enums" vi="Class Card dùng enum Suits và Values" />

```csharp
enum Suits  { Clubs, Diamonds, Hearts, Spades }
enum Values { Ace=1, Two=2, Three=3, Four=4, Five=5, Six=6, Seven=7,
              Eight=8, Nine=9, Ten=10, Jack=11, Queen=12, King=13 }

class Card {
    public Values Value { get; private set; }
    public Suits  Suit  { get; private set; }
    public Card(Values value, Suits suit) { Value = value; Suit = suit; }
    public string Name => $"{Value} of {Suit}";
}

// Tạo bài ngẫu nhiên:
Card card = new Card((Values)random.Next(1, 14), (Suits)random.Next(4));
```

<BiHeading :level="2" anchor="arrays-annoying" en="Arrays can be annoying to work with" vi="Mảng có thể khó chịu khi làm việc" />

<Parallel>
<template #en>

An array works well for a fixed-size list. Problems appear as soon as you need to add or remove elements. To add a card to the middle of an array, you have to resize the array, shift every element after the insertion point, and update a count variable. Removing from the middle is equally messy. The `Array.Resize` method helps but still requires you to manage the count manually.

</template>
<template #vi>

Mảng hoạt động tốt cho danh sách kích thước cố định. Vấn đề xuất hiện ngay khi bạn cần thêm hoặc xóa phần tử. Để thêm một lá bài vào giữa mảng, bạn phải thay đổi kích thước mảng, dịch chuyển mọi phần tử sau điểm chèn, và cập nhật biến đếm. Xóa khỏi giữa cũng rắc rối không kém. Method `Array.Resize` giúp ích nhưng vẫn yêu cầu bạn quản lý số đếm thủ công.

</template>
</Parallel>

<BiHeading :level="2" anchor="lists-intro" en="Lists make it easy to store collections of anything" vi="List giúp dễ dàng lưu trữ collection của bất cứ thứ gì" />

<Parallel>
<template #en>

`List<T>` is the most common collection class. It handles resizing automatically, provides `Add`, `Remove`, `Insert`, `Contains`, and many other methods, and lets you access any element by index with `[]`. The `<T>` is a type parameter: `List<Card>` is a list that can only hold `Card` objects, `List<int>` holds ints, and so on. Any class that extends the list's type — or implements its interface if you use an interface type — can be stored in the list.

</template>
<template #vi>

`List<T>` là collection class phổ biến nhất. Nó tự động xử lý việc thay đổi kích thước, cung cấp `Add`, `Remove`, `Insert`, `Contains`, và nhiều method khác, đồng thời cho phép bạn truy cập bất kỳ phần tử nào theo chỉ số bằng `[]`. `<T>` là tham số kiểu: `List<Card>` là list chỉ có thể chứa đối tượng `Card`, `List<int>` chứa int, và tương tự. Bất kỳ class nào mở rộng kiểu của list — hoặc cài đặt interface của nó nếu bạn dùng kiểu interface — đều có thể được lưu trong list.

</template>
</Parallel>

<CodeCaption en="Creating and using a List" vi="Tạo và dùng List" />

```csharp
List<Card> cards = new List<Card>();
cards.Add(new Card(Values.Ace, Suits.Spades));
cards.Add(new Card(Values.King, Suits.Hearts));

int count   = cards.Count;           // số phần tử
Card first  = cards[0];              // truy cập theo chỉ số
bool hasIt  = cards.Contains(first); // true
cards.Remove(first);                 // xóa theo giá trị
```

<Parallel>
<template #en>

Compared to arrays, lists are far more flexible: you never need to specify a size upfront, `Count` always reflects the actual number of items, and `Contains` is a built-in method rather than a manual loop. The trade-off is a small memory and CPU overhead — negligible for almost every real program. Arrays are still used where you receive raw byte data from .NET APIs, but for general-purpose data storage, `List<T>` is the better choice.

</template>
<template #vi>

So với mảng, list linh hoạt hơn nhiều: bạn không bao giờ cần chỉ định kích thước trước, `Count` luôn phản ánh số phần tử thực tế, và `Contains` là method tích hợp sẵn thay vì vòng lặp thủ công. Sự đánh đổi là bộ nhớ và CPU thêm nhỏ — không đáng kể với hầu hết chương trình thực tế. Mảng vẫn được dùng khi bạn nhận dữ liệu byte thô từ .NET API, nhưng với mục đích lưu trữ dữ liệu chung, `List<T>` là lựa chọn tốt hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="deck-with-array" en="We could use an array to create a deck of cards..." vi="Có thể dùng mảng để tạo bộ bài..." />

<Parallel>
<template #en>

A `Deck` class backed by a `Card[52]` array and two nested `for` loops can initialize a full deck. But adding a shuffle method, a deal method, or an insert-at-position method becomes cumbersome quickly. Removing a card from the middle means shifting every subsequent element back one position. A `List<Card>` inside the `Deck` class handles all of that with single-line method calls.

</template>
<template #vi>

Class `Deck` được hỗ trợ bởi mảng `Card[52]` và hai vòng lặp `for` lồng nhau có thể khởi tạo bộ bài đầy đủ. Nhưng thêm method xáo bài, chia bài, hay chèn vào vị trí cụ thể nhanh chóng trở nên cồng kềnh. Xóa lá bài khỏi giữa có nghĩa là phải dịch chuyển mọi phần tử tiếp theo lùi một vị trí. `List<Card>` bên trong class `Deck` xử lý tất cả điều đó bằng các lời gọi method một dòng.

</template>
</Parallel>

<CalloutBox type="note">

**Q: So why would I ever use an array instead of a list?**

A: Lists are almost always the right choice for general-purpose data storage. The main exception is when you're working with raw byte data — many .NET APIs return `byte[]` arrays. It is easy to convert between them: call `list.ToArray()` to get an array, or use `new List<T>(array)` to build a list from an array.

**Q: What makes a collection generic?**

A: The `<T>` notation means the class works the same way no matter what type fills in for `T`. A `List<Shoe>`, a `List<Card>`, and a `List<int>` are all the same class under the hood — just specialized for different element types. The compiler enforces the type at compile time, so you can't accidentally put a `Shoe` into a `List<Card>`.

</CalloutBox>
