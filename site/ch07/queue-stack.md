---
title: "Queue, Stack, and IEnumerable"
description: "IEnumerable upcast, Dictionary, Queue (FIFO), Stack (LIFO), IEnumerable với generic collections, Lumberjack exercise"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Sắp xếp, IComparer và Dictionary</span><span class=\"nav-en\">Sorting, IComparer, and Dictionary</span></span>"
  link: "/ch07/sorting-dictionary"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">LINQ cơ bản</span><span class=\"nav-en\">LINQ Basics</span></span>"
  link: "/ch09/linq-basics"
---

<BiHeading :level="1" anchor="queue-stack" en="Queue, Stack, and IEnumerable" vi="Queue, Stack và IEnumerable" />

<Parallel>
<template #en>

`List<T>` and `Dictionary<TKey, TValue>` are flexible: you can access any item at any index or by any key. Sometimes the real-world situation calls for stricter access rules. A `Queue<T>` enforces first-in, first-out order. A `Stack<T>` enforces last-in, first-out order. Both still implement `IEnumerable<T>`, so you can iterate them with `foreach` and convert them to other collection types with a single constructor call.

</template>
<template #vi>

`List<T>` và `Dictionary<TKey, TValue>` linh hoạt: bạn có thể truy cập bất kỳ mục nào theo chỉ số hay khóa. Đôi khi tình huống thực tế đòi hỏi các quy tắc truy cập chặt chẽ hơn. `Queue<T>` bắt buộc thứ tự vào trước, ra trước (FIFO). `Stack<T>` bắt buộc thứ tự vào sau, ra trước (LIFO). Cả hai vẫn cài đặt `IEnumerable<T>`, vì vậy bạn có thể duyệt chúng bằng `foreach` và chuyển đổi sang kiểu collection khác với một lời gọi constructor.

</template>
</Parallel>

<BiHeading :level="2" anchor="dictionary" en="Dictionary — look up values by key" vi="Dictionary — tra giá trị theo khóa" />

<Parallel>
<template #en>

A `Dictionary<TKey, TValue>` stores key/value pairs and lets you retrieve any value in constant time using its unique key. Keys must be unique within a dictionary; values may be duplicated. You add items with `myDictionary["key"] = value` or `myDictionary.Add("key", value)`, look them up with `myDictionary["key"]`, and iterate keys with `foreach (var key in myDictionary.Keys)`. Accessing a key that does not exist throws a `KeyNotFoundException`; use `ContainsKey` or `TryGetValue` to avoid it.

</template>
<template #vi>

`Dictionary<TKey, TValue>` lưu trữ các cặp khóa/giá trị và cho phép bạn truy xuất bất kỳ giá trị nào trong thời gian hằng số bằng khóa duy nhất của nó. Khóa phải là duy nhất trong dictionary; giá trị có thể trùng nhau. Bạn thêm mục bằng `myDictionary["key"] = value` hoặc `myDictionary.Add("key", value)`, tra cứu bằng `myDictionary["key"]`, và duyệt khóa bằng `foreach (var key in myDictionary.Keys)`. Truy cập khóa không tồn tại ném `KeyNotFoundException`; dùng `ContainsKey` hoặc `TryGetValue` để tránh điều đó.

</template>
</Parallel>

<CodeCaption en="Building a Dictionary of retired Yankees players" vi="Xây dựng Dictionary các cầu thủ Yankees về hưu" />

```csharp
Dictionary<int, RetiredPlayer> retiredYankees = new Dictionary<int, RetiredPlayer>() {
    { 3,  new RetiredPlayer("Babe Ruth",       1948) },
    { 4,  new RetiredPlayer("Lou Gehrig",       1939) },
    { 7,  new RetiredPlayer("Mickey Mantle",    1969) },
    { 42, new RetiredPlayer("Jackie Robinson",  1993) },
};

foreach (int jerseyNumber in retiredYankees.Keys) {
    RetiredPlayer player = retiredYankees[jerseyNumber];
    Console.WriteLine($"{player.Name} #{jerseyNumber} retired in {player.YearRetired}");
}
```

<BiHeading :level="2" anchor="queue-fifo" en="A Queue is FIFO — first in, first out" vi="Queue là FIFO — vào trước, ra trước" />

<Parallel>
<template #en>

A queue models a waiting line. You add items to the back with `Enqueue` and remove items from the front with `Dequeue`. `Peek` lets you look at the front item without removing it. `Clear` empties the queue. Real-world analogies: cars on a one-way street, people waiting for customer support, print jobs sent to a printer. Whatever went in first is the first thing that comes out.

