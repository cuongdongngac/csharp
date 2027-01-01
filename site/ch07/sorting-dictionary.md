---
title: "Sorting, IComparer, and Dictionary"
description: "List members, generic collections, IEnumerable, collection initializers, List of Ducks, IComparable, IComparer, ToString override"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Enum và List</span><span class=\"nav-en\">Enums and Lists</span></span>"
  link: "/ch07/enums-lists"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Queue, Stack và IEnumerable</span><span class=\"nav-en\">Queue, Stack, and IEnumerable</span></span>"
  link: "/ch07/queue-stack"
---

<BiHeading :level="1" anchor="sorting-dictionary" en="Sorting, IComparer, and Dictionary" vi="Sắp xếp, IComparer và Dictionary" />

<Parallel>
<template #en>

Collection initializers cut down on repetitive `Add` calls. When creating a new `List<Shoe>`, you can append a pair of curly braces containing the initial items directly after the constructor call. Each item in the initializer is itself a `new` expression with its own object initializer — they nest cleanly. The result is both compact and readable.

</template>
<template #vi>

Collection initializer giảm bớt các lời gọi `Add` lặp đi lặp lại. Khi tạo `List<Shoe>` mới, bạn có thể thêm một cặp dấu ngoặc nhọn chứa các mục ban đầu trực tiếp sau lời gọi constructor. Mỗi mục trong initializer là biểu thức `new` với object initializer riêng — chúng lồng nhau gọn gàng. Kết quả vừa gọn vừa dễ đọc.

</template>
</Parallel>

<CodeCaption en="Collection initializer for a List of Shoe objects" vi="Collection initializer cho List đối tượng Shoe" />

```csharp
List<Shoe> shoeCloset = new List<Shoe>() {
    new Shoe() { Style = Style.Sneakers, Color = "Black" },
    new Shoe() { Style = Style.Clogs,    Color = "Brown" },
    new Shoe() { Style = Style.Wingtips, Color = "Black" },
    new Shoe() { Style = Style.Loafers,  Color = "Red"   },
};
```

<BiHeading :level="2" anchor="list-of-ducks" en="Create a List of Ducks" vi="Tạo List vịt" />

<Parallel>
<template #en>

A `Duck` class with `Size` and `Kind` fields (using a `KindOfDuck` enum for `Kind`) pairs well with a collection initializer. Creating a `List<Duck>` and populating it with six ducks takes one statement. A `PrintDucks` method that accepts a `List<Duck>` parameter and iterates with `foreach` then prints every duck without caring about the list's size.

</template>
<template #vi>

Class `Duck` với field `Size` và `Kind` (dùng enum `KindOfDuck` cho `Kind`) kết hợp tốt với collection initializer. Tạo `List<Duck>` và điền vào sáu con vịt chỉ cần một câu lệnh. Method `PrintDucks` nhận tham số `List<Duck>` và duyệt bằng `foreach` rồi in mọi con vịt mà không cần quan tâm kích thước list.

</template>
</Parallel>

<CodeCaption en="Duck class, KindOfDuck enum, and a List of Ducks" vi="Class Duck, enum KindOfDuck và List vịt" />

```csharp
enum KindOfDuck { Mallard, Muscovy, Loon }

class Duck {
    public int Size { get; set; }
    public KindOfDuck Kind { get; set; }
}

List<Duck> ducks = new List<Duck>() {
    new Duck() { Kind = KindOfDuck.Mallard, Size = 17 },
    new Duck() { Kind = KindOfDuck.Muscovy, Size = 18 },
    new Duck() { Kind = KindOfDuck.Loon,    Size = 14 },
    new Duck() { Kind = KindOfDuck.Muscovy, Size = 11 },
    new Duck() { Kind = KindOfDuck.Mallard, Size = 14 },
    new Duck() { Kind = KindOfDuck.Loon,    Size = 13 },
};
```

<BiHeading :level="2" anchor="icomparable" en="IComparable helps your List sort its Ducks" vi="IComparable giúp List sắp xếp vịt" />

<Parallel>
<template #en>

`List<T>.Sort()` knows how to sort any type that implements `IComparable<T>`. That interface has one member: a `CompareTo` method that takes another object of the same type and returns a positive integer if `this` comes after it, a negative integer if `this` comes before it, and zero if they are equal. Add `IComparable<Duck>` to the `Duck` class declaration and implement `CompareTo` based on `Size`, then calling `ducks.Sort()` sorts the list from smallest to largest.

</template>
<template #vi>

`List<T>.Sort()` biết cách sắp xếp bất kỳ kiểu nào cài đặt `IComparable<T>`. Interface đó có một thành viên: method `CompareTo` nhận đối tượng khác cùng kiểu và trả về số nguyên dương nếu `this` đứng sau, số nguyên âm nếu `this` đứng trước, và 0 nếu chúng bằng nhau. Thêm `IComparable<Duck>` vào khai báo class `Duck` và cài đặt `CompareTo` dựa trên `Size`, rồi gọi `ducks.Sort()` sắp xếp list từ nhỏ nhất đến lớn nhất.

</template>
</Parallel>

<CodeCaption en="Duck implementing IComparable to enable sorting by Size" vi="Duck cài đặt IComparable để sắp xếp theo Size" />

```csharp
class Duck : IComparable<Duck> {
    public int Size { get; set; }
    public KindOfDuck Kind { get; set; }

    public int CompareTo(Duck duckToCompare) {
        if (this.Size > duckToCompare.Size) return  1;
        if (this.Size < duckToCompare.Size) return -1;
        return 0;
    }
}

ducks.Sort();          // sắp xếp nhỏ nhất đến lớn nhất theo Size
PrintDucks(ducks);
```

