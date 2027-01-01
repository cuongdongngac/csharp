---
title: "Interfaces, Casting, and 'is'"
description: "Giới thiệu interface trong C#, IClown example, so sánh abstract class và interface, interface references"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Override, abstract và interface</span><span class=\"nav-en\">Override, Abstract, and Interfaces</span></span>"
  link: "/ch05/override-abstract"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Upcasting, downcasting và is</span><span class=\"nav-en\">Upcasting, Downcasting, and is</span></span>"
  link: "/ch06/casting-is"
---

<BiHeading :level="1" anchor="ch06" en="Chapter 6: Interfaces, Casting, and 'is'" vi="Chương 6: Interface, ép kiểu và từ khóa 'is'" />

<Parallel>
<template #en>

Interfaces let unrelated classes do the same job. An interface defines a set of methods and properties that any class implementing it must provide — regardless of where that class sits in the class hierarchy. This gives you a powerful tool for making objects from completely different class trees work together through a common contract.

</template>
<template #vi>

Interface cho phép các class không liên quan thực hiện cùng một công việc. Một interface định nghĩa tập hợp các method và thuộc tính mà bất kỳ class nào cài đặt nó đều phải cung cấp — bất kể class đó nằm ở đâu trong phân cấp class. Điều này cho bạn một công cụ mạnh mẽ để làm cho các đối tượng từ những cây class hoàn toàn khác nhau có thể làm việc cùng nhau thông qua một hợp đồng chung.

</template>
</Parallel>

<Parallel>
<template #en>

The best way to understand interfaces is to start using them. Create a new Console App project and add a `TallGuy` class with a `Name` field, a `Height` field, and a `TalkAboutYourself` method. Then add a new `IClown` interface to the project. Interface names start with an uppercase `I` — that convention makes your code much easier to scan, because IntelliSense shows all .NET interfaces when you type `I` in the editor.

</template>
<template #vi>

Cách tốt nhất để hiểu interface là bắt đầu dùng chúng. Tạo dự án Console App mới và thêm class `TallGuy` với field `Name`, field `Height`, và method `TalkAboutYourself`. Sau đó thêm interface `IClown` mới vào dự án. Tên interface bắt đầu bằng chữ `I` hoa — quy ước đó làm cho code dễ đọc hơn nhiều, vì IntelliSense hiển thị tất cả interface của .NET khi bạn gõ `I` trong editor.

</template>
</Parallel>

<Parallel>
<template #en>

The `IClown` interface requires any implementing class to have a `void` method called `Honk` and a read-only `string` property called `FunnyThingIHave`. You don't add `public` or `abstract` inside an interface because every member is automatically public and abstract. When you add `: IClown` to the `TallGuy` declaration and try to build, the compiler gives you errors for every missing member — that enforcement is exactly the point of an interface.

</template>
<template #vi>

Interface `IClown` yêu cầu bất kỳ class cài đặt nào phải có method `void` tên `Honk` và thuộc tính `string` chỉ đọc tên `FunnyThingIHave`. Bạn không thêm `public` hay `abstract` bên trong interface vì mọi thành viên đều tự động là public và abstract. Khi bạn thêm `: IClown` vào khai báo `TallGuy` và cố build, trình biên dịch báo lỗi cho mọi thành viên còn thiếu — sự bắt buộc đó chính xác là điểm mấu chốt của interface.

</template>
</Parallel>

<CodeCaption en="IClown interface and TallGuy implementation" vi="Interface IClown và cài đặt TallGuy" />

```csharp
interface IClown {
    string FunnyThingIHave { get; }
    void Honk();
}

class TallGuy : IClown {
    public string Name;
    public int Height;
    public string FunnyThingIHave { get { return "big shoes"; } }
    public void Honk() { Console.WriteLine("Honk honk!"); }
    public void TalkAboutYourself() {
        Console.WriteLine($"My name is {Name} and I'm {Height} inches tall.");
    }
}
```

<Parallel>
<template #en>

Once `TallGuy` implements `IClown`, the Main method can call `FunnyThingIHave` and `Honk` on the object. The interface does not prevent the class from having additional members — it just guarantees the presence of the ones it declares. A class can implement multiple interfaces at once by listing them after the colon, separated by commas.

</template>
<template #vi>

