---
title: "Creating and Using Objects"
description: "Class builds object, methods/fields, instance, heap memory, readable code, intuitive names, refactoring"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng ứng dụng chọn bài</span><span class=\"nav-en\">Building the Card Picker App</span></span>"
  link: "/ch03/card-picker"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Bộ nhớ, field và refactoring</span><span class=\"nav-en\">Memory, Fields, and Refactoring</span></span>"
  link: "/ch03/memory-fields"
---

<BiHeading :level="2" anchor="class-builds-object" en="You use a class to build an object" vi="Bạn dùng class để tạo đối tượng" />

<Parallel>
<template #en>

A class is like a blueprint for an object. A blueprint defines the layout of a house; you can use one blueprint to build any number of houses. In the same way, a class defines its members — its fields and methods — and you can use one class to create any number of objects. When you create a new object from a class, it is called an **instance** of that class, and the act of creating it is called **instantiating** the class.

</template>
<template #vi>

Class giống như bản thiết kế cho một đối tượng. Bản thiết kế định nghĩa bố cục của một ngôi nhà; bạn có thể dùng một bản thiết kế để xây bất kỳ số lượng ngôi nhà nào. Tương tự như vậy, một class định nghĩa các thành viên của nó — các field và method — và bạn có thể dùng một class để tạo bất kỳ số lượng đối tượng nào. Khi bạn tạo một đối tượng mới từ class, nó được gọi là **thực thể** (instance) của class đó, và hành động tạo ra nó được gọi là **khởi tạo** (instantiate) class.

</template>
</Parallel>

<Parallel>
<template #en>

Use the `new` keyword to create an instance. Declare a variable using the class as the type, then assign a new instance to it:

</template>
<template #vi>

Dùng từ khóa `new` để tạo một thực thể. Khai báo một biến với class làm kiểu, rồi gán một thực thể mới vào nó:

</template>
</Parallel>

<CodeCaption en="Creating an instance with the new keyword" vi="Tạo đối tượng với từ khóa new" />

```csharp
House mapleDrive115 = new House();
```

<BiHeading :level="2" anchor="methods-fields" en="Methods are what an object does. Fields are what it knows." vi="Method là những gì đối tượng làm. Field là những gì nó biết." />

<Parallel>
<template #en>

Each instance gets all the methods defined in the class, plus its own independent copy of every instance field. When Ana's game creates three enemies, each has its own `Health` field, its own `Location` field, and so on. Calling `enemy2.StopSearching()` only affects the `enemy2` instance — the other two are unchanged. That independence is the whole point of instances.

</template>
<template #vi>

Mỗi thực thể nhận tất cả các method được định nghĩa trong class, cộng với bản sao độc lập của mọi instance field. Khi game của Ana tạo ba kẻ thù, mỗi kẻ có `Health` field riêng, `Location` field riêng, và như vậy. Gọi `enemy2.StopSearching()` chỉ ảnh hưởng đến thực thể `enemy2` — hai cái còn lại không thay đổi. Sự độc lập đó chính là bản chất của các thực thể.

</template>
</Parallel>

<Parallel>
<template #en>

When a field is declared with the `static` keyword, there is only **one** copy shared by all instances. Static methods can be called without an instance at all — you call them on the class name itself, like `CardPicker.PickSomeCards(5)`. If you mark an entire class as `static`, all its members must be static too.

</template>
<template #vi>

Khi một field được khai báo với từ khóa `static`, chỉ có **một** bản sao được chia sẻ bởi tất cả các thực thể. Static method có thể được gọi mà hoàn toàn không cần thực thể — bạn gọi chúng trực tiếp trên tên class, như `CardPicker.PickSomeCards(5)`. Nếu bạn đánh dấu toàn bộ class là `static`, tất cả thành viên của nó cũng phải là static.

</template>
</Parallel>

<BiHeading :level="2" anchor="heap" en="Objects live on the heap" vi="Đối tượng sống trên heap" />

<Parallel>
<template #en>

When your program creates an object with a `new` statement, C# immediately reserves space in a region of memory called the **heap**. The heap starts empty. Each `new` statement adds a new object to it. The variable that holds the object stores a reference to that location in the heap. Multiple variables can hold references to the same object.

</template>
<template #vi>

Khi chương trình tạo một đối tượng bằng câu lệnh `new`, C# lập tức đặt chỗ trong một vùng bộ nhớ gọi là **heap**. Heap ban đầu trống rỗng. Mỗi câu lệnh `new` thêm một đối tượng mới vào đó. Biến chứa đối tượng lưu trữ một tham chiếu đến vị trí đó trong heap. Nhiều biến có thể giữ tham chiếu đến cùng một đối tượng.

</template>
</Parallel>

<BiHeading :level="2" anchor="readable-code" en="Make your code readable with intuitive names" vi="Làm cho code dễ đọc bằng tên gọi trực quan" />

<Parallel>
<template #en>

