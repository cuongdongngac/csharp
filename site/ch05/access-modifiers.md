---
title: "Chapter 5: Encapsulation"
description: "Kế thừa, switch statement, base class và subclass trong C#"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mảng và null</span><span class=\"nav-en\">Arrays and Null</span></span>"
  link: "/ch04/arrays-null"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Constructor và kiểm soát truy cập</span><span class=\"nav-en\">Constructors and Access Control</span></span>"
  link: "/ch05/constructors"
---

<BiHeading :level="1" anchor="ch05" en="Chapter 5: Encapsulation" vi="Chương 5: Đóng gói" />

<Parallel>
<template #en>

Sometimes you DO want to be just like your parents. Ever run across a class that almost does exactly what you want your class to do — found yourself thinking that if you could just change a few things, that class would be perfect? With **inheritance**, you can extend an existing class so your new class gets all of its behavior, with the flexibility to make changes so you can tailor it however you want. Inheritance is one of the most powerful concepts in C#: with it you can avoid duplicate code, model the real world more closely, and end up with apps that are easier to maintain and less prone to bugs.

</template>
<template #vi>

Đôi khi bạn THỰC SỰ muốn giống cha mẹ mình. Bạn đã bao giờ tình cờ gặp một class gần như làm đúng điều bạn muốn — rồi thầm nghĩ rằng nếu chỉ cần thay đổi vài thứ thì class đó sẽ hoàn hảo? Với **kế thừa** (inheritance), bạn có thể mở rộng một class có sẵn để class mới của bạn nhận toàn bộ hành vi của nó, và linh hoạt thay đổi để tinh chỉnh theo ý muốn. Kế thừa là một trong những khái niệm mạnh nhất trong C#: nhờ nó bạn có thể tránh code trùng lặp, mô phỏng thế giới thực chính xác hơn, và cuối cùng có ứng dụng dễ bảo trì và ít lỗi hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="arrow-damage" en="Calculate damage for MORE weapons" vi="Tính sát thương cho NHIỀU vũ khí hơn" />

<Parallel>
<template #en>

After building a sword damage calculator for Owen, the next step is a damage calculator for an arrow (which uses a 1d6 roll). The new `ArrowDamage` class starts as a copy of `SwordDamage` — same fields, same structure — but with a different `CalculateDamage` method that uses the arrow formula. The arrow damage formula uses constants for `BASE_MULTIPLIER` (0.35M), `MAGIC_MULTIPLIER` (2.5M), and `FLAME_DAMAGE` (1.25M), and rounds up using `Math.Ceiling` instead of rounding down.

```csharp
private void CalculateDamage() {
    decimal baseDamage = Roll * BASE_MULTIPLIER;
    if (Magic) baseDamage *= MAGIC_MULTIPLIER;
    if (Flaming) Damage = (int)Math.Ceiling(baseDamage + FLAME_DAMAGE);
    else Damage = (int)Math.Ceiling(baseDamage);
}
```

</template>
<template #vi>

Sau khi xây dựng máy tính sát thương kiếm cho Owen, bước tiếp theo là máy tính sát thương cho mũi tên (dùng lượt tung 1d6). Class `ArrowDamage` mới bắt đầu như một bản sao của `SwordDamage` — cùng field, cùng cấu trúc — nhưng với method `CalculateDamage` khác dùng công thức mũi tên. Công thức sát thương mũi tên dùng các hằng số `BASE_MULTIPLIER` (0.35M), `MAGIC_MULTIPLIER` (2.5M), và `FLAME_DAMAGE` (1.25M), và làm tròn lên bằng `Math.Ceiling` thay vì làm tròn xuống.

```csharp
private void CalculateDamage() {
    decimal baseDamage = Roll * BASE_MULTIPLIER;
    if (Magic) baseDamage *= MAGIC_MULTIPLIER;
    if (Flaming) Damage = (int)Math.Ceiling(baseDamage + FLAME_DAMAGE);
    else Damage = (int)Math.Ceiling(baseDamage);
}
```