</template>
<template #vi>

Queue mô phỏng hàng chờ. Bạn thêm mục vào cuối bằng `Enqueue` và lấy mục ra từ đầu bằng `Dequeue`. `Peek` cho bạn xem mục đầu mà không lấy ra. `Clear` làm trống queue. Ví dụ thực tế: xe trên đường một chiều, người chờ hỗ trợ khách hàng, lệnh in gửi đến máy in. Thứ gì vào trước là thứ ra trước.

</template>
</Parallel>

<CodeCaption en="Queue example — first in, first out" vi="Ví dụ Queue — vào trước, ra trước" />

```csharp
Queue<string> myQueue = new Queue<string>();
myQueue.Enqueue("first in line");
myQueue.Enqueue("second in line");
myQueue.Enqueue("third in line");
myQueue.Enqueue("last in line");

Console.WriteLine(myQueue.Peek());     // "first in line" — không bị xóa
Console.WriteLine(myQueue.Dequeue());  // "first in line" — bị xóa
Console.WriteLine(myQueue.Dequeue());  // "second in line" — bị xóa
Console.WriteLine(myQueue.Count);      // 2
myQueue.Clear();
Console.WriteLine(myQueue.Count);      // 0
```

<BiHeading :level="2" anchor="stack-lifo" en="A Stack is LIFO — last in, first out" vi="Stack là LIFO — vào sau, ra trước" />

<Parallel>
<template #en>

A stack models a pile. You add items to the top with `Push` and remove items from the top with `Pop`. `Peek` looks at the top item without removing it. Real-world analogies: a stack of plates, furniture loaded into a moving truck, people boarding a plane. Whatever was added most recently is the first thing removed. The last item pushed is the first item popped.

</template>
<template #vi>

Stack mô phỏng một chồng. Bạn thêm mục vào đỉnh bằng `Push` và lấy mục ra từ đỉnh bằng `Pop`. `Peek` xem mục ở đỉnh mà không lấy ra. Ví dụ thực tế: chồng đĩa, đồ đạc chất lên xe tải chuyển nhà, người lên máy bay. Thứ được thêm gần nhất là thứ bị lấy ra trước. Mục được push sau cùng là mục được pop đầu tiên.

</template>
</Parallel>

<CodeCaption en="Stack example — last in, first out" vi="Ví dụ Stack — vào sau, ra trước" />

```csharp
Stack<string> myStack = new Stack<string>();
myStack.Push("first in line");
myStack.Push("second in line");
myStack.Push("third in line");
myStack.Push("last in line");

Console.WriteLine(myStack.Peek());  // "last in line"
Console.WriteLine(myStack.Pop());   // "last in line" — bị xóa
Console.WriteLine(myStack.Pop());   // "third in line" — bị xóa
```

<BiHeading :level="2" anchor="convert-between-collections" en="Converting between collection types" vi="Chuyển đổi giữa các kiểu collection" />

<Parallel>
<template #en>

Because `List<T>`, `Queue<T>`, and `Stack<T>` all implement `IEnumerable<T>`, you can construct any one of them from any other by passing the existing collection to the constructor. This creates a new copy — a separate object on the heap. You can convert a stack to a queue, a queue to a list, or a list to a stack, and each conversion takes one line of code.

</template>
<template #vi>

Vì `List<T>`, `Queue<T>`, và `Stack<T>` đều cài đặt `IEnumerable<T>`, bạn có thể tạo bất kỳ cái nào từ cái kia bằng cách truyền collection hiện có vào constructor. Điều này tạo ra bản sao mới — đối tượng riêng biệt trên heap. Bạn có thể chuyển stack thành queue, queue thành list, hoặc list thành stack, và mỗi chuyển đổi chỉ cần một dòng code.

</template>
</Parallel>

<CodeCaption en="Converting between Stack, Queue, and List" vi="Chuyển đổi giữa Stack, Queue và List" />

```csharp
Stack<string> myStack = new Stack<string>();
myStack.Push("first in line");
myStack.Push("second in line");
myStack.Push("third in line");
myStack.Push("last in line");

Queue<string> myQueue     = new Queue<string>(myStack);
List<string>  myList      = new List<string>(myQueue);
Stack<string> anotherStack = new Stack<string>(myList);

Console.WriteLine($@"myQueue has {myQueue.Count} items
myList has {myList.Count} items
anotherStack has {anotherStack.Count} items");
```

