---
title: "Chapter 3: Methods and Classes"
description: "Making code make sense, methods with parameters/return values, Console.Write/ReadLine/TryParse, PickRandomCards app"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Điều khiển giao diện WPF</span><span class=\"nav-en\">WPF Controls</span></span>"
  link: "/ch02/wpf-controls"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng ứng dụng chọn bài</span><span class=\"nav-en\">Building the Card Picker App</span></span>"
  link: "/ch03/card-picker"
---

<BiHeading :level="1" anchor="ch03" en="Chapter 3: Objects — Get Oriented!" vi="Chương 3: Đối tượng — Hướng đối tượng!" />

<Parallel>
<template #en>

When you're building a program, start by thinking about the problem your program is supposed to solve. That's why objects are useful: they let you structure your code around the problem rather than getting bogged down in the mechanics of writing code. When you design objects well, you end up with code that is intuitive to write and easy to read and change.

</template>
<template #vi>

Khi xây dựng một chương trình, hãy bắt đầu bằng cách suy nghĩ về vấn đề mà chương trình cần giải quyết. Đó là lý do tại sao đối tượng (object) hữu ích: chúng cho phép bạn cấu trúc code xoay quanh vấn đề, thay vì bị sa lầy vào các cơ chế viết code. Khi thiết kế đối tượng tốt, bạn sẽ có code tự nhiên để viết và dễ đọc, dễ thay đổi.

</template>
</Parallel>

<Parallel>
<template #en>

If you've written a class for one program and you have another program that needs the same behavior, it makes sense to reuse that class. Reusability has been a core motivation for code organization since the earliest days of programming.

</template>
<template #vi>

Nếu bạn đã viết một class cho một chương trình và có chương trình khác cần hành vi tương tự, việc tái sử dụng class đó là hợp lý. Khả năng tái sử dụng đã là động lực cốt lõi cho việc tổ chức code từ những ngày đầu của lập trình.

</template>
</Parallel>

<BiHeading :level="2" anchor="methods-parameters" en="Some methods take parameters and return a value" vi="Một số method nhận tham số và trả về giá trị" />

<Parallel>
<template #en>

You've seen methods that simply do things. Methods can do more: they accept **parameters** as input, process that input, and produce a **return value** that the calling statement can use. The type of the return value is declared in the method signature and is called the **return type**. If a method has a return type, it must include a `return` statement.

</template>
<template #vi>

Bạn đã thấy các method chỉ đơn giản là làm gì đó. Method có thể làm nhiều hơn: chúng nhận **tham số** (parameter) làm đầu vào, xử lý đầu vào đó, và tạo ra một **giá trị trả về** (return value) mà câu lệnh gọi có thể sử dụng. Kiểu của giá trị trả về được khai báo trong chữ ký method và được gọi là **kiểu trả về** (return type). Nếu một method có kiểu trả về, nó phải có câu lệnh `return`.

</template>
</Parallel>

<CodeCaption en="Method with parameters and a return value" vi="Phương thức có tham số và giá trị trả về" />

```csharp
int Multiply(int factor1, int factor2)
{
    int product = factor1 * factor2;
    return product;
}

// Calling the method:
int height = 179;
int width = 83;
int area = Multiply(height, width);
```

<Parallel>
<template #en>

The `return` statement causes the method to stop immediately and pass its value back to the statement that called it. A method can have more than one `return` statement — as soon as any one of them executes, the method exits. A method declared with `void` does not return a value and does not require a `return` statement, though you can use a bare `return;` to exit early.

</template>
<template #vi>

Câu lệnh `return` khiến method dừng ngay lập tức và trả giá trị về cho câu lệnh đã gọi nó. Một method có thể có nhiều hơn một câu lệnh `return` — ngay khi bất kỳ câu lệnh nào trong số đó thực thi, method thoát ra. Method được khai báo với `void` không trả về giá trị và không yêu cầu câu lệnh `return`, mặc dù bạn có thể dùng `return;` đơn thuần để thoát sớm.

</template>
</Parallel>

<BiHeading :level="2" anchor="picksomecards" en="Build the PickRandomCards console app" vi="Xây dựng ứng dụng console PickRandomCards" />

<Parallel>
<template #en>

Create a new .NET Core Console App called `PickRandomCards`. Add a class file called `CardPicker.cs`. The class will have one public method, `PickSomeCards`, which takes an `int` parameter (the number of cards to pick) and returns an array of strings — `string[]`. The square brackets indicate it is an array: a single variable holding multiple values.

</template>
<template #vi>

Tạo một .NET Core Console App mới tên `PickRandomCards`. Thêm một file class tên `CardPicker.cs`. Class này sẽ có một method public tên `PickSomeCards`, nhận một tham số `int` (số lượng bài cần chọn) và trả về một mảng chuỗi — `string[]`. Dấu ngoặc vuông cho biết đây là mảng: một biến duy nhất chứa nhiều giá trị.

</template>
</Parallel>

<CodeCaption en="CardPicker class — complete implementation" vi="Lớp CardPicker — cài đặt hoàn chỉnh" />

