---
title: "Override, abstract và interface"
description: "Abstract class, abstract method, abstract properties, Deadly Diamond of Death và lý do không có multiple inheritance"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kế thừa và lớp cơ sở</span><span class=\"nav-en\">Inheritance and Base Classes</span></span>"
  link: "/ch05/inheritance"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Interface là gì và dùng như thế nào</span><span class=\"nav-en\">What Interfaces Are and How to Use Them</span></span>"
  link: "/ch06/interfaces"
---

<BiHeading :level="1" anchor="override-abstract" en="Override, Abstract, and Interfaces" vi="Ghi đè, abstract và interface" />

<Parallel>
<template #en>

Some classes should never be instantiated. In the zoo simulator, you'll instantiate plenty of `Hippo`, `Dog`, and `Lion` objects — but what about the `Animal` base class itself? It turns out that some classes are intentionally incomplete: they exist to share behavior with subclasses, but instantiating them directly would cause problems because the subclasses never got a chance to set the fields or override the methods those classes depend on.

</template>
<template #vi>

Một số class không nên được khởi tạo. Trong trình mô phỏng vườn thú, bạn sẽ khởi tạo nhiều đối tượng `Hippo`, `Dog`, và `Lion` — nhưng còn bản thân class cơ sở `Animal` thì sao? Hóa ra một số class cố ý không hoàn chỉnh: chúng tồn tại để chia sẻ hành vi với các lớp con, nhưng việc khởi tạo chúng trực tiếp sẽ gây ra vấn đề vì các lớp con chưa có cơ hội thiết lập các field hay ghi đè các method mà những class đó phụ thuộc vào.

</template>
</Parallel>

<BiHeading :level="2" anchor="abstract-class" en="An abstract class is an intentionally incomplete class" vi="Abstract class là class cố ý không hoàn chỉnh" />

<Parallel>
<template #en>

C# has a built-in tool for this: an **abstract class**. To make a class abstract, add the `abstract` keyword to the class declaration. Here's what you need to know about abstract classes:

- An abstract class works just like a normal class — it has fields and methods and can inherit from other classes.
- An abstract class can include **abstract members**: method declarations or property declarations without any implementation. Subclasses that extend an abstract class must implement all abstract members (unless they are also abstract).
- Only abstract classes can have abstract members. If you put an abstract method into a class, you must also mark that class `abstract`.
- An abstract class **cannot be instantiated**. Trying to use `new` on an abstract class produces a compiler error. This prevents the category of bugs where someone instantiates a base class that was never meant to stand alone.

</template>
<template #vi>

C# có một công cụ tích hợp cho việc này: **abstract class** (lớp trừu tượng). Để làm cho một class trở thành abstract, thêm từ khóa `abstract` vào phần khai báo class. Đây là những gì bạn cần biết về abstract class:

- Abstract class hoạt động giống như class thông thường — nó có field, method và có thể kế thừa từ class khác.
- Abstract class có thể bao gồm **abstract member** (thành viên trừu tượng): khai báo method hoặc thuộc tính không có cài đặt. Các lớp con mở rộng abstract class phải cài đặt tất cả abstract member (trừ khi chúng cũng là abstract).
- Chỉ abstract class mới có thể có abstract member. Nếu bạn đặt abstract method vào một class, bạn cũng phải đánh dấu class đó là `abstract`.
- Abstract class **không thể được khởi tạo**. Cố dùng `new` trên abstract class tạo ra lỗi biên dịch. Điều này ngăn loại bug xảy ra khi ai đó khởi tạo một class cơ sở vốn không có ý định đứng một mình.

</template>
</Parallel>

<BiHeading :level="2" anchor="abstract-method" en="An abstract method doesn't have a body" vi="Abstract method không có phần thân" />

<Parallel>
<template #en>

An **abstract method** has a declaration but no method body — no curly braces, no statements. Any concrete subclass that extends the abstract class must provide an implementation. The `abstract` keyword also implies `virtual`, so subclasses use `override` when implementing it:

```csharp
abstract class Bird {
    public static Random Randomizer = new Random();
    public abstract Egg[] LayEggs(int numberOfEggs);
}

class Pigeon : Bird {
    public override Egg[] LayEggs(int numberOfEggs) {
        Egg[] eggs = new Egg[numberOfEggs];
        for (int i = 0; i < numberOfEggs; i++)
            eggs[i] = new Egg(Bird.Randomizer.NextDouble() * 2 + 1, "white");
        return eggs;
    }
}
```

