---
title: "Advanced Interfaces and Data Binding"
description: "Interface kế thừa interface, static members, default implementations, data binding, INotifyPropertyChanged, 4 nguyên lý OOP"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Upcasting, downcasting và is</span><span class=\"nav-en\">Upcasting, Downcasting, and is</span></span>"
  link: "/ch06/casting-is"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Enum và List</span><span class=\"nav-en\">Enums and Lists</span></span>"
  link: "/ch07/enums-lists"
---

<BiHeading :level="1" anchor="advanced-interfaces" en="Advanced Interfaces and Data Binding" vi="Interface nâng cao và Data Binding" />

<Parallel>
<template #en>

Interfaces can inherit from other interfaces. When `IDefender` extends `IWorker`, any class that implements `IDefender` must also implement every member from `IWorker`. Interface inheritance is simpler than class inheritance because there are no method bodies to worry about — the inherited interface just accumulates all the members from the interfaces it extends. A class that implements `IDefender` must provide all `IDefender` and all `IWorker` members.

</template>
<template #vi>

Interface có thể kế thừa từ interface khác. Khi `IDefender` mở rộng `IWorker`, bất kỳ class nào cài đặt `IDefender` cũng phải cài đặt mọi thành viên từ `IWorker`. Kế thừa interface đơn giản hơn kế thừa class vì không có phần thân method nào phải lo lắng — interface kế thừa chỉ tích lũy tất cả các thành viên từ các interface nó mở rộng. Class cài đặt `IDefender` phải cung cấp tất cả thành viên của `IDefender` và `IWorker`.

</template>
</Parallel>

<CodeCaption en="Interface inheriting from another interface" vi="Interface kế thừa từ interface khác" />

```csharp
interface IWorker {
    string Job { get; }
    void WorkTheNextShift();
}

interface IDefender : IWorker {
    void Defend();
}
// Bất kỳ class nào cài đặt IDefender phải cung cấp Job, WorkTheNextShift, VÀ Defend.
```

<BiHeading :level="2" anchor="readonly-static-interface" en="Readonly fields and static members in interfaces" vi="Readonly field và static member trong interface" />

<Parallel>
<template #en>

Interfaces can contain static members, including static fields. A `private static` field in an interface belongs to the interface itself, not to any implementing class. This means two interfaces that share a static field — for example, `IClown` and `IScaryClown : IClown` — share a single instance of that field. Static fields declared in an interface are not inherited by classes that implement it, just as with any other static member.

</template>
<template #vi>

Interface có thể chứa static member, bao gồm static field. Field `private static` trong interface thuộc về bản thân interface, không phải bất kỳ class cài đặt nào. Điều này có nghĩa là hai interface chia sẻ static field — ví dụ `IClown` và `IScaryClown : IClown` — chia sẻ một thực thể duy nhất của field đó. Các static field được khai báo trong interface không được kế thừa bởi các class cài đặt nó, giống như bất kỳ static member nào khác.

</template>
</Parallel>

<BiHeading :level="2" anchor="default-implementations" en="Default implementations in interfaces" vi="Cài đặt mặc định trong interface" />

<Parallel>
<template #en>

C# allows interfaces to include methods with a default implementation — a method body right inside the interface. This is especially useful when you want to add a new method to an interface that is already implemented by many classes. Without a default implementation, adding a new abstract method would break every existing implementing class. With a default implementation, existing classes get the new method automatically without any changes.

</template>
<template #vi>

C# cho phép interface bao gồm các method có cài đặt mặc định — phần thân method ngay bên trong interface. Điều này đặc biệt hữu ích khi bạn muốn thêm method mới vào interface đã được nhiều class cài đặt. Không có cài đặt mặc định, việc thêm abstract method mới sẽ phá vỡ mọi class cài đặt hiện có. Với cài đặt mặc định, các class hiện có tự động nhận method mới mà không cần thay đổi gì.

</template>
</Parallel>

<Parallel>
<template #en>

There is an important caveat: a default implementation method is attached to the interface, not inherited by the class. You can only call it through an interface reference. If `NectarCollector` implements `IWorker` and `IWorker` has a default `Buzz` method, then `IWorker worker = new NectarCollector(); worker.Buzz();` compiles fine, but `NectarCollector pearl = new NectarCollector(); pearl.Buzz();` does not compile. The default method is virtual on the interface, not inherited into the class.

</template>
<template #vi>

