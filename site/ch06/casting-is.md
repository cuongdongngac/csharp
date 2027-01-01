---
title: "Upcasting, Downcasting, and is"
description: "RoboBee, IWorker, từ khóa is, upcasting, downcasting, và từ khóa as trong C#"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Interface cơ bản</span><span class=\"nav-en\">Interfaces</span></span>"
  link: "/ch06/interfaces"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Interface nâng cao và data binding</span><span class=\"nav-en\">Advanced Interfaces and Data Binding</span></span>"
  link: "/ch06/advanced-interfaces"
---

<BiHeading :level="1" anchor="casting-is" en="Upcasting, Downcasting, and is" vi="Upcasting, Downcasting và từ khóa is" />

<Parallel>
<template #en>

The RoboBee 4000 can do a worker bee's job without consuming any honey — it runs on gas. To integrate it into the Beehive Management System, we need the `IWorker` interface. Because `RoboBee` is not a subclass of `Bee`, we cannot use a `Bee` array to store it. But since it implements `IWorker`, we can store it in an `IWorker` array alongside real bees. That is the payoff of programming to an interface instead of a class.

</template>
<template #vi>

RoboBee 4000 có thể làm công việc của ong thợ mà không tiêu thụ mật ong — nó chạy bằng xăng. Để tích hợp nó vào Beehive Management System, chúng ta cần interface `IWorker`. Vì `RoboBee` không phải là lớp con của `Bee`, chúng ta không thể dùng mảng `Bee` để lưu nó. Nhưng vì nó cài đặt `IWorker`, chúng ta có thể lưu nó trong mảng `IWorker` cùng với ong thật. Đó là kết quả của việc lập trình theo interface thay vì theo class.

</template>
</Parallel>

<Parallel>
<template #en>

After integrating `RoboBee`, the next challenge is replacing the string-based `Job` property hack with type-safe code. The `is` keyword checks whether an `IWorker` reference points to a specific subtype. The pattern `worker is EggCare eggCareWorker` both checks the type and declares a new strongly-typed variable in one step — eliminating both the fragile string comparison and the risk of an `InvalidCastException`.

</template>
<template #vi>

Sau khi tích hợp `RoboBee`, thách thức tiếp theo là thay thế cách dùng thuộc tính `Job` dạng chuỗi dễ vỡ bằng code an toàn kiểu. Từ khóa `is` kiểm tra xem tham chiếu `IWorker` có trỏ đến một kiểu con cụ thể không. Mẫu `worker is EggCare eggCareWorker` vừa kiểm tra kiểu vừa khai báo biến có kiểu mạnh mới trong một bước — loại bỏ cả phép so sánh chuỗi dễ vỡ lẫn nguy cơ `InvalidCastException`.

</template>
</Parallel>

<BiHeading :level="2" anchor="hippo-wolf-interfaces" en="Using interfaces with Animal subclasses" vi="Dùng interface với các lớp con Animal" />

<Parallel>
<template #en>

Consider a class hierarchy with `Animal` at the top, `Hippo` and `Canine` below it, and `Wolf` beneath `Canine`. `Hippo` has a `Swim` method and `Wolf` has a `HuntInPack` method — but neither method exists on `Animal`. You can define two interfaces, `ISwimmer` and `IPackHunter`, and add them to `Hippo` and `Wolf` respectively. A class implements an interface the same way it inherits from a base class: with a colon.

</template>
<template #vi>

Hãy xem xét phân cấp class với `Animal` ở trên cùng, `Hippo` và `Canine` bên dưới, và `Wolf` bên dưới `Canine`. `Hippo` có method `Swim` và `Wolf` có method `HuntInPack` — nhưng không method nào tồn tại trên `Animal`. Bạn có thể định nghĩa hai interface, `ISwimmer` và `IPackHunter`, và thêm chúng vào `Hippo` và `Wolf` tương ứng. Class cài đặt interface theo cách tương tự như kế thừa từ class cơ sở: bằng dấu hai chấm.

</template>
</Parallel>

<CodeCaption en="Declaring interfaces and having classes implement them" vi="Khai báo interface và cho class cài đặt chúng" />

```csharp
interface ISwimmer    { void Swim(); }
interface IPackHunter { void HuntInPack(); }

class Hippo : Animal, ISwimmer {
    public override void MakeNoise() { Console.WriteLine("Grunt."); }
    public void Swim() { Console.WriteLine("Splash! I'm going for a swim!"); }
}

class Wolf : Canine, IPackHunter {
    public override void MakeNoise() { Console.WriteLine("Aroooooo!"); }
    public void HuntInPack() { Console.WriteLine("I'm going hunting with my pack!"); }
}
```

<Parallel>
<template #en>

With the interfaces in place, a `foreach` loop over an `Animal[]` can call `MakeNoise` on every animal, and then use `is` to check whether each animal also implements `ISwimmer` or `IPackHunter`. This way, code that works with 20 different animal subclasses only needs one check per interface — not 20 separate casts.