If you try to add a body to an abstract method (even an empty one with just `{}`), the compiler gives you an error: abstract methods cannot have a body.

</template>
<template #vi>

**Abstract method** có phần khai báo nhưng không có phần thân — không có dấu ngoặc nhọn, không có câu lệnh. Bất kỳ lớp con cụ thể nào mở rộng abstract class đều phải cung cấp cài đặt. Từ khóa `abstract` cũng ngụ ý `virtual`, vì vậy các lớp con dùng `override` khi cài đặt nó:

```csharp
abstract class Bird {
    public static Random Randomizer = new Random();
    public abstract Egg[] LayEggs(int numberOfEggs);
}

class Pigeon : Bird {
    public override Egg[] LayEggs(int numberOfEggs) {
        Egg[] eggs = new Egg[numberOfEggs];
        for (int i = 0; i < numberOfEggs; i++)
            eggs[i] = new Egg(Bird.Randomizer.NextDouble() * 2 + 1, "white");
        return eggs;
    }
}
```

Nếu bạn cố thêm phần thân vào abstract method (ngay cả một phần rỗng chỉ với `{}`), trình biên dịch báo lỗi: abstract method không thể có phần thân.

</template>
</Parallel>

<BiHeading :level="2" anchor="abstract-properties" en="Abstract properties work just like abstract methods" vi="Abstract property hoạt động giống abstract method" />

<Parallel>
<template #en>

Abstract properties declare their accessors without defining them. Their syntax looks like automatic properties, but they're not — they have no implementation at all and must be implemented by concrete subclasses:

```csharp
abstract class Bee {
    public abstract float CostPerShift { get; }
    public string Job { get; private set; }

    public Bee(string job) { Job = job; }

    public void WorkTheNextShift() {
        if (HoneyVault.ConsumeHoney(CostPerShift)) {
            DoJob();
        }
    }

    protected abstract void DoJob();
}
```

Abstract properties can have a `get` accessor, a `set` accessor, or both. Neither accessor can have a method body in the abstract class. Any concrete subclass must override all abstract properties and methods.

</template>
<template #vi>

Abstract property khai báo accessor của chúng mà không định nghĩa chúng. Cú pháp của chúng trông giống automatic property, nhưng không phải — chúng không có cài đặt nào cả và phải được cài đặt bởi các lớp con cụ thể:

```csharp
abstract class Bee {
    public abstract float CostPerShift { get; }
    public string Job { get; private set; }

    public Bee(string job) { Job = job; }

    public void WorkTheNextShift() {
        if (HoneyVault.ConsumeHoney(CostPerShift)) {
            DoJob();
        }
    }

    protected abstract void DoJob();
}
```

Abstract property có thể có accessor `get`, accessor `set`, hoặc cả hai. Không accessor nào có thể có phần thân method trong abstract class. Bất kỳ lớp con cụ thể nào đều phải ghi đè tất cả abstract property và method.

</template>
</Parallel>

<BiHeading :level="2" anchor="why-abstract" en="Why use abstract classes?" vi="Tại sao dùng abstract class?" />

<Parallel>
<template #en>

Making a base class abstract doesn't change how the class behaves — it only adds a constraint that prevents instantiation and enables abstract members. The benefit is **fail-fast behavior**: if someone tries to create an instance of a class that was never meant to stand alone (like `PlanetMission` with zero-initialized fields), they get a clear compiler error instead of a subtle runtime exception when those uninitialized fields cause a divide-by-zero.

Keywords like `abstract` and `private` make it harder to build code that breaks the design. That might seem counterintuitive when you're first learning — why add more restrictions that cause more compiler errors? The answer is that a compiler error you get immediately is far easier to fix than the subtle runtime bug it prevents.

</template>
<template #vi>

Làm cho class cơ sở trở thành abstract không thay đổi cách class đó hoạt động — nó chỉ thêm một ràng buộc ngăn khởi tạo và cho phép abstract member. Lợi ích là **hành vi thất bại nhanh** (fail-fast): nếu ai đó cố tạo thực thể của một class vốn không có ý định đứng một mình (như `PlanetMission` với các field được khởi tạo về 0), họ nhận được lỗi biên dịch rõ ràng thay vì exception runtime tinh vi khi các field chưa khởi tạo đó gây ra lỗi chia cho không.

Các từ khóa như `abstract` và `private` làm cho việc xây dựng code phá vỡ thiết kế trở nên khó hơn. Điều đó có thể phản trực giác khi bạn mới học — tại sao thêm nhiều hạn chế gây ra nhiều lỗi biên dịch hơn? Câu trả lời là lỗi biên dịch bạn nhận được ngay lập tức dễ sửa hơn nhiều so với bug runtime tinh vi mà nó ngăn chặn.