Có một lưu ý quan trọng: method cài đặt mặc định gắn với interface, không được kế thừa bởi class. Bạn chỉ có thể gọi nó qua tham chiếu interface. Nếu `NectarCollector` cài đặt `IWorker` và `IWorker` có method `Buzz` mặc định, thì `IWorker worker = new NectarCollector(); worker.Buzz();` biên dịch được, nhưng `NectarCollector pearl = new NectarCollector(); pearl.Buzz();` không biên dịch được. Method mặc định là virtual trên interface, không được kế thừa vào class.

</template>
</Parallel>

<BiHeading :level="2" anchor="data-binding" en="Data binding updates WPF controls automatically" vi="Data binding tự động cập nhật điều khiển WPF" />

<Parallel>
<template #en>

Data binding is a WPF feature that keeps a control's property automatically synchronized with a property on an object. When the object's property changes, WPF updates the control without any extra code. To enable this, the object's class must implement the `INotifyPropertyChanged` interface, which lives in `System.ComponentModel`. That interface has a single member: an event called `PropertyChanged`.

</template>
<template #vi>

Data binding là tính năng WPF giữ thuộc tính của điều khiển tự động đồng bộ với thuộc tính trên đối tượng. Khi thuộc tính đối tượng thay đổi, WPF cập nhật điều khiển mà không cần code thêm. Để kích hoạt điều này, class của đối tượng phải cài đặt interface `INotifyPropertyChanged`, nằm trong `System.ComponentModel`. Interface đó có một thành viên duy nhất: một event tên `PropertyChanged`.

</template>
</Parallel>

<Parallel>
<template #en>

Implementing `INotifyPropertyChanged` in the `Queen` class requires three changes. First, add the interface to the class declaration and let the IDE generate the `PropertyChanged` event. Second, add an `OnPropertyChanged` method that invokes the event using the null-conditional `?.` operator. Third, call `OnPropertyChanged("StatusReport")` at the end of `UpdateStatusReport` so WPF is notified whenever the status report changes.

</template>
<template #vi>

Cài đặt `INotifyPropertyChanged` trong class `Queen` yêu cầu ba thay đổi. Đầu tiên, thêm interface vào khai báo class và để IDE tạo event `PropertyChanged`. Thứ hai, thêm method `OnPropertyChanged` gọi event bằng toán tử null-conditional `?.`. Thứ ba, gọi `OnPropertyChanged("StatusReport")` ở cuối `UpdateStatusReport` để WPF được thông báo bất cứ khi nào báo cáo trạng thái thay đổi.

</template>
</Parallel>

<CodeCaption en="Implementing INotifyPropertyChanged in the Queen class" vi="Cài đặt INotifyPropertyChanged trong class Queen" />

```csharp
using System.ComponentModel;

class Queen : Bee, INotifyPropertyChanged {
    public event PropertyChangedEventHandler PropertyChanged;

    protected void OnPropertyChanged(string name) {
        PropertyChanged?.Invoke(this, new PropertyChangedEventArgs(name));
    }

    private void UpdateStatusReport() {
        StatusReport = $"Vault report:\n{HoneyVault.StatusReport}\n" + /* ... */;
        OnPropertyChanged("StatusReport");
    }
}
```

<Parallel>
<template #en>

On the XAML side, add a `<Window.Resources>` section that creates an instance of `Queen` and give the `<Grid>` a `DataContext` attribute pointing to it. Then bind the `TextBox.Text` property to the `StatusReport` property with `Mode=OneWay`. WPF will now update the text box every time `PropertyChanged` is invoked — no code-behind needed for the refresh.

</template>
<template #vi>

Ở phía XAML, thêm mục `<Window.Resources>` tạo thực thể của `Queen` và đặt thuộc tính `DataContext` cho `<Grid>` trỏ vào nó. Rồi ràng buộc thuộc tính `TextBox.Text` với thuộc tính `StatusReport` bằng `Mode=OneWay`. WPF giờ sẽ cập nhật text box mỗi khi `PropertyChanged` được gọi — không cần code-behind nào cho việc làm mới.

</template>
</Parallel>

<Parallel>
<template #en>

In the code-behind, remove the `new Queen()` initializer from the field declaration and instead retrieve the XAML-created instance from the window's `Resources` dictionary: `queen = Resources["queen"] as Queen;`. Also remove the lines that manually assign `statusReport.Text` — data binding handles that automatically now.

</template>
<template #vi>

Trong code-behind, xóa bộ khởi tạo `new Queen()` khỏi khai báo field và thay vào đó lấy thực thể do XAML tạo từ dictionary `Resources` của cửa sổ: `queen = Resources["queen"] as Queen;`. Cũng xóa các dòng gán thủ công `statusReport.Text` — data binding xử lý tự động điều đó rồi.

