---
title: "Biến tham chiếu và đối tượng"
description: "Reference variables, garbage collection, this keyword và objects nói chuyện với nhau"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Chuyển đổi kiểu và ép kiểu</span><span class=\"nav-en\">Conversion and Casting</span></span>"
  link: "/ch04/casting"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Mảng và null</span><span class=\"nav-en\">Arrays and Null</span></span>"
  link: "/ch04/arrays-null"
---

<BiHeading :level="1" anchor="references" en="Reference Variables and Objects" vi="Biến tham chiếu và đối tượng" />

<Parallel>
<template #en>

The `new` keyword returns a **reference** to an object that you can store in a reference variable. A reference variable is different from a value variable: instead of holding data directly, it holds a pointer to an object sitting on the heap. You can have multiple reference variables all pointing to the same object in memory.

</template>
<template #vi>

Từ khóa `new` trả về một **tham chiếu** (reference) đến một đối tượng mà bạn có thể lưu trong một biến tham chiếu. Biến tham chiếu khác với biến giá trị: thay vì chứa dữ liệu trực tiếp, nó chứa một con trỏ đến một đối tượng đang nằm trên heap. Bạn có thể có nhiều biến tham chiếu đều trỏ đến cùng một đối tượng trong bộ nhớ.

</template>
</Parallel>

<BiHeading :level="2" anchor="sticky-notes" en="References are like sticky notes on objects" vi="Tham chiếu giống như sticky note dán trên đối tượng" />

<Parallel>
<template #en>

Think of every object on the heap as having sticky notes stuck to it. Each sticky note is a reference variable. An object stays in the heap as long as at least one sticky note is attached to it. When you reassign a reference variable to point to a different object, you pull the sticky note off the old object and stick it on the new one. If an object ends up with no sticky notes at all, it's no longer reachable from your code.

</template>
<template #vi>

Hãy nghĩ mỗi đối tượng trên heap như có những sticky note dán vào nó. Mỗi sticky note là một biến tham chiếu. Một đối tượng ở lại trong heap miễn là còn ít nhất một sticky note gắn vào nó. Khi bạn gán lại biến tham chiếu để trỏ đến đối tượng khác, bạn lột sticky note ra khỏi đối tượng cũ và dán nó vào đối tượng mới. Nếu một đối tượng không còn sticky note nào cả, nó không còn có thể truy cập được từ code của bạn nữa.

</template>
</Parallel>

<BiHeading :level="2" anchor="garbage-collection" en="Garbage collection frees unreachable objects" vi="Garbage collection giải phóng các đối tượng không còn truy cập được" />

<Parallel>
<template #en>

Once the last reference to an object disappears, the .NET Common Language Runtime (CLR) eventually reclaims the memory the object was using. This automatic process is called **garbage collection**. You don't have to free memory yourself — that used to be something programmers had to do manually in languages like C and C++. The CLR keeps track of all objects, figures out when the last reference to an object disappears, and frees up the memory. This makes your job as a developer much easier.

The CLR takes care of the "translation" between your program and the computer running it, manages all object instantiation, and handles garbage collection. On macOS and Linux, the Mono Runtime does the same job. Both implement the same ECMA Common Language Infrastructure (CLI).

</template>
<template #vi>

Một khi tham chiếu cuối cùng đến một đối tượng biến mất, .NET Common Language Runtime (CLR) cuối cùng sẽ thu hồi bộ nhớ mà đối tượng đó đang dùng. Quá trình tự động này được gọi là **garbage collection** (thu gom rác). Bạn không phải tự giải phóng bộ nhớ — đó là điều lập trình viên phải làm thủ công trong các ngôn ngữ như C và C++. CLR theo dõi tất cả các đối tượng, xác định khi nào tham chiếu cuối cùng đến đối tượng biến mất, và giải phóng bộ nhớ. Điều này làm cho công việc của bạn với tư cách nhà phát triển dễ dàng hơn nhiều.

CLR đảm nhận việc "dịch" giữa chương trình của bạn và máy tính đang chạy nó, quản lý mọi quá trình khởi tạo đối tượng, và xử lý garbage collection. Trên macOS và Linux, Mono Runtime thực hiện công việc tương tự. Cả hai đều triển khai cùng một ECMA Common Language Infrastructure (CLI).

</template>
</Parallel>

<BiHeading :level="2" anchor="two-references" en="Two references to the same object" vi="Hai tham chiếu đến cùng một đối tượng" />

<Parallel>
<template #en>

When you have two reference variables pointing to the same object, any change you make through one variable is immediately visible through the other — because they both point to the same object in memory. This is a common source of bugs: one part of your code changes an object's field through one reference, while another part of your code still has a reference to that same object and doesn't know the value changed.

