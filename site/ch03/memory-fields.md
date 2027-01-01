---
title: "Memory, Fields, and Refactoring"
description: "Build the Guy class, object initializers, C# Interactive window"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạo và dùng đối tượng</span><span class=\"nav-en\">Creating and Using Objects</span></span>"
  link: "/ch03/objects-instances"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiểu dữ liệu số và chuỗi</span><span class=\"nav-en\">Numeric Types and Strings</span></span>"
  link: "/ch04/types-strings"
---

<BiHeading :level="2" anchor="build-guy-class" en="Build a class to work with some guys" vi="Xây dựng class để làm việc với các nhân vật" />

<Parallel>
<template #en>

Joe and Bob lend each other money all the time. Let's create a `Guy` class to keep track of how much cash each of them has. The class will have two fields (`Name` and `Cash`) and three methods: `WriteMyInfo` prints the guy's current status, `GiveCash` deducts an amount from his pocket and returns what he gave, and `ReceiveCash` adds an amount to his pocket and returns what he received.

</template>
<template #vi>

Joe và Bob thường xuyên cho nhau mượn tiền. Hãy tạo một class `Guy` để theo dõi số tiền mỗi người đang có. Class sẽ có hai field (`Name` và `Cash`) và ba method: `WriteMyInfo` in ra trạng thái hiện tại của nhân vật, `GiveCash` trừ một số tiền khỏi túi anh ta và trả về số tiền đã cho, và `ReceiveCash` cộng một số tiền vào túi anh ta và trả về số tiền đã nhận.

</template>
</Parallel>

<Parallel>
<template #en>

The method names were chosen deliberately: calling `joe.GiveCash(amount)` makes immediate sense to anyone reading the code — Joe is the one giving. Calling `bob.ReceiveCash(cashGiven)` is equally clear. Choosing names that describe the real-world action is one of the most effective ways to make code self-explanatory.

</template>
<template #vi>

Tên các method được chọn có chủ đích: gọi `joe.GiveCash(amount)` có nghĩa ngay lập tức với bất kỳ ai đọc code — Joe là người đang cho. Gọi `bob.ReceiveCash(cashGiven)` cũng rõ ràng như vậy. Chọn tên mô tả hành động thực tế là một trong những cách hiệu quả nhất để code tự giải thích.

</template>
</Parallel>

<BiHeading :level="2" anchor="object-initializers" en="Object initializers: a shorter way to set up an object" vi="Object initializer: cách ngắn hơn để khởi tạo đối tượng" />

<Parallel>
<template #en>

Almost every object you create needs its fields initialized before it is useful. C# provides a shortcut called an **object initializer** that lets you set fields in the same statement that creates the object. Instead of three separate lines, you can write it in one:

</template>
<template #vi>

Hầu hết mọi đối tượng bạn tạo đều cần các field được khởi tạo trước khi có thể dùng được. C# cung cấp một cú pháp tắt gọi là **object initializer** (bộ khởi tạo đối tượng) cho phép bạn thiết lập các field trong cùng câu lệnh tạo đối tượng. Thay vì ba dòng riêng lẻ, bạn có thể viết trong một dòng:

</template>
</Parallel>

<CodeCaption en="Object initializer syntax" vi="Cú pháp khởi tạo đối tượng" />

```csharp
// Three statements
Guy joe = new Guy();
joe.Name = "Joe";
joe.Cash = 50;

// Equivalent single statement using an object initializer
Guy joe = new Guy() { Cash = 50, Name = "Joe" };
```

<Parallel>
<template #en>

As soon as you type the opening `{` after `new Guy()`, the IDE pops up an IntelliSense window showing every field you can initialize. Choose a field, set its value, add a comma, and the IDE offers the remaining fields. Object initializers make code more compact and easier to read, and the IDE makes them fast to write.

</template>
<template #vi>

Ngay khi bạn gõ dấu `{` mở sau `new Guy()`, IDE hiện ra cửa sổ IntelliSense hiển thị mọi field bạn có thể khởi tạo. Chọn một field, đặt giá trị, thêm dấu phẩy, và IDE đề xuất các field còn lại. Object initializer làm code gọn hơn và dễ đọc hơn, và IDE làm chúng nhanh chóng để viết.

</template>
</Parallel>

<BiHeading :level="2" anchor="guy-main" en="Put the Guy class to work" vi="Đưa class Guy vào hoạt động" />

<Parallel>
<template #en>

The `Main` method creates two `Guy` objects, then runs an infinite loop. Each iteration prints both guys' info, asks for an amount, and asks which guy should give it to the other. `int.TryParse` validates the input. When the user enters a blank line, the `return` statement exits `Main` and ends the program.

</template>
<template #vi>

Method `Main` tạo hai đối tượng `Guy`, rồi chạy một vòng lặp vô tận. Mỗi lần lặp in thông tin của cả hai nhân vật, hỏi số tiền, và hỏi nhân vật nào nên đưa tiền cho người kia. `int.TryParse` xác thực đầu vào. Khi người dùng nhập một dòng trống, câu lệnh `return` thoát khỏi `Main` và kết thúc chương trình.