</template>
<template #vi>

Với các interface đã có, một vòng lặp `foreach` trên `Animal[]` có thể gọi `MakeNoise` trên mọi con vật, rồi dùng `is` để kiểm tra xem mỗi con vật có cài đặt `ISwimmer` hay `IPackHunter` không. Như vậy, code làm việc với 20 lớp con động vật khác nhau chỉ cần một lần kiểm tra mỗi interface — không phải 20 lần ép kiểu riêng lẻ.

</template>
</Parallel>

<CodeCaption en="Using 'is' with interfaces inside a loop" vi="Dùng 'is' với interface trong vòng lặp" />

```csharp
foreach (Animal animal in animals) {
    animal.MakeNoise();
    if (animal is ISwimmer swimmer)   { swimmer.Swim(); }
    if (animal is IPackHunter hunter) { hunter.HuntInPack(); }
    Console.WriteLine();
}
```

<BiHeading :level="2" anchor="safe-navigation" en="Safely navigate your class hierarchy with 'is'" vi="Điều hướng phân cấp class an toàn với 'is'" />

<Parallel>
<template #en>

Moving up a class hierarchy — assigning a more-specific type to a more-general variable — is called upcasting. It is always safe because every `NectarCollector` is guaranteed to be a `Bee`, and every `Bee` implements `IWorker`. The compiler enforces this at compile time, so upcasting never throws an exception at runtime.

</template>
<template #vi>

Di chuyển lên phân cấp class — gán kiểu cụ thể hơn cho biến tổng quát hơn — được gọi là upcasting. Nó luôn an toàn vì mọi `NectarCollector` đều được đảm bảo là một `Bee`, và mọi `Bee` đều cài đặt `IWorker`. Trình biên dịch bắt buộc điều này tại thời điểm biên dịch, nên upcasting không bao giờ ném exception lúc runtime.

</template>
</Parallel>

<Parallel>
<template #en>

Moving down the hierarchy — converting a general reference back to a more-specific type — is called downcasting. It is not always safe, because an `IWorker` reference might point to a `HoneyManufacturer`, not a `NectarCollector`. Casting with parentheses, like `(NectarCollector)pearl`, will throw an `InvalidCastException` if the types do not match. The `is` keyword is the safe alternative: it only creates the new reference if the types are compatible.

</template>
<template #vi>

Di chuyển xuống phân cấp — chuyển đổi tham chiếu tổng quát trở lại kiểu cụ thể hơn — được gọi là downcasting. Nó không phải lúc nào cũng an toàn, vì tham chiếu `IWorker` có thể trỏ đến `HoneyManufacturer`, không phải `NectarCollector`. Ép kiểu bằng dấu ngoặc tròn, như `(NectarCollector)pearl`, sẽ ném `InvalidCastException` nếu các kiểu không khớp. Từ khóa `is` là giải pháp an toàn: nó chỉ tạo tham chiếu mới nếu các kiểu tương thích.

</template>
</Parallel>

<CodeCaption en="Upcasting and downcasting with 'is'" vi="Upcasting và downcasting với 'is'" />

```csharp
// Upcasting — luôn an toàn
NectarCollector ida = new NectarCollector();
Bee beeReference    = ida;
IWorker worker      = (IWorker)beeReference;

// Downcasting — chỉ an toàn với 'is'
if (worker is NectarCollector rose) {
    // rose là tham chiếu NectarCollector — không thể có exception
}
```

<BiHeading :level="2" anchor="upcasting-example" en="A quick example of upcasting" vi="Ví dụ nhanh về upcasting" />

<Parallel>
<template #en>

Upcasting is automatic any time you assign a subclass instance to a base-class or interface variable. A method declared as `void MonitorPower(Appliance appliance)` can accept a `CoffeeMaker` argument because `CoffeeMaker` inherits from `Appliance`. You can also store both `CoffeeMaker` and `Oven` objects in an `Appliance[]` array. The tradeoff is that through an `Appliance` reference you can only call members declared in `Appliance` — `StartBrewing()` on a `CoffeeMaker` will not compile.

</template>
<template #vi>

Upcasting tự động xảy ra bất cứ khi nào bạn gán thực thể lớp con cho biến class cơ sở hoặc interface. Method được khai báo là `void MonitorPower(Appliance appliance)` có thể nhận đối số `CoffeeMaker` vì `CoffeeMaker` kế thừa từ `Appliance`. Bạn cũng có thể lưu cả đối tượng `CoffeeMaker` lẫn `Oven` trong mảng `Appliance[]`. Sự đánh đổi là thông qua tham chiếu `Appliance` bạn chỉ có thể gọi các thành viên được khai báo trong `Appliance` — `StartBrewing()` trên `CoffeeMaker` sẽ không biên dịch được.

</template>
</Parallel>

<Parallel>
<template #en>

