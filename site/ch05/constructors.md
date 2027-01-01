---
title: "Constructor và kiểm soát truy cập"
description: "virtual/override, hiding vs overriding, base keyword, constructors, SwordDamage + ArrowDamage và separation of concerns"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Private, public và property</span><span class=\"nav-en\">Private, Public, and Properties</span></span>"
  link: "/ch05/access-modifiers"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kế thừa và lớp cơ sở</span><span class=\"nav-en\">Inheritance and Base Classes</span></span>"
  link: "/ch05/inheritance"
---

<BiHeading :level="1" anchor="constructors" en="Constructors and Access Control" vi="Constructor và kiểm soát truy cập" />

<Parallel>
<template #en>

The `virtual` and `override` keywords aren't just decoration — they make a real difference in how your program works. The `virtual` keyword tells C# that a member (method, property, or field) can be extended by subclasses. Without it, you can't override it at all. The `override` keyword tells C# that you're extending the member in a subclass. Without `override`, you end up with a completely unrelated method that just happens to have the same name — which is called **hiding** rather than **overriding**.

</template>
<template #vi>

Các từ khóa `virtual` và `override` không chỉ là trang trí — chúng tạo ra sự khác biệt thực sự trong cách chương trình hoạt động. Từ khóa `virtual` nói với C# rằng một thành viên (method, thuộc tính, hoặc field) có thể được mở rộng bởi các lớp con. Không có nó, bạn không thể override nó. Từ khóa `override` nói với C# rằng bạn đang mở rộng thành viên đó trong lớp con. Không có `override`, bạn sẽ có một method hoàn toàn không liên quan mà chỉ tình cờ có cùng tên — điều đó được gọi là **che khuất** (hiding) thay vì **ghi đè** (overriding).

</template>
</Parallel>

<BiHeading :level="2" anchor="hiding-vs-overriding" en="Hiding methods versus overriding methods" vi="Che khuất method so với ghi đè method" />

<Parallel>
<template #en>

When a subclass **hides** a method, it replaces (technically, redeclares) a method in its base class that has the same name. The subclass now has two different methods that share a name: one inherited from its base class, and another defined in the subclass. The one that gets called depends on the type of the reference variable you use to call it.

When a subclass **overrides** a method, the subclass version is always called — regardless of which type of reference variable you use. C# always calls the most specific method. This is the behavior you usually want.

```csharp
// Hiding: only called when referenced as JewelThief
new public void ReturnContents(string contents, SafeOwner owner) { ... }

// Overriding: always called, even when referenced as Locksmith
protected override void ReturnContents(string contents, SafeOwner owner) { ... }
```

Use the `new` keyword when you intend to hide a method, to make your intention explicit and silence the compiler warning. But if you see that warning, pay attention — you probably meant to override, not hide.

</template>
<template #vi>

Khi một lớp con **che khuất** một method, nó thay thế (về mặt kỹ thuật là khai báo lại) một method trong class cơ sở có cùng tên. Lớp con giờ có hai method khác nhau cùng tên: một được kế thừa từ class cơ sở, và một được định nghĩa trong lớp con. Method nào được gọi phụ thuộc vào kiểu của biến tham chiếu bạn dùng để gọi.

Khi một lớp con **ghi đè** một method, phiên bản của lớp con luôn được gọi — bất kể bạn dùng kiểu biến tham chiếu nào. C# luôn gọi method cụ thể nhất. Đây là hành vi bạn thường muốn.

```csharp
// Che khuất: chỉ được gọi khi tham chiếu như JewelThief
new public void ReturnContents(string contents, SafeOwner owner) { ... }

// Ghi đè: luôn được gọi, kể cả khi tham chiếu như Locksmith
protected override void ReturnContents(string contents, SafeOwner owner) { ... }
```

Dùng từ khóa `new` khi bạn có ý định che khuất method, để làm rõ ý định và tắt cảnh báo trình biên dịch. Nhưng nếu bạn thấy cảnh báo đó, hãy chú ý — bạn có thể muốn override chứ không phải hide.

</template>
</Parallel>

<BiHeading :level="2" anchor="base-keyword" en="A subclass can access its base class using the base keyword" vi="Lớp con có thể truy cập class cơ sở bằng từ khóa base" />

<Parallel>
<template #en>

Even when you override a method in your base class, sometimes you still want to run the base class version of it. The `base` keyword lets you call any member of the base class from inside a subclass:

```csharp
class Chameleon : Vertebrate {
    public override void Eat(Food morsel) {
        CatchWithTongue(morsel);
        base.Eat(morsel); // call the Vertebrate.Eat method
    }
}
```

You can't just write `Eat(morsel)` here because that would recursively call `Chameleon.Eat` again. Using `base.Eat(morsel)` explicitly calls the version defined in the superclass.

</template>
<template #vi>

Ngay cả khi bạn ghi đè một method trong class cơ sở, đôi khi bạn vẫn muốn chạy phiên bản của class cơ sở. Từ khóa `base` cho phép bạn gọi bất kỳ thành viên nào của class cơ sở từ bên trong lớp con:

```csharp
class Chameleon : Vertebrate {
    public override void Eat(Food morsel) {
        CatchWithTongue(morsel);
        base.Eat(morsel); // gọi method Vertebrate.Eat
    }
}
```

Bạn không thể chỉ viết `Eat(morsel)` ở đây vì điều đó sẽ đệ quy gọi lại `Chameleon.Eat`. Dùng `base.Eat(morsel)` gọi tường minh phiên bản được định nghĩa trong lớp cha.

</template>
</Parallel>

<BiHeading :level="2" anchor="base-constructor" en="When a base class has a constructor, your subclass needs to call it" vi="Khi class cơ sở có constructor, lớp con cần gọi nó" />

<Parallel>
<template #en>

If a base class has a constructor with parameters, any subclass that extends it must call that constructor using the `base` keyword in the subclass constructor declaration. The `base(...)` call goes after a colon following the constructor's parameter list:

```csharp
class BrokenEgg : Egg {
    public BrokenEgg(string color) : base(0, $"broken {color}") {
        Console.WriteLine("A bird laid a broken egg");
    }
}
```

The subclass constructor can have any number of parameters — they don't have to match the base constructor's parameters. It just needs to pass the correct arguments to the base constructor using `base(...)`.

</template>
<template #vi>

Nếu một class cơ sở có constructor với tham số, bất kỳ lớp con nào mở rộng nó đều phải gọi constructor đó bằng từ khóa `base` trong phần khai báo constructor của lớp con. Lời gọi `base(...)` đặt sau dấu hai chấm theo sau danh sách tham số constructor:

```csharp
class BrokenEgg : Egg {
    public BrokenEgg(string color) : base(0, $"broken {color}") {
        Console.WriteLine("A bird laid a broken egg");
    }
}
```

Constructor của lớp con có thể có bất kỳ số lượng tham số nào — chúng không nhất thiết phải khớp với tham số của constructor cơ sở. Nó chỉ cần truyền các đối số đúng cho constructor cơ sở bằng `base(...)`.

</template>
</Parallel>

<BiHeading :level="2" anchor="weapon-damage-inheritance" en="Redesigning SwordDamage and ArrowDamage with inheritance" vi="Thiết kế lại SwordDamage và ArrowDamage với kế thừa" />

<Parallel>
<template #en>

The `SwordDamage` and `ArrowDamage` classes share nearly all their code. The solution is a `WeaponDamage` base class that contains all the shared members: the `Roll`, `Magic`, `Flaming`, and `Damage` properties, and a `virtual` `CalculateDamage` method (left empty — subclasses override it). Each subclass only needs to implement its own constructor (which calls the base constructor) and `CalculateDamage`:

```csharp
class SwordDamage : WeaponDamage {
    public const int BASE_DAMAGE = 3;
    public const int FLAME_DAMAGE = 2;

    public SwordDamage(int startingRoll) : base(startingRoll) { }

    protected override void CalculateDamage() {
        decimal magicMultiplier = Magic ? 1.75M : 1M;
        Damage = (int)(Roll * magicMultiplier) + BASE_DAMAGE;
        if (Flaming) Damage += FLAME_DAMAGE;
    }
}
```

Because C# always calls the most specific method, the `Roll`, `Magic`, and `Flaming` setters in `WeaponDamage` can call `CalculateDamage()` and they'll automatically call the correct subclass version.

</template>
<template #vi>

Các class `SwordDamage` và `ArrowDamage` chia sẻ gần như toàn bộ code. Giải pháp là một class cơ sở `WeaponDamage` chứa tất cả các thành viên chung: các thuộc tính `Roll`, `Magic`, `Flaming`, và `Damage`, và một method `CalculateDamage` `virtual` (để trống — các lớp con sẽ override). Mỗi lớp con chỉ cần cài đặt constructor riêng (gọi constructor cơ sở) và `CalculateDamage`:

```csharp
class SwordDamage : WeaponDamage {
    public const int BASE_DAMAGE = 3;
    public const int FLAME_DAMAGE = 2;

    public SwordDamage(int startingRoll) : base(startingRoll) { }

    protected override void CalculateDamage() {
        decimal magicMultiplier = Magic ? 1.75M : 1M;
        Damage = (int)(Roll * magicMultiplier) + BASE_DAMAGE;
        if (Flaming) Damage += FLAME_DAMAGE;
    }
}
```

Vì C# luôn gọi method cụ thể nhất, các setter `Roll`, `Magic`, và `Flaming` trong `WeaponDamage` có thể gọi `CalculateDamage()` và chúng sẽ tự động gọi đúng phiên bản của lớp con.

</template>
</Parallel>

<BiHeading :level="2" anchor="separation-of-concerns" en="Separation of concerns" vi="Phân chia trách nhiệm" />

<Parallel>
<template #en>

When your classes overlap as little as possible, that's an important design principle called **separation of concerns**. Each class has only the code that concerns one specific part of the problem your program solves: sword-specific code goes in `SwordDamage`, arrow-specific code goes in `ArrowDamage`, and shared code goes in `WeaponDamage`.

This design pays off when you need to make changes later. If you want to change `Magic` from a `bool` to an `int` for enchantment bonuses, you only change the `WeaponDamage` base class — not every damage class. When you're designing classes, separation of concerns is one of the first things you should think about. If one class seems to be doing two different things, consider splitting it into two.

</template>
<template #vi>

Khi các class của bạn chồng chéo nhau càng ít càng tốt, đó là nguyên tắc thiết kế quan trọng gọi là **phân chia trách nhiệm** (separation of concerns). Mỗi class chỉ có code liên quan đến một phần cụ thể của vấn đề chương trình giải quyết: code riêng cho kiếm đặt trong `SwordDamage`, code riêng cho mũi tên đặt trong `ArrowDamage`, và code chung đặt trong `WeaponDamage`.

Thiết kế này sẽ mang lại lợi ích khi bạn cần thay đổi sau này. Nếu bạn muốn đổi `Magic` từ `bool` thành `int` để tính điểm thưởng phép thuật, bạn chỉ thay đổi class cơ sở `WeaponDamage` — không phải mọi class tính sát thương. Khi thiết kế class, phân chia trách nhiệm là một trong những điều đầu tiên bạn nên nghĩ đến. Nếu một class có vẻ đang làm hai việc khác nhau, hãy xem xét tách nó thành hai.

</template>
</Parallel>

<BiHeading :level="2" anchor="protected" en="The protected access modifier" vi="Access modifier protected" />

<Parallel>
<template #en>

The `protected` keyword is an access modifier that makes a member **public only to its subclasses, but private to every other class**. It's useful for methods like `CalculateDamage` that shouldn't be called from outside the class hierarchy, but that subclasses need to override. If you mark a method `protected`, any code outside the class or its subclasses will get a compiler error when it tries to call that method.

</template>
<template #vi>

Từ khóa `protected` là một access modifier làm cho một thành viên **công khai chỉ với các lớp con của nó, nhưng riêng tư với mọi class khác**. Nó hữu ích cho các method như `CalculateDamage` không nên được gọi từ bên ngoài phân cấp class, nhưng các lớp con cần override. Nếu bạn đánh dấu method là `protected`, bất kỳ code nào bên ngoài class hoặc các lớp con của nó sẽ gặp lỗi biên dịch khi cố gọi method đó.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Why are they called 'virtual' methods — they seem real to me?**

The name refers to how .NET handles them internally using a **virtual method table** (vtable) — a lookup table the runtime uses to track which methods have been overridden. You don't need to understand how the vtable works to use `virtual` methods effectively.

**Q: I still don't see why I need `virtual` and `override`. My program still runs without them!**

If you don't use `override`, you end up accidentally hiding the base class method. The hidden version is only called when the object is referenced through the subclass type — not when it's referenced through the base class type. That's rarely what you want, and it leads to subtle, hard-to-find bugs. Always use `virtual` in the base class and `override` in the subclass when you intend to extend behavior.

</CalloutBox>