</template>
</Parallel>

<BiHeading :level="2" anchor="switch-statement" en="Use a switch statement to match several candidates" vi="Dùng switch statement để khớp nhiều giá trị" />

<Parallel>
<template #en>

After adding `ArrowDamage`, the app needs to ask the user whether to calculate sword or arrow damage. Comparing one variable against many different values is a common pattern — so common that C# has a special statement for it: the **switch statement**. A switch statement lets you compare one variable against many values in a compact, readable way:

```csharp
char weaponKey = Char.ToUpper(Console.ReadKey().KeyChar);
switch (weaponKey) {
    case 'S':
        // calculate sword damage
        break;
    case 'A':
        // calculate arrow damage
        break;
    default:
        return;
}
```

Each `case` ends with a `break` statement. If you leave out `break`, execution falls through to the next case — which is usually a bug, so pay close attention. The `default` case handles any value that doesn't match the listed cases.

</template>
<template #vi>

Sau khi thêm `ArrowDamage`, ứng dụng cần hỏi người dùng muốn tính sát thương kiếm hay mũi tên. So sánh một biến với nhiều giá trị khác nhau là mẫu rất phổ biến — phổ biến đến mức C# có câu lệnh đặc biệt cho việc đó: **switch statement** (câu lệnh switch). Switch statement cho phép bạn so sánh một biến với nhiều giá trị theo cách gọn gàng, dễ đọc:

```csharp
char weaponKey = Char.ToUpper(Console.ReadKey().KeyChar);
switch (weaponKey) {
    case 'S':
        // tính sát thương kiếm
        break;
    case 'A':
        // tính sát thương mũi tên
        break;
    default:
        return;
}
```

Mỗi `case` kết thúc bằng câu lệnh `break`. Nếu bỏ quên `break`, việc thực thi sẽ "rơi xuống" case tiếp theo — điều này thường là bug, vì vậy hãy chú ý cẩn thận. Case `default` xử lý mọi giá trị không khớp với các case đã liệt kê.

</template>
</Parallel>

<BiHeading :level="2" anchor="inheritance-basics" en="When your classes use inheritance, you only need to write your code once" vi="Khi dùng kế thừa, bạn chỉ cần viết code một lần" />

<Parallel>
<template #en>

`SwordDamage` and `ArrowDamage` have a lot of the same code because the things they represent — two similar calculations from the same role-playing game — have similar behaviors. When you have two classes that are specific cases of something more general, you can set them up to **inherit from the same base class**. When you do that, each of them is a **subclass** of the same **base class**. Every instance of the subclass automatically gets all of the properties, fields, and methods from the base class just by adding a colon in the class declaration.

</template>
<template #vi>

`SwordDamage` và `ArrowDamage` có rất nhiều code giống nhau vì những thứ chúng đại diện — hai phép tính tương tự từ cùng một trò chơi nhập vai — có hành vi tương tự. Khi bạn có hai class là các trường hợp cụ thể của thứ gì đó tổng quát hơn, bạn có thể thiết lập để chúng **kế thừa từ cùng một class cơ sở** (base class). Khi làm vậy, mỗi class đó là một **lớp con** (subclass) của cùng **class cơ sở** (base class). Mọi thực thể của lớp con tự động nhận tất cả thuộc tính, field, và method từ class cơ sở chỉ bằng cách thêm dấu hai chấm trong phần khai báo class.

</template>
</Parallel>

<BiHeading :level="2" anchor="class-model" en="Build up your class model by starting general and getting more specific" vi="Xây dựng class model từ tổng quát đến cụ thể" />

<Parallel>
<template #en>

When you build a set of classes that represent things in the real world, you're building a **class model**. Real-world things are often in a hierarchy that goes from more general to more specific, and your programs have their own class hierarchy that does the same thing. Classes further down in the hierarchy inherit from those above them.