Một khi `TallGuy` cài đặt `IClown`, method Main có thể gọi `FunnyThingIHave` và `Honk` trên đối tượng. Interface không ngăn class có thêm thành viên khác — nó chỉ đảm bảo sự hiện diện của những thành viên nó khai báo. Một class có thể cài đặt nhiều interface cùng lúc bằng cách liệt kê chúng sau dấu hai chấm, phân tách bằng dấu phẩy.

</template>
</Parallel>

<BiHeading :level="2" anchor="abstract-vs-interface" en="Abstract class vs. Interface — a head-to-head" vi="Abstract class và Interface — so sánh trực tiếp" />

<Parallel>
<template #en>

Abstract classes and interfaces debate their importance. An abstract class argues that it provides real inheritance — subclasses get actual method bodies and can use `virtual` and `override`. An interface counters that it is more flexible: a class can implement any number of interfaces, while it can only inherit from one base class. Both points are valid, and choosing between them depends on what your design needs.

</template>
<template #vi>

Abstract class và interface tranh luận về tầm quan trọng của mình. Abstract class lập luận rằng nó cung cấp kế thừa thực sự — các lớp con nhận được phần thân method thực tế và có thể dùng `virtual` và `override`. Interface phản bác rằng nó linh hoạt hơn: một class có thể cài đặt bất kỳ số lượng interface nào, trong khi chỉ có thể kế thừa từ một class cơ sở. Cả hai điểm đều có giá trị, và việc chọn giữa chúng phụ thuộc vào những gì thiết kế của bạn cần.

</template>
</Parallel>

<Parallel>
<template #en>

Neither abstract classes nor interfaces can be instantiated directly. The key practical difference: if a class already extends a base class and you need it to share behavior with unrelated classes, an interface is your only option. Abstract classes shine when you want to share concrete method implementations across a family of related classes.

</template>
<template #vi>

Cả abstract class lẫn interface đều không thể được khởi tạo trực tiếp. Sự khác biệt thực tế chính: nếu một class đã mở rộng class cơ sở và bạn cần nó chia sẻ hành vi với các class không liên quan, interface là lựa chọn duy nhất của bạn. Abstract class tỏa sáng khi bạn muốn chia sẻ cài đặt method cụ thể giữa một nhóm các class có liên quan.

</template>
</Parallel>

<BiHeading :level="2" anchor="interface-references" en="You cannot instantiate an interface, but you can reference one" vi="Bạn không thể khởi tạo interface, nhưng có thể tham chiếu đến nó" />

<Parallel>
<template #en>

You can use an interface as a variable type and point that variable at any object whose class implements the interface. Trying to call `new IDefender()` will not compile — the interface has no method bodies, so there is nothing to instantiate. But `IDefender susan = new HiveDefender();` works fine because `HiveDefender` implements `IDefender`.

</template>
<template #vi>

Bạn có thể dùng interface làm kiểu biến và trỏ biến đó đến bất kỳ đối tượng nào có class cài đặt interface. Cố gọi `new IDefender()` sẽ không biên dịch được — interface không có phần thân method, vì vậy không có gì để khởi tạo. Nhưng `IDefender susan = new HiveDefender();` hoạt động tốt vì `HiveDefender` cài đặt `IDefender`.

</template>
</Parallel>

<Parallel>
<template #en>

An interface reference works exactly like any other object reference on the heap. It keeps the object alive (preventing garbage collection) and lets you call the members declared in the interface. You can build arrays of interface references — `IDefender[] defenders = new IDefender[3];` — and fill them with instances of any class that implements the interface. Through those references, you can only access the members the interface declares, even though each underlying object may have many more.

</template>
<template #vi>

Một tham chiếu interface hoạt động giống hệt bất kỳ tham chiếu đối tượng nào khác trên heap. Nó giữ đối tượng còn sống (ngăn garbage collection) và cho phép bạn gọi các thành viên được khai báo trong interface. Bạn có thể xây dựng mảng tham chiếu interface — `IDefender[] defenders = new IDefender[3];` — và điền vào chúng các thực thể của bất kỳ class nào cài đặt interface. Thông qua những tham chiếu đó, bạn chỉ có thể truy cập các thành viên mà interface khai báo, ngay cả khi mỗi đối tượng bên dưới có thể có nhiều thành viên hơn.

</template>
</Parallel>

<CodeCaption en="Using interface references with arrays" vi="Dùng tham chiếu interface với mảng" />