```csharp
Dog rover = new Dog();
rover.Breed = "Labrador";
Dog spot = rover;       // spot and rover both point to the same Dog object
spot.Breed = "Beagle";
// Now rover.Breed is also "Beagle" — they're the same object!
```

</template>
<template #vi>

Khi bạn có hai biến tham chiếu trỏ đến cùng một đối tượng, bất kỳ thay đổi nào bạn thực hiện qua một biến đều lập tức hiển thị qua biến kia — vì cả hai đều trỏ đến cùng một đối tượng trong bộ nhớ. Đây là nguồn gốc phổ biến của bug: một phần code của bạn thay đổi field của đối tượng qua một tham chiếu, trong khi một phần khác của code vẫn có tham chiếu đến cùng đối tượng đó và không biết giá trị đã thay đổi.

```csharp
Dog rover = new Dog();
rover.Breed = "Labrador";
Dog spot = rover;       // spot và rover cùng trỏ đến một đối tượng Dog
spot.Breed = "Beagle";
// Giờ rover.Breed cũng là "Beagle" — chúng là cùng một đối tượng!
```

</template>
</Parallel>

<BiHeading :level="2" anchor="swapping-references" en="Swapping references without losing objects" vi="Hoán đổi tham chiếu mà không mất đối tượng" />

<Parallel>
<template #en>

If you want to swap two reference variables without losing either object, you need a temporary holder variable. If you just point `lloyd` at `lucinda`, there won't be any more references pointing to the original Lloyd object, and it will be marked for garbage collection. That's why you need an extra variable to keep track of one reference while the swap happens:

```csharp
Elephant holder;
holder = lloyd;
lloyd = lucinda;
lucinda = holder;
```

Notice that declaring `holder` doesn't use `new` — you don't want to create another Elephant instance, just another variable that can hold a reference.

</template>
<template #vi>

Nếu bạn muốn hoán đổi hai biến tham chiếu mà không mất bất kỳ đối tượng nào, bạn cần một biến giữ tạm thời. Nếu bạn chỉ trỏ `lloyd` sang `lucinda`, sẽ không còn tham chiếu nào trỏ đến đối tượng Lloyd ban đầu, và nó sẽ bị đánh dấu để garbage collection. Đó là lý do bạn cần một biến thêm để giữ một tham chiếu trong khi việc hoán đổi diễn ra:

```csharp
Elephant holder;
holder = lloyd;
lloyd = lucinda;
lucinda = holder;
```

Chú ý rằng khai báo `holder` không dùng `new` — bạn không muốn tạo thêm một thực thể Elephant khác, chỉ cần thêm một biến có thể giữ tham chiếu.

</template>
</Parallel>

<BiHeading :level="2" anchor="objects-talking" en="Objects use references to talk to each other" vi="Đối tượng dùng tham chiếu để giao tiếp với nhau" />

<Parallel>
<template #en>

Objects can call one another's methods using references. Any time an object uses the `this` keyword, it's referring to itself — `this` is a reference that points to the object that's currently executing the code. One object can use `this` to pass a reference to itself to another object, so the other object can call it back:

```csharp
public void SpeakTo(Elephant whoToTalkTo, string message) {
    whoToTalkTo.HearMessage(message, this);
}
```

When `lucinda.SpeakTo(lloyd, "Hi, Lloyd!")` runs, it calls `lloyd.HearMessage("Hi, Lloyd!", this)` — where `this` is a reference to the Lucinda object.

</template>
<template #vi>

Các đối tượng có thể gọi method của nhau bằng tham chiếu. Bất cứ khi nào đối tượng dùng từ khóa `this`, nó đang tự tham chiếu đến chính mình — `this` là tham chiếu trỏ đến đối tượng đang thực thi code hiện tại. Một đối tượng có thể dùng `this` để truyền tham chiếu đến chính nó cho đối tượng khác, để đối tượng kia có thể gọi lại nó:

```csharp
public void SpeakTo(Elephant whoToTalkTo, string message) {
    whoToTalkTo.HearMessage(message, this);
}
```

Khi `lucinda.SpeakTo(lloyd, "Hi, Lloyd!")` chạy, nó gọi `lloyd.HearMessage("Hi, Lloyd!", this)` — trong đó `this` là tham chiếu đến đối tượng Lucinda.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Remind me again — what does `this` do?**

`this` is a special variable you can only use inside an object. It refers to the current instance — the specific object whose code is currently running. It's especially useful when one object needs to pass a reference to itself to another object. Any code inside a class that can be instantiated can use `this` to get a reference to its own instance.

**Q: What's actually doing the garbage collecting?**

Every .NET app runs inside the Common Language Runtime (CLR). The CLR executes the Common Intermediate Language (CIL) output by the C# compiler, and also manages memory by tracking all objects and freeing the ones with no remaining references. On macOS and Linux you're using the Mono Runtime, which does the same thing.

</CalloutBox>
