---
title: "Mảng và null"
description: "Arrays, array length, null, tabletop games và WPF Sloppy Joe's project"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Biến tham chiếu và đối tượng</span><span class=\"nav-en\">Reference Variables and Objects</span></span>"
  link: "/ch04/references"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Private, public và property</span><span class=\"nav-en\">Private, Public, and Properties</span></span>"
  link: "/ch05/access-modifiers"
---

<BiHeading :level="1" anchor="arrays-null" en="Arrays and Null" vi="Mảng và null" />

<Parallel>
<template #en>

Strings and arrays are different from the other data types you've seen because they're the only ones without a set size. If you have to keep track of a lot of data of the same type — like a list of prices or a group of dogs — you can do it in an **array**. What makes an array special is that it's a group of variables treated as one object. An array gives you a way of storing and changing more than one piece of data without having to keep track of each variable individually.

</template>
<template #vi>

Chuỗi và mảng khác với các kiểu dữ liệu khác bạn đã thấy vì chúng là những kiểu duy nhất không có kích thước cố định. Nếu bạn phải theo dõi nhiều dữ liệu cùng kiểu — như một danh sách giá hoặc một nhóm con chó — bạn có thể làm điều đó bằng một **mảng** (array). Điều làm cho mảng đặc biệt là nó là một nhóm các biến được coi là một đối tượng duy nhất. Mảng cho bạn cách lưu trữ và thay đổi nhiều hơn một mảnh dữ liệu mà không phải theo dõi từng biến riêng lẻ.

</template>
</Parallel>

<BiHeading :level="2" anchor="declare-array" en="Declaring and creating arrays" vi="Khai báo và tạo mảng" />

<Parallel>
<template #en>

When you create an array, you declare it with a name and a type — except the type is followed by square brackets. Use the `new` keyword to create the array and specify its length. Arrays are objects, so an array variable is a kind of reference variable. In C#, arrays are **zero-based**: the first element has index 0.

```csharp
// Declare a new 7-element decimal array
decimal[] prices = new decimal[7];
prices[0] = 12.37M;
prices[1] = 6_193.70M;
prices[3] = 1193.60M;
prices[4] = 58_000_000_000M;
prices[5] = 72.19M;
prices[6] = 74.8M;
// prices[2] was never set, so it remains the default value of 0
```

The `prices` variable is a reference, just like any other object reference. The object it points to is an array of decimal values, all in one chunk on the heap.

</template>
<template #vi>

Khi tạo một mảng, bạn khai báo nó với tên và kiểu — ngoại trừ kiểu được theo sau bởi dấu ngoặc vuông. Dùng từ khóa `new` để tạo mảng và chỉ định độ dài của nó. Mảng là đối tượng, vì vậy biến mảng là một loại biến tham chiếu. Trong C#, mảng **đánh số từ 0** (zero-based): phần tử đầu tiên có chỉ số 0.

```csharp
// Khai báo mảng decimal mới 7 phần tử
decimal[] prices = new decimal[7];
prices[0] = 12.37M;
prices[1] = 6_193.70M;
prices[3] = 1193.60M;
prices[4] = 58_000_000_000M;
prices[5] = 72.19M;
prices[6] = 74.8M;
// prices[2] chưa bao giờ được gán, nên nó giữ giá trị mặc định là 0
```

Biến `prices` là một tham chiếu, giống như bất kỳ tham chiếu đối tượng nào khác. Đối tượng nó trỏ đến là một mảng giá trị decimal, tất cả trong một vùng liên tục trên heap.

</template>
</Parallel>

<BiHeading :level="2" anchor="array-of-objects" en="Arrays can contain reference variables" vi="Mảng có thể chứa biến tham chiếu" />

<Parallel>
<template #en>

You can create an array of object references just like you create an array of numbers. The line that initializes the array only creates reference variables — it doesn't create any object instances. You still need to use `new` to create each individual object:

```csharp
Dog[] dogs = new Dog[7];
dogs[0] = new Dog();
dogs[5] = new Dog();
// Only two Dog objects exist; dogs[1] through dogs[4] and dogs[6] are null
```

</template>
<template #vi>

Bạn có thể tạo một mảng các tham chiếu đối tượng giống như tạo mảng số. Dòng khởi tạo mảng chỉ tạo các biến tham chiếu — nó không tạo bất kỳ thực thể đối tượng nào. Bạn vẫn cần dùng `new` để tạo từng đối tượng riêng lẻ:

```csharp
Dog[] dogs = new Dog[7];
dogs[0] = new Dog();
dogs[5] = new Dog();
// Chỉ có hai đối tượng Dog tồn tại; dogs[1] đến dogs[4] và dogs[6] là null
```

</template>
</Parallel>

<BiHeading :level="2" anchor="array-length" en="An array's Length property" vi="Thuộc tính Length của mảng" />

<Parallel>
<template #en>

You can find out how many elements are in an array using its `Length` property. If there are seven elements in the array, `prices.Length` returns 7, which means the array elements are numbered 0 to 6. The number inside the brackets when you access an element is called the **index**. The first element has index 0.

You can use `Length` in a `for` loop to iterate over all elements without hard-coding the size:

```csharp
for (int i = 1; i < elephants.Length; i++) {
    if (elephants[i].EarSize > biggestEars.EarSize)
        biggestEars = elephants[i];
}
```

</template>
<template #vi>

Bạn có thể biết có bao nhiêu phần tử trong một mảng bằng thuộc tính `Length` của nó. Nếu có bảy phần tử trong mảng, `prices.Length` trả về 7, nghĩa là các phần tử mảng được đánh số từ 0 đến 6. Số bên trong dấu ngoặc vuông khi bạn truy cập một phần tử được gọi là **chỉ số** (index). Phần tử đầu tiên có chỉ số 0.

Bạn có thể dùng `Length` trong vòng lặp `for` để duyệt qua tất cả các phần tử mà không cần hard-code kích thước:

```csharp
for (int i = 1; i < elephants.Length; i++) {
    if (elephants[i].EarSize > biggestEars.EarSize)
        biggestEars = elephants[i];
}
```

</template>
</Parallel>

<BiHeading :level="2" anchor="null" en="null means a reference points to nothing" vi="null có nghĩa là tham chiếu không trỏ đến đâu" />

<Parallel>
<template #en>

`null` is a special value that means a reference variable isn't pointing to any object. When you create an array of objects, the elements that haven't been assigned yet are `null`. You can also explicitly set a reference to `null` to release the object it was pointing to — once there are no more references to an object, the CLR will eventually garbage-collect it.

The `null` keyword is useful for testing whether a reference has been set before you try to call methods on it. Calling a method on a `null` reference throws a `NullReferenceException` at runtime.

</template>
<template #vi>

`null` là một giá trị đặc biệt có nghĩa là biến tham chiếu không trỏ đến bất kỳ đối tượng nào. Khi bạn tạo một mảng đối tượng, các phần tử chưa được gán đều là `null`. Bạn cũng có thể đặt tường minh một tham chiếu thành `null` để giải phóng đối tượng nó đang trỏ đến — một khi không còn tham chiếu nào đến đối tượng, CLR cuối cùng sẽ garbage-collect nó.

Từ khóa `null` hữu ích để kiểm tra xem tham chiếu đã được gán chưa trước khi bạn cố gọi method trên nó. Gọi method trên một tham chiếu `null` ném ra `NullReferenceException` khi chạy.

</template>
</Parallel>

<BiHeading :level="2" anchor="collection-initializers" en="Collection initializers" vi="Bộ khởi tạo collection" />

<Parallel>
<template #en>

You can initialize an array inline using a **collection initializer** — a comma-delimited list in curly braces following the `new` keyword and the array type. The array type is optional when you're setting a field or variable in the same statement where it's declared:

```csharp
// With explicit type:
string[] breads = new string[] { "rye", "white", "wheat", "pumpernickel" };

// Type inferred from the field declaration:
public string[] Proteins = { "Roast beef", "Salami", "Turkey", "Ham" };
```

</template>
<template #vi>

Bạn có thể khởi tạo mảng ngay trong dòng khai báo bằng **collection initializer** — một danh sách phân tách bởi dấu phẩy trong dấu ngoặc nhọn đặt sau từ khóa `new` và kiểu mảng. Kiểu mảng là tùy chọn khi bạn đang gán cho field hoặc biến trong cùng câu lệnh khai báo:

```csharp
// Với kiểu tường minh:
string[] breads = new string[] { "rye", "white", "wheat", "pumpernickel" };

// Kiểu được suy luận từ khai báo field:
public string[] Proteins = { "Roast beef", "Salami", "Turkey", "Ham" };
```