Downcasting reverses the process. If you have an `Appliance` reference that you know points to a `CoffeeMaker`, use `is` to get a `CoffeeMaker` reference back and call its specific methods. The `is` expression only succeeds — and only creates the new reference — when the underlying object really is a `CoffeeMaker`.

</template>
<template #vi>

Downcasting đảo ngược quá trình. Nếu bạn có tham chiếu `Appliance` mà bạn biết trỏ đến `CoffeeMaker`, dùng `is` để lấy lại tham chiếu `CoffeeMaker` và gọi các method đặc thù của nó. Biểu thức `is` chỉ thành công — và chỉ tạo tham chiếu mới — khi đối tượng bên dưới thực sự là `CoffeeMaker`.

</template>
</Parallel>

<CodeCaption en="Downcasting with 'is' to recover subclass methods" vi="Downcasting với 'is' để truy cập method của lớp con" />

```csharp
Appliance powerConsumer = new CoffeeMaker();
powerConsumer.ConsumePower(); // OK — ConsumePower nằm trên Appliance

if (powerConsumer is CoffeeMaker javaJoe) {
    javaJoe.StartBrewing(); // OK — StartBrewing nằm trên CoffeeMaker
}
```

<BiHeading :level="2" anchor="as-keyword" en="The 'as' keyword for safe type conversion" vi="Từ khóa 'as' để chuyển đổi kiểu an toàn" />

<Parallel>
<template #en>

C# provides a second safe-cast tool: the `as` keyword. It attempts the conversion and returns `null` if the types are incompatible, instead of throwing an exception. After using `as`, you check whether the result is `null` before proceeding. The `is` pattern (available since C# 7.0) is generally preferred because it combines the check and the variable declaration into one expression, but `as` remains useful in older codebases and when you want to test a type without immediately using the result.

</template>
<template #vi>

C# cung cấp công cụ ép kiểu an toàn thứ hai: từ khóa `as`. Nó cố thực hiện chuyển đổi và trả về `null` nếu các kiểu không tương thích, thay vì ném exception. Sau khi dùng `as`, bạn kiểm tra xem kết quả có phải `null` không trước khi tiếp tục. Mẫu `is` (có từ C# 7.0) thường được ưu tiên hơn vì nó kết hợp việc kiểm tra và khai báo biến vào một biểu thức, nhưng `as` vẫn hữu ích trong các codebase cũ hơn và khi bạn muốn kiểm tra kiểu mà không dùng ngay kết quả.

</template>
</Parallel>

<CodeCaption en="Using 'as' for safe conversion" vi="Dùng 'as' để chuyển đổi an toàn" />

```csharp
IWorker pearl = new HoneyManufacturer();

// Dùng 'as' — trả về null nếu kiểu không khớp
NectarCollector irene = pearl as NectarCollector;
if (irene != null) {
    // an toàn để dùng irene ở đây
}

// Tương đương dùng 'is' (ưu tiên trong C# hiện đại)
if (pearl is NectarCollector collector) {
    // an toàn để dùng collector ở đây
}
```

<BiHeading :level="2" anchor="interfaces-upcasting" en="Upcasting and downcasting work with interfaces too" vi="Upcasting và downcasting cũng hoạt động với interface" />

<Parallel>
<template #en>

Interfaces participate in the same up/down-casting mechanics as class hierarchies. An `Oven` object can be referenced through an `Oven` variable, an `ICooksFood` interface variable, or an `Appliance` base-class variable. Each reference type exposes a different set of members. `Oven` exposes everything; `ICooksFood` exposes only the cooking-related methods; `Appliance` exposes only the appliance-level methods. The IDE's IntelliSense dropdown reflects exactly which members are reachable through each reference.

</template>
<template #vi>

Interface tham gia vào cùng cơ chế up/down-casting như phân cấp class. Một đối tượng `Oven` có thể được tham chiếu qua biến `Oven`, biến interface `ICooksFood`, hoặc biến class cơ sở `Appliance`. Mỗi kiểu tham chiếu hiển thị một tập thành viên khác nhau. `Oven` hiển thị mọi thứ; `ICooksFood` chỉ hiển thị các method liên quan đến nấu ăn; `Appliance` chỉ hiển thị các method ở tầng thiết bị. Dropdown IntelliSense của IDE phản ánh chính xác thành viên nào có thể truy cập qua mỗi tham chiếu.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Why can I always upcast but not always downcast?**

A: Upcasting moves from more-specific to more-general, and the compiler can verify the relationship at compile time — every `CoffeeMaker` is an `Appliance`, always. Downcasting moves the other direction: not every `Appliance` is a `CoffeeMaker`, so the compiler cannot guarantee safety. That is why you need `is` or `as` at runtime.

**Q: Is an interface like a contract?**

A: Yes — when your class implements an interface, you promise the compiler that the class will include every member the interface declares. The compiler holds you to that promise and refuses to build your code if any member is missing. Think of it as a checklist: the compiler runs through it and rejects the class if anything is unchecked.

</CalloutBox>