```csharp
class CardPicker
{
    static Random random = new Random();

    public static string[] PickSomeCards(int numberOfCards)
    {
        string[] pickedCards = new string[numberOfCards];
        for (int i = 0; i < numberOfCards; i++)
        {
            pickedCards[i] = RandomValue() + " of " + RandomSuit();
        }
        return pickedCards;
    }

    private static string RandomValue()
    {
        int value = random.Next(1, 14);
        if (value == 1)  return "Ace";
        if (value == 11) return "Jack";
        if (value == 12) return "Queen";
        if (value == 13) return "King";
        return value.ToString();
    }

    private static string RandomSuit()
    {
        int value = random.Next(1, 5);
        if (value == 1) return "Spades";
        if (value == 2) return "Hearts";
        if (value == 3) return "Clubs";
        return "Diamonds";
    }
}
```

<Parallel>
<template #en>

`RandomSuit` and `RandomValue` both use multiple `return` statements. As soon as one executes, the method exits without running any remaining statements. Notice that `value.ToString()` converts the integer to a string because the method's declared return type is `string`.

</template>
<template #vi>

Cả `RandomSuit` và `RandomValue` đều dùng nhiều câu lệnh `return`. Ngay khi một câu lệnh thực thi, method thoát ra mà không chạy các câu lệnh còn lại. Chú ý rằng `value.ToString()` chuyển số nguyên thành chuỗi vì kiểu trả về đã khai báo của method là `string`.

</template>
</Parallel>

<BiHeading :level="2" anchor="console-methods" en="Three useful console methods" vi="Ba method console hữu ích" />

<Parallel>
<template #en>

`Console.Write` writes text without a newline at the end — useful for prompts. `Console.ReadLine` reads a line of text from the user and returns it as a `string`. `int.TryParse` attempts to convert a string to an integer; it returns `true` if successful and stores the result in an `out` variable, or returns `false` if the string is not a valid number.

</template>
<template #vi>

`Console.Write` ghi văn bản mà không có ký tự xuống dòng ở cuối — hữu ích cho các lời nhắc nhập liệu. `Console.ReadLine` đọc một dòng văn bản từ người dùng và trả về dưới dạng `string`. `int.TryParse` cố chuyển một chuỗi thành số nguyên; nó trả về `true` nếu thành công và lưu kết quả vào biến `out`, hoặc trả về `false` nếu chuỗi không phải là số hợp lệ.

</template>
</Parallel>

<CodeCaption en="Main method using all three console methods" vi="Phương thức Main dùng cả ba phương thức console" />

```csharp
static void Main(string[] args)
{
    Console.Write("Enter the number of cards to pick: ");
    string line = Console.ReadLine();
    if (int.TryParse(line, out int numberOfCards))
    {
        foreach (string card in CardPicker.PickSomeCards(numberOfCards))
        {
            Console.WriteLine(card);
        }
    }
    else
    {
        Console.WriteLine("Please enter a valid number.");
    }
}
```

<Parallel>
<template #en>

The `foreach` loop iterates over every element of the array returned by `PickSomeCards`, assigning each string to the `card` variable and calling `Console.WriteLine` on it. Use the debugger to step through the program: place a breakpoint on the first line of `Main`, press **F11** to step into `RandomSuit` and `RandomValue`, and add a watch for the `value` variable to see it change each time a card is picked.

</template>
<template #vi>

Vòng lặp `foreach` duyệt qua từng phần tử của mảng được `PickSomeCards` trả về, gán mỗi chuỗi vào biến `card` và gọi `Console.WriteLine` trên nó. Dùng debugger để đi từng bước qua chương trình: đặt breakpoint ở dòng đầu tiên của `Main`, nhấn **F11** để bước vào `RandomSuit` và `RandomValue`, và thêm watch cho biến `value` để xem nó thay đổi mỗi khi một lá bài được chọn.

</template>
</Parallel>

<BiHeading :level="2" anchor="ana-problem" en="Ana's game is evolving" vi="Game của Ana đang phát triển" />

<Parallel>
<template #en>

Ana is an indie game developer building a prototype where the player defends a town from alien invaders. She has written several methods defining enemy behavior: `SearchForPlayer`, `StopSearching`, `SpottedPlayer`, `CommunicatePlayerLocation`, and `CapturePlayer`. She is exploring three different game themes — humans vs. aliens, pirates, zombies — and wants the same enemy logic to work across all of them.

</template>
<template #vi>

Ana là một nhà phát triển game indie đang xây dựng prototype mà trong đó người chơi bảo vệ một thị trấn khỏi những kẻ xâm lăng ngoài hành tinh. Cô đã viết một số method định nghĩa hành vi kẻ thù: `SearchForPlayer`, `StopSearching`, `SpottedPlayer`, `CommunicatePlayerLocation`, và `CapturePlayer`. Cô đang khám phá ba chủ đề game khác nhau — người vs. người ngoài hành tinh, cướp biển, zombie — và muốn cùng logic kẻ thù đó hoạt động trong tất cả chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Copying and pasting the `Enemy` class into multiple files would leave duplicate code everywhere. Any bug fix or improvement would have to be made in every copy. There is a better solution: **objects**. Objects let Ana write the `Enemy` class once and create as many independent instances as she needs in any program.

</template>
<template #vi>

Sao chép và dán class `Enemy` vào nhiều file sẽ để lại code trùng lặp khắp nơi. Bất kỳ bản sửa lỗi hay cải tiến nào cũng phải thực hiện trong mọi bản sao. Có một giải pháp tốt hơn: **đối tượng** (object). Đối tượng cho phép Ana viết class `Enemy` một lần và tạo ra bao nhiêu thực thể độc lập tùy ý trong bất kỳ chương trình nào.

</template>
</Parallel>