</template>
</Parallel>

<BiHeading :level="2" anchor="sloppy-joes" en="WPF project: Sloppy Joe's random menu" vi="Dự án WPF: Thực đơn ngẫu nhiên của Sloppy Joe's" />

<Parallel>
<template #en>

The Sloppy Joe's project builds a WPF app that generates a new random menu every time it loads. A `MenuItem` class holds arrays for proteins, condiments, and breads, and a `Generate` method picks random items from each array using `Random.Next(array.Length)` to get a valid random index. The app creates an array of six `MenuItem` instances, adjusts the `Breads` array for items 4 and 5 to bagel varieties only, and displays each generated description and price in a `TextBlock` grid.

A key lesson from this project: the .NET `Random` class is a **pseudo-random number generator** seeded by the system clock. If you create multiple instances of `Random` at nearly the same time, they'll get the same seed and produce the same sequence. The fix is to share a single `static` instance:

```csharp
public static Random Randomizer = new Random();
```

</template>
<template #vi>

Dự án Sloppy Joe's xây dựng một ứng dụng WPF tạo ra thực đơn ngẫu nhiên mới mỗi lần tải. Một class `MenuItem` chứa các mảng cho protein, gia vị và bánh mì, và method `Generate` chọn các mục ngẫu nhiên từ mỗi mảng bằng cách dùng `Random.Next(array.Length)` để có chỉ số ngẫu nhiên hợp lệ. Ứng dụng tạo một mảng sáu thực thể `MenuItem`, điều chỉnh mảng `Breads` cho các mục 4 và 5 chỉ dùng các loại bagel, và hiển thị mô tả và giá của mỗi món đã tạo trong lưới `TextBlock`.

Bài học quan trọng từ dự án này: class `Random` của .NET là **bộ tạo số ngẫu nhiên giả** (pseudo-random number generator) được khởi tạo từ đồng hồ hệ thống. Nếu bạn tạo nhiều thực thể `Random` gần như cùng lúc, chúng sẽ nhận cùng giá trị khởi tạo và tạo ra cùng một chuỗi số. Cách sửa là dùng chung một thực thể `static` duy nhất:

```csharp
public static Random Randomizer = new Random();
```

</template>
</Parallel>

<BiHeading :level="2" anchor="tabletop-games" en="Tabletop games and random numbers" vi="Game trên bàn và số ngẫu nhiên" />

<Parallel>
<template #en>

There's a rich history to tabletop games — and a long history of tabletop games influencing video games, at least as early as the first commercial role-playing game. The first edition of Dungeons and Dragons was released in 1974, and that same year games with names like "dungeon" and "dnd" started appearing on university mainframe computers.

Rolling dice, shuffling cards, spinning spinners, flipping coins — these are all great examples of random number generators. The `Random` class is .NET's random number generator. Your experience using random numbers when playing tabletop games makes it a lot easier to understand what `Random` does and why it's useful. You can use `random.Next(1, 7)` to simulate a die roll (gives 1–6), and `Convert.ToBoolean(random.Next(2))` to simulate a coin flip.

</template>
<template #vi>

Game trên bàn (tabletop game) có lịch sử phong phú — và có lịch sử dài lâu ảnh hưởng đến game điện tử, ít nhất là từ trò chơi nhập vai thương mại đầu tiên. Phiên bản đầu tiên của Dungeons and Dragons được phát hành năm 1974, và cùng năm đó các game có tên như "dungeon" và "dnd" bắt đầu xuất hiện trên các máy tính mainframe của các trường đại học.

Tung xúc xắc, xáo bài, quay spinner, tung đồng xu — tất cả đều là ví dụ tuyệt vời về bộ tạo số ngẫu nhiên. Class `Random` là bộ tạo số ngẫu nhiên của .NET. Kinh nghiệm dùng số ngẫu nhiên khi chơi game trên bàn giúp bạn hiểu dễ hơn nhiều về những gì `Random` làm và tại sao nó hữu ích. Bạn có thể dùng `random.Next(1, 7)` để giả lập tung xúc xắc (cho ra 1–6), và `Convert.ToBoolean(random.Next(2))` để giả lập tung đồng xu.

</template>
</Parallel>