</template>
</Parallel>

<BiHeading :level="2" anchor="deadly-diamond" en="The Deadly Diamond of Death" vi="Kim cương chết chóc" />

<Parallel>
<template #en>

Inheritance is useful because you define a method once in a base class and it automatically appears in each subclass. What if you want one subclass to inherit from two base classes? That's called **multiple inheritance** — and C# doesn't allow it. The reason is a classic problem known as the **Deadly Diamond of Death** (some developers just call it the "diamond problem").

Imagine an `Appliance` class with an abstract `TurnOn` method. It has two subclasses: `Oven` (with a `Temperature` property and its own implementation of `TurnOn`) and `Toaster` (with a `SlicesOfBread` property and its own implementation of `TurnOn`). Now you want to create a `ToasterOven` that inherits from both. Which version of `TurnOn` does `ToasterOven` inherit — the one from `Oven` or the one from `Toaster`? There's no way to know. That ambiguity is exactly why C# does not allow multiple inheritance.

</template>
<template #vi>

Kế thừa hữu ích vì bạn định nghĩa method một lần trong class cơ sở và nó tự động xuất hiện trong mỗi lớp con. Nếu bạn muốn một lớp con kế thừa từ hai class cơ sở thì sao? Đó được gọi là **đa kế thừa** (multiple inheritance) — và C# không cho phép điều đó. Lý do là một vấn đề kinh điển được gọi là **Deadly Diamond of Death** (Kim cương chết chóc, một số nhà phát triển gọi đơn giản là "vấn đề hình thoi").

Hãy tưởng tượng một class `Appliance` với abstract method `TurnOn`. Nó có hai lớp con: `Oven` (với thuộc tính `Temperature` và cài đặt riêng của `TurnOn`) và `Toaster` (với thuộc tính `SlicesOfBread` và cài đặt riêng của `TurnOn`). Giờ bạn muốn tạo `ToasterOven` kế thừa từ cả hai. `ToasterOven` kế thừa phiên bản nào của `TurnOn` — phiên bản từ `Oven` hay từ `Toaster`? Không có cách nào biết. Sự mơ hồ đó chính xác là lý do tại sao C# không cho phép đa kế thừa.

</template>
</Parallel>

<BiHeading :level="2" anchor="refactoring" en="Refactoring: improving code without changing its behavior" vi="Refactoring: cải thiện code mà không thay đổi hành vi" />

<Parallel>
<template #en>

Going back to code you already wrote and making improvements — without modifying its behavior — is called **refactoring**. That's exactly what happened when you updated the `WeaponDamage`/`SwordDamage`/`ArrowDamage` hierarchy: you changed the structure of the classes (moving shared code into a base class, adding `abstract` where appropriate) without changing what the program does. Refactoring is a habit worth developing. After you finish a feature, take a few minutes to re-read what you wrote. Look for things you would do differently the second time around.

</template>
<template #vi>

Quay lại code bạn đã viết và cải thiện — mà không sửa đổi hành vi của nó — được gọi là **refactoring** (tái cấu trúc). Đó chính xác là điều đã xảy ra khi bạn cập nhật phân cấp `WeaponDamage`/`SwordDamage`/`ArrowDamage`: bạn thay đổi cấu trúc của các class (chuyển code chung vào class cơ sở, thêm `abstract` ở những chỗ phù hợp) mà không thay đổi những gì chương trình thực hiện. Refactoring là thói quen đáng xây dựng. Sau khi hoàn thành một tính năng, hãy dành vài phút đọc lại những gì bạn đã viết. Tìm kiếm những thứ bạn sẽ làm khác đi lần thứ hai.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Does marking a class abstract change the way it behaves?**

No. When you add `abstract` to the class declaration, the C# compiler does two things: prevents you from using the class in a `new` statement, and allows you to include abstract members. The class otherwise behaves exactly like any other class.

**Q: What's the difference between 'defining' and 'implementing' an abstract member?**

When you use `abstract` to declare a method or property (without a body) in an abstract class, you are **defining** it. When you add a complete method or property with the same signature in a concrete subclass, you are **implementing** it.

**Q: Can abstract methods have any access modifier?**

Yes. An abstract method can be `public`, `protected`, or `private`. The concrete subclass that implements it must use the same access modifier.

</CalloutBox>