<BiHeading :level="2" anchor="lumberjack-exercise" en="Lumberjacks, Queues, and Stacks" vi="Tiều phu, Queue và Stack" />

<Parallel>
<template #en>

The Lumberjack exercise combines `Queue<Lumberjack>` with `Stack<Flapjack>`. Each `Lumberjack` object has a private `Stack<Flapjack>` field. The `TakeFlapjack` method pushes a random flapjack onto that stack. The `EatFlapjacks` method pops flapjacks off the stack and writes a line for each one — so flapjacks are eaten in reverse order of receipt (last received, first eaten).

</template>
<template #vi>

Bài tập Lumberjack kết hợp `Queue<Lumberjack>` với `Stack<Flapjack>`. Mỗi đối tượng `Lumberjack` có field `Stack<Flapjack>` riêng tư. Method `TakeFlapjack` đẩy một bánh kếp ngẫu nhiên lên stack. Method `EatFlapjacks` lấy bánh kếp ra khỏi stack và in một dòng cho mỗi cái — vì vậy bánh kếp được ăn theo thứ tự ngược lại với khi nhận (nhận sau, ăn trước).

</template>
</Parallel>

<Parallel>
<template #en>

The `Main` method keeps `Lumberjack` references in a `Queue<Lumberjack>`. It prompts for each lumberjack's name and flapjack count, creates the object, calls `TakeFlapjack` the specified number of times with random flapjacks, and enqueues the object. When input is complete, a `while` loop dequeues each lumberjack and calls `EatFlapjacks` — so lumberjacks eat in the order they arrived (first added, first served).

</template>
<template #vi>

Method `Main` giữ các tham chiếu `Lumberjack` trong `Queue<Lumberjack>`. Nó nhắc nhập tên và số lượng bánh kếp của mỗi tiều phu, tạo đối tượng, gọi `TakeFlapjack` số lần đã chỉ định với bánh kếp ngẫu nhiên, và enqueue đối tượng. Khi nhập xong, vòng lặp `while` dequeue từng tiều phu và gọi `EatFlapjacks` — vì vậy các tiều phu ăn theo thứ tự họ đến (thêm trước, phục vụ trước).

</template>
</Parallel>

<CodeCaption en="Lumberjack class using Stack of Flapjack enums" vi="Class Lumberjack dùng Stack enum Flapjack" />

```csharp
enum Flapjack { Crispy, Soggy, Browned, Banana }

class Lumberjack {
    private Stack<Flapjack> flapjackStack = new Stack<Flapjack>();
    public string Name { get; private set; }
    public Lumberjack(string name) { Name = name; }
    public void TakeFlapjack(Flapjack flapjack) { flapjackStack.Push(flapjack); }
    public void EatFlapjacks() {
        Console.WriteLine($"{Name} is eating flapjacks");
        while (flapjackStack.Count > 0)
            Console.WriteLine($"{Name} ate a {flapjackStack.Pop().ToString().ToLower()} flapjack");
    }
}
```

<Parallel>
<template #en>

This exercise demonstrates how `Queue` and `Stack` each enforce a specific access pattern that models a real-world process. The queue ensures lumberjacks eat in arrival order; the stack ensures each lumberjack eats their most recently received flapjack first. Neither collection requires you to write that ordering logic yourself — it is built into the data structure.

</template>
<template #vi>

Bài tập này minh họa cách `Queue` và `Stack` đều bắt buộc một mẫu truy cập cụ thể mô phỏng quy trình thực tế. Queue đảm bảo các tiều phu ăn theo thứ tự đến; stack đảm bảo mỗi tiều phu ăn bánh kếp nhận gần nhất trước. Không collection nào yêu cầu bạn tự viết logic thứ tự đó — nó được tích hợp vào cấu trúc dữ liệu.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Can't I just use a List for everything a Queue or Stack does?**

A: A `List<T>` can simulate both, but using a `Queue` or `Stack` communicates intent: any reader of your code immediately knows the access pattern. It also prevents accidental misuse — you cannot accidentally insert in the middle of a queue or access the bottom of a stack. When the real-world problem is inherently FIFO or LIFO, use the matching collection type.

**Q: What happens if I try to access a key that doesn't exist in a Dictionary?**

A: It throws a `KeyNotFoundException`. Use `ContainsKey(key)` before accessing, or use `TryGetValue(key, out value)` which returns `false` instead of throwing if the key is missing.

</CalloutBox>