For the zoo simulator example: lions, tigers, hippos, wolves, and dogs all share common behaviors. You can build those shared characteristics into a base class — say, `Animal` — that all animal classes can inherit from. The `Animal` class might have properties like `Picture`, `Food`, `Hunger`, `Boundaries`, and `Location`, and methods like `MakeNoise`, `Eat`, `Sleep`, and `Roam`. Each specific animal subclass then provides its own version of behavior like `MakeNoise`.

</template>
<template #vi>

Khi bạn xây dựng một tập hợp các class đại diện cho những thứ có trong thế giới thực, bạn đang xây dựng một **class model** (mô hình class). Các vật thể trong thực tế thường có cấu trúc phân cấp từ tổng quát đến cụ thể, và chương trình của bạn cũng có phân cấp class riêng theo cách tương tự. Các class ở thấp hơn trong phân cấp kế thừa từ những class ở trên chúng.

Ví dụ về trình mô phỏng vườn thú: sư tử, hổ, hà mã, sói và chó đều có các hành vi chung. Bạn có thể đưa những đặc điểm chung đó vào một class cơ sở — chẳng hạn `Animal` — mà tất cả các class động vật có thể kế thừa. Class `Animal` có thể có các thuộc tính như `Picture`, `Food`, `Hunger`, `Boundaries`, và `Location`, và các method như `MakeNoise`, `Eat`, `Sleep`, và `Roam`. Mỗi lớp con động vật cụ thể sau đó cung cấp phiên bản riêng của hành vi như `MakeNoise`.

</template>
</Parallel>

<BiHeading :level="2" anchor="base-subclass-terms" en="Base class and subclass terminology" vi="Thuật ngữ class cơ sở và lớp con" />

<Parallel>
<template #en>

The terms **parent class**, **superclass**, and **base class** are often used interchangeably. The terms **child class**, **subclass**, and **derived class** are also synonymous — though "subclass" can also be used as a verb (to subclass something). To **extend** a class and to **inherit from** a class mean the same thing.

When you draw a class diagram with inheritance arrows, the arrow points from the subclass up to its base class. This reflects the fact that the base class is completely unaware of any new subclass — its methods, fields, and properties remain entirely unchanged. The subclass is the one that changes its behavior by adding a colon and the base class name to its declaration.

</template>
<template #vi>

Các thuật ngữ **lớp cha** (parent class), **lớp siêu** (superclass), và **lớp cơ sở** (base class) thường được dùng thay thế cho nhau. Các thuật ngữ **lớp con** (child class), **subclass**, và **derived class** (lớp dẫn xuất) cũng đồng nghĩa — mặc dù "subclass" cũng có thể dùng như động từ (to subclass something). **Mở rộng** (extend) một class và **kế thừa từ** (inherit from) một class có nghĩa giống nhau.

Khi vẽ sơ đồ class với mũi tên kế thừa, mũi tên chỉ từ lớp con lên class cơ sở. Điều này phản ánh thực tế là class cơ sở hoàn toàn không biết gì về lớp con mới — các method, field, và thuộc tính của nó không thay đổi gì cả. Lớp con mới là bên thay đổi hành vi của mình bằng cách thêm dấu hai chấm và tên class cơ sở vào phần khai báo.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Why does the arrow point up from the subclass to the base class?**

It might seem more intuitive to have the arrow point down, but it wouldn't be as accurate. When you set up a class to inherit from another, you build that relationship into the subclass — the base class remains the same. Its behavior is completely unchanged when you add a subclass. The subclass definitely changes its behavior. That's why the arrow points from the subclass to the base class.

**Q: Switch versus if/else — which should I use?**

Both work, but a switch statement is often more readable when you're comparing one variable against many values. It's also surprisingly easy to accidentally leave off an `else` in the middle of a long if/else chain, creating a hard-to-find bug. Choose whichever is clearest in context.

</CalloutBox>