</template>
</Parallel>

<CodeCaption en="Main method for the Guy console app" vi="Phương thức Main cho ứng dụng console Guy" />

```csharp
static void Main(string[] args)
{
    Guy joe = new Guy() { Cash = 50,  Name = "Joe" };
    Guy bob = new Guy() { Cash = 100, Name = "Bob" };

    while (true)
    {
        joe.WriteMyInfo();
        bob.WriteMyInfo();
        Console.Write("Enter an amount: ");
        string howMuch = Console.ReadLine();
        if (howMuch == "") return;

        if (int.TryParse(howMuch, out int amount))
        {
            Console.Write("Who should give the cash: ");
            string whichGuy = Console.ReadLine();
            if (whichGuy == "Joe")
            {
                int cashGiven = joe.GiveCash(amount);
                bob.ReceiveCash(cashGiven);
            }
            else if (whichGuy == "Bob")
            {
                int cashGiven = bob.GiveCash(amount);
                joe.ReceiveCash(cashGiven);
            }
            else
            {
                Console.WriteLine("Please enter 'Joe' or 'Bob'");
            }
        }
        else
        {
            Console.WriteLine("Please enter an amount (or a blank line to exit).");
        }
    }
}
```

<Parallel>
<template #en>

Step through this program in the debugger before moving on. Add watches for `joe.Cash` and `bob.Cash` and watch them change as the two guys exchange money. Understanding exactly what happens when `GiveCash` is called on one instance and `ReceiveCash` on another is the key insight for working with objects.

</template>
<template #vi>

Hãy đi từng bước qua chương trình này trong debugger trước khi tiếp tục. Thêm watch cho `joe.Cash` và `bob.Cash` và xem chúng thay đổi khi hai nhân vật trao đổi tiền. Hiểu chính xác điều gì xảy ra khi `GiveCash` được gọi trên một thực thể và `ReceiveCash` trên thực thể kia là cái nhìn sâu sắc then chốt để làm việc với đối tượng.

</template>
</Parallel>

<BiHeading :level="2" anchor="csharp-interactive" en="Use the C# Interactive window to run code instantly" vi="Dùng cửa sổ C# Interactive để chạy code ngay lập tức" />

<Parallel>
<template #en>

You don't always need a full project to run C# code. The **C# Interactive** window runs any code you type immediately. Open it with **View >> Other Windows >> C# Interactive**. Paste in a class definition and call its methods directly at the prompt — no `Main` method needed. On Windows you can also open a developer command prompt and type `csi` to start an interactive session from the terminal.

</template>
<template #vi>

Bạn không phải lúc nào cũng cần một dự án đầy đủ để chạy code C#. Cửa sổ **C# Interactive** chạy bất kỳ code nào bạn gõ ngay lập tức. Mở nó bằng **View >> Other Windows >> C# Interactive**. Dán vào một định nghĩa class và gọi các method trực tiếp tại dấu nhắc — không cần method `Main`. Trên Windows bạn cũng có thể mở developer command prompt và gõ `csi` để bắt đầu phiên tương tác từ terminal.

</template>
</Parallel>

<BiHeading :level="2" anchor="bullet-summary" en="Key points from this chapter" vi="Điểm chính của chương này" />

<Parallel>
<template #en>

- Use the `new` keyword to create instances of a class. A program can have many instances of the same class.
- Each instance has all the methods from the class and gets its own copy of every instance field.
- Use the `static` keyword to declare a field or method that does not require an instance; there is only one copy of a static field, shared by all instances.
- When a field is not static it is an **instance field**; each object gets its own copy.
- When your program creates an object it lives in memory on the **heap**.
- Visual Studio helps you add XML documentation comments (`///`) that appear in the IntelliSense window.
- Changing the structure of your code without changing what it does is called **refactoring**.
- Object initializers save you time and make your code more compact and easier to read.

</template>
<template #vi>

- Dùng từ khóa `new` để tạo thực thể của một class. Một chương trình có thể có nhiều thực thể của cùng một class.
- Mỗi thực thể có tất cả các method từ class và nhận bản sao riêng của mọi instance field.
- Dùng từ khóa `static` để khai báo field hoặc method không yêu cầu thực thể; chỉ có một bản sao của static field, được chia sẻ bởi tất cả các thực thể.
- Khi một field không phải static, nó là **instance field**; mỗi đối tượng có bản sao riêng của nó.
- Khi chương trình tạo một đối tượng, nó tồn tại trong bộ nhớ trên **heap**.
- Visual Studio giúp bạn thêm chú thích tài liệu XML (`///`) xuất hiện trong cửa sổ IntelliSense.
- Thay đổi cấu trúc code mà không thay đổi những gì nó làm được gọi là **refactoring** (tái cấu trúc).
- Object initializer tiết kiệm thời gian và làm code gọn hơn, dễ đọc hơn.

</template>
</Parallel>