</template>
</Parallel>

<BiHeading :level="2" anchor="polymorphism" en="Polymorphism means one object can take many forms" vi="Đa hình nghĩa là một đối tượng có thể có nhiều dạng" />

<Parallel>
<template #en>

Polymorphism is the ability to use an instance of one class in a statement or method that expects a different type — a parent class or an interface the class implements. You have been using polymorphism throughout the book. Any time you upcast or downcast, store a subclass reference in a base-class variable, or create an interface reference pointing to a concrete object, you are using polymorphism.

</template>
<template #vi>

Đa hình (polymorphism) là khả năng dùng thực thể của một class trong câu lệnh hoặc method mong đợi kiểu khác — một class cha hay interface mà class đó cài đặt. Bạn đã dùng đa hình xuyên suốt cuốn sách. Bất cứ khi nào bạn upcast hay downcast, lưu tham chiếu lớp con trong biến class cơ sở, hay tạo tham chiếu interface trỏ đến đối tượng cụ thể, bạn đang dùng đa hình.

</template>
</Parallel>

<Parallel>
<template #en>

Four common forms of polymorphism appear repeatedly in C# code: assigning a subclass reference to a superclass variable; passing a subclass object to a method that expects the base class; creating an interface reference pointing to a class that implements it; and downcasting with `is` inside a method that receives a general type. Each form lets you write code that works with a range of types rather than one specific type.

</template>
<template #vi>

Bốn dạng đa hình phổ biến xuất hiện lặp đi lặp lại trong code C#: gán tham chiếu lớp con cho biến lớp cha; truyền đối tượng lớp con vào method mong đợi class cơ sở; tạo tham chiếu interface trỏ đến class cài đặt nó; và downcast bằng `is` bên trong method nhận kiểu tổng quát. Mỗi dạng cho phép bạn viết code hoạt động với nhiều kiểu thay vì một kiểu cụ thể.

</template>
</Parallel>

<BiHeading :level="2" anchor="four-oop-principles" en="The four core principles of object-oriented programming" vi="Bốn nguyên tắc cốt lõi của lập trình hướng đối tượng" />

<Parallel>
<template #en>

Object-oriented programming rests on four principles. **Inheritance** means one class or interface derives from another, gaining its members. **Abstraction** means building a class model that starts with general, abstract classes and refines them into more specific subclasses — modeling the problem domain at the right level of detail. **Encapsulation** means an object tracks its state in private fields and exposes only what other classes need through public properties and methods. **Polymorphism** means taking an object of one type and using it as another — through a parent class reference or an interface reference.

</template>
<template #vi>

Lập trình hướng đối tượng dựa trên bốn nguyên tắc. **Kế thừa** (Inheritance) có nghĩa là một class hay interface dẫn xuất từ class khác, nhận các thành viên của nó. **Trừu tượng hóa** (Abstraction) có nghĩa là xây dựng class model bắt đầu từ các class trừu tượng, tổng quát rồi tinh chỉnh chúng thành các lớp con cụ thể hơn — mô hình hóa miền vấn đề ở mức độ chi tiết phù hợp. **Đóng gói** (Encapsulation) có nghĩa là đối tượng theo dõi trạng thái của mình trong các field private và chỉ hiển thị những gì class khác cần qua các thuộc tính và method public. **Đa hình** (Polymorphism) có nghĩa là lấy đối tượng của một kiểu và dùng nó như kiểu khác — qua tham chiếu class cha hay tham chiếu interface.

</template>
</Parallel>

<Parallel>
<template #en>

You have been applying all four principles since Chapter 5. Before languages like C# arrived, programmers wrote code as one large collection of functions — roughly equivalent to a single static class with only static methods. Object-oriented programming changed that, making it possible to create programs that model the real-world problems they solve. C# is built around OOP, so you have never had to write a program without it.

</template>
<template #vi>

Bạn đã áp dụng cả bốn nguyên tắc từ Chương 5. Trước khi các ngôn ngữ như C# xuất hiện, lập trình viên viết code như một tập hợp lớn các hàm — đại khái tương đương một class tĩnh duy nhất chỉ có static method. Lập trình hướng đối tượng thay đổi điều đó, làm cho việc tạo ra các chương trình mô hình hóa các vấn đề thực tế mà chúng giải quyết trở nên khả thi. C# được xây dựng xung quanh OOP, vì vậy bạn chưa bao giờ phải viết chương trình mà không có nó.

</template>
</Parallel>