<BiHeading :level="2" anchor="icomparer" en="Use IComparer to tell your List how to sort" vi="Dùng IComparer để chỉ định cách sắp xếp" />

<Parallel>
<template #en>

`IComparable<T>` on the class itself defines the default sort order. When you want a different order — or when you cannot modify the class — pass an `IComparer<T>` object to the overloaded `Sort` method. `IComparer<T>` has one member: a `Compare(T x, T y)` method with the same positive/negative/zero convention as `CompareTo`. Create a separate class that implements `IComparer<Duck>`, instantiate it, and pass it to `Sort`.

</template>
<template #vi>

`IComparable<T>` trên bản thân class định nghĩa thứ tự sắp xếp mặc định. Khi bạn muốn thứ tự khác — hoặc khi không thể sửa class — truyền đối tượng `IComparer<T>` vào phiên bản nạp chồng của method `Sort`. `IComparer<T>` có một thành viên: method `Compare(T x, T y)` với quy ước dương/âm/không giống `CompareTo`. Tạo class riêng cài đặt `IComparer<Duck>`, khởi tạo nó, và truyền vào `Sort`.

</template>
</Parallel>

<CodeCaption en="IComparer implementation for sorting Ducks by size" vi="Cài đặt IComparer để sắp xếp vịt theo size" />

```csharp
class DuckComparerBySize : IComparer<Duck> {
    public int Compare(Duck x, Duck y) {
        if (x.Size < y.Size) return -1;
        if (x.Size > y.Size) return  1;
        return 0;
    }
}

IComparer<Duck> sizeComparer = new DuckComparerBySize();
ducks.Sort(sizeComparer);
PrintDucks(ducks);
```

<Parallel>
<template #en>

You can create multiple `IComparer<Duck>` classes — one that sorts by size, one by kind, one that sorts by size then kind — and choose among them at runtime. A comparer object can even have its own fields that control the sort order. Add a `SortBy` field of type `SortCriteria` enum to a single `DuckComparer` class, set it before calling `Sort`, and the same comparer object can sort in two completely different ways.

</template>
<template #vi>

Bạn có thể tạo nhiều class `IComparer<Duck>` — một sắp xếp theo kích thước, một theo loài, một sắp xếp theo kích thước rồi loài — và chọn giữa chúng lúc runtime. Đối tượng comparer còn có thể có field riêng kiểm soát thứ tự sắp xếp. Thêm field `SortBy` kiểu enum `SortCriteria` vào một class `DuckComparer` duy nhất, đặt nó trước khi gọi `Sort`, và cùng đối tượng comparer đó có thể sắp xếp theo hai cách hoàn toàn khác nhau.

</template>
</Parallel>

<CodeCaption en="DuckComparer with configurable sort criteria" vi="DuckComparer với tiêu chí sắp xếp có thể cấu hình" />

```csharp
enum SortCriteria { SizeThenKind, KindThenSize }

class DuckComparer : IComparer<Duck> {
    public SortCriteria SortBy = SortCriteria.SizeThenKind;

    public int Compare(Duck x, Duck y) {
        if (SortBy == SortCriteria.SizeThenKind) {
            if (x.Size  > y.Size)  return  1;
            if (x.Size  < y.Size)  return -1;
            if (x.Kind  > y.Kind)  return  1;
            if (x.Kind  < y.Kind)  return -1;
            return 0;
        } else {
            if (x.Kind  > y.Kind)  return  1;
            if (x.Kind  < y.Kind)  return -1;
            if (x.Size  > y.Size)  return  1;
            if (x.Size  < y.Size)  return -1;
            return 0;
        }
    }
}
```

<BiHeading :level="2" anchor="generic-collections" en="Generic .NET collections and IEnumerable" vi="Generic collection của .NET và IEnumerable" />

<Parallel>
<template #en>

All generic collections — `List<T>`, `Dictionary<TKey, TValue>`, `Queue<T>`, `Stack<T>` — implement `IEnumerable<T>`. That means you can use a `foreach` loop with any of them. `IEnumerable<T>` also enables covariance: you can assign a `List<Duck>` to an `IEnumerable<Duck>` variable, and pass that to a method that accepts `IEnumerable<Duck>` or `IEnumerable<Animal>` if covariance applies. This makes code that works with sequences flexible and reusable.

</template>
<template #vi>

Tất cả generic collection — `List<T>`, `Dictionary<TKey, TValue>`, `Queue<T>`, `Stack<T>` — đều cài đặt `IEnumerable<T>`. Có nghĩa là bạn có thể dùng vòng lặp `foreach` với bất kỳ cái nào trong số chúng. `IEnumerable<T>` cũng cho phép covariance (hiệp biến): bạn có thể gán `List<Duck>` cho biến `IEnumerable<Duck>`, và truyền nó vào method nhận `IEnumerable<Duck>` hoặc `IEnumerable<Animal>` nếu covariance áp dụng. Điều này làm cho code làm việc với chuỗi trở nên linh hoạt và tái sử dụng được.

</template>
</Parallel>

<CalloutBox type="note">

**Q: When should I use an enum instead of a collection?**

A: Enums and collections solve different problems. An enum defines a fixed set of named constants — it is a type, not an object. A collection stores a dynamic set of object references or values that can change at runtime. Enums cannot implement interfaces or have methods, and their set of values is fixed at compile time. Use an enum when you need a closed set of categories; use a collection when you need to store and manipulate a variable number of values.

</CalloutBox>