```csharp
HiveDefender bertha = new HiveDefender();
NectarDefender gertie = new NectarDefender();

IDefender captain = bertha;
IDefender def2   = gertie;

IDefender[] defenders = new IDefender[3];
defenders[0] = new HiveDefender();
defenders[1] = bertha;
defenders[2] = captain;
```

<Parallel>
<template #en>

The Beehive Management System refactor illustrates how little code is actually needed to introduce an interface. Adding `IWorker`, making `Bee` implement it, and replacing `Bee` references in `Queen` with `IWorker` references requires changing only a handful of lines. The benefit is immediate: the `Queen` now works with any object that implements `IWorker`, not just `Bee` subclasses — which is exactly the kind of flexibility that opens the door for the `RoboBee 4000` introduced in the next page.

</template>
<template #vi>

Bản tái cấu trúc Beehive Management System minh họa cần bao ít code để đưa interface vào sử dụng. Thêm `IWorker`, làm cho `Bee` cài đặt nó, và thay thế các tham chiếu `Bee` trong `Queen` bằng tham chiếu `IWorker` chỉ yêu cầu thay đổi một vài dòng. Lợi ích là ngay lập tức: `Queen` giờ làm việc với bất kỳ đối tượng nào cài đặt `IWorker`, không chỉ các lớp con của `Bee` — đó chính xác là loại linh hoạt mở ra cánh cửa cho `RoboBee 4000` được giới thiệu ở trang tiếp theo.

</template>
</Parallel>

<BiHeading :level="2" anchor="iworker-job-hack" en="The IWorker Job property is a hack" vi="Thuộc tính Job trong IWorker là giải pháp vá víu" />

<Parallel>
<template #en>

After the refactor, the `Queen` still uses `if (worker.Job == "Egg Care")` to figure out what kind of worker it has. That approach is fragile — a single typo like `"Egg Crae"` creates a bug the compiler cannot catch. Keeping track of an object's type with a string property violates separation of concerns. C# gives you a proper tool for type checking: the `is` keyword.

</template>
<template #vi>

Sau khi tái cấu trúc, `Queen` vẫn dùng `if (worker.Job == "Egg Care")` để xác định loại ong thợ mà mình có. Cách tiếp cận đó dễ vỡ — một lỗi đánh máy như `"Egg Crae"` tạo ra bug mà trình biên dịch không thể phát hiện. Theo dõi kiểu của đối tượng bằng thuộc tính string vi phạm nguyên tắc phân chia trách nhiệm. C# cung cấp cho bạn công cụ phù hợp để kiểm tra kiểu: từ khóa `is`.

</template>
</Parallel>

<Parallel>
<template #en>

The `is` keyword checks an object's actual type at runtime and, if the type matches, assigns a new typed reference in one step. The loop below replaces the fragile string comparison entirely: the compiler will catch a misspelled class name immediately, while a misspelled string would sail through undetected until runtime.

</template>
<template #vi>

Từ khóa `is` kiểm tra kiểu thực tế của đối tượng lúc runtime và, nếu kiểu khớp, gán một tham chiếu có kiểu mới trong một bước. Vòng lặp bên dưới thay thế hoàn toàn phép so sánh chuỗi dễ vỡ: trình biên dịch sẽ bắt ngay tên class bị đánh sai, trong khi chuỗi bị đánh sai sẽ trôi qua mà không phát hiện cho đến runtime.

</template>
</Parallel>

<CodeCaption en="Using 'is' to check type and downcast safely" vi="Dùng 'is' để kiểm tra kiểu và downcast an toàn" />

```csharp
foreach (IWorker worker in workers) {
    if (worker is EggCare eggCareWorker) {
        WorkNightShift(eggCareWorker);
    }
}
```

<Parallel>
<template #en>

The `is` keyword returns `true` if the object referenced by `worker` is an `EggCare` instance. When it does, it creates `eggCareWorker` — a new, correctly-typed reference pointing to the same object. No separate cast is needed, and no `InvalidCastException` can be thrown from this code.

</template>
<template #vi>

Từ khóa `is` trả về `true` nếu đối tượng được tham chiếu bởi `worker` là một thực thể `EggCare`. Khi đó, nó tạo ra `eggCareWorker` — một tham chiếu mới, đúng kiểu, trỏ đến cùng đối tượng. Không cần ép kiểu riêng lẻ, và không có `InvalidCastException` nào có thể bị ném từ code này.

</template>
</Parallel>