You are constantly making choices about how to structure code. Those choices affect how easy the code is to read and maintain. Here is a compact chunk of code from a control program for a candy bar machine:

</template>
<template #vi>

Bạn liên tục đưa ra các lựa chọn về cách cấu trúc code. Những lựa chọn đó ảnh hưởng đến mức độ dễ đọc và bảo trì của code. Đây là một đoạn code ngắn gọn từ chương trình điều khiển máy bán kẹo:

</template>
</Parallel>

<CodeCaption en="Hard-to-read code with cryptic names" vi="Code khó đọc với tên viết tắt" />

```csharp
int t = m.chkTemp();
if (t > 160)
{
    T tb = new T();
    tb.clsTrpV(2);
    ics.Fill();
    ics.Vent();
    m.airsyschk();
}
```

<Parallel>
<template #en>

The code is technically correct but nearly impossible to understand at a glance. The variable names (`tb`, `ics`, `m`), the class name (`T`), and the method names (`chkTemp`, `clsTrpV`) give no hint about what anything does. Comments help a little, but much better is choosing names that make the purpose obvious. After renaming, the same logic becomes self-explanatory:

</template>
<template #vi>

Code về mặt kỹ thuật là đúng nhưng gần như không thể hiểu ngay trong một cái nhìn. Tên biến (`tb`, `ics`, `m`), tên class (`T`), và tên method (`chkTemp`, `clsTrpV`) không gợi lên bất kỳ manh mối nào về chúng làm gì. Thêm comment sẽ giúp ít nhiều, nhưng tốt hơn nhiều là chọn tên rõ nghĩa ngay từ đầu. Sau khi đổi tên, cùng một logic trở nên tự giải thích:

</template>
</Parallel>

<CodeCaption en="Same logic with descriptive names" vi="Cùng logic với tên mô tả rõ ràng" />

```csharp
public void ThreeMinuteCheck()
{
    if (IsNougatTooHot())
    {
        DoCICSVentProcedure();
    }
}
```

<BiHeading :level="2" anchor="refactoring" en="Refactoring: change the structure without changing the behavior" vi="Refactoring: thay đổi cấu trúc mà không thay đổi hành vi" />

<Parallel>
<template #en>

The process of changing the structure of code without altering what it does is called **refactoring**. Advanced developers refactor constantly. They move code into well-named methods, rename variables, and split or merge classes any time the existing structure is not obvious. It is worth doing now, because readable code is far easier to extend an hour, a month, or a year later.

</template>
<template #vi>

Quá trình thay đổi cấu trúc code mà không làm thay đổi những gì nó thực hiện được gọi là **refactoring** (tái cấu trúc). Các lập trình viên giỏi liên tục refactor. Họ chuyển code vào các method có tên tốt, đổi tên biến, và tách hoặc gộp class bất cứ khi nào cấu trúc hiện tại không rõ ràng. Đây là việc đáng làm ngay, vì code dễ đọc dễ mở rộng hơn nhiều sau một giờ, một tháng, hay một năm.

</template>
</Parallel>

<Parallel>
<template #en>

A few guidelines for designing intuitive classes: think about the real-world things your program models; use descriptive names for classes and methods so their purpose is clear without reading the body; look for similarities between classes that could be merged; and start class names with an uppercase letter and variables with a lowercase one so it is easy to tell a static method call from an instance variable at a glance.

</template>
<template #vi>

Một vài hướng dẫn để thiết kế class trực quan: hãy nghĩ về những thứ có thật trong cuộc sống mà chương trình của bạn mô phỏng; dùng tên mô tả cho class và method sao cho mục đích của chúng rõ ràng mà không cần đọc phần thân; tìm những điểm tương đồng giữa các class có thể gộp lại; và bắt đầu tên class bằng chữ hoa, tên biến bằng chữ thường để dễ phân biệt ngay một lời gọi static method với một biến thực thể.

</template>
</Parallel>

<BiHeading :level="2" anchor="xml-docs" en="IDE Tip: XML documentation comments" vi="Mẹo IDE: Chú thích tài liệu XML" />

<Parallel>
<template #en>

Visual Studio generates XML documentation comment templates automatically. Put your cursor on the line above any method and type `///`. The IDE adds a `<summary>` block, and if the method has parameters and a return type it adds `<param>` and `<returns>` tags as well. Whatever you write inside `<summary>` appears in the IntelliSense pop-up whenever someone calls that method — a small investment that pays off immediately.

</template>
<template #vi>

Visual Studio tự động tạo template chú thích tài liệu XML. Đặt con trỏ ở dòng trên bất kỳ method nào và gõ `///`. IDE thêm một khối `<summary>`, và nếu method có tham số và kiểu trả về nó cũng thêm các thẻ `<param>` và `<returns>`. Bất cứ điều gì bạn viết trong `<summary>` sẽ xuất hiện trong cửa sổ IntelliSense mỗi khi ai đó gọi method đó — một khoản đầu tư nhỏ nhưng mang lại lợi ích ngay lập tức.

</template>
</Parallel>
