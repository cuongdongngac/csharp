---
title: "Chapter 2: Statements, Classes, and Code"
description: "Console app files, statements, IDE features, namespace and entry point Q&A"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hoàn thiện game và debug</span><span class=\"nav-en\">Finishing the Game and Debugging</span></span>"
  link: "/ch01/finish-debug"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Biến, kiểu dữ liệu và toán tử</span><span class=\"nav-en\">Variables, Types, and Operators</span></span>"
  link: "/ch02/variables-operators"
---

<BiHeading :level="1" anchor="ch02" en="Chapter 2: Dive into C#" vi="Chương 2: Khám phá C#" />

<Parallel>
<template #en>

You can get a lot of work done using the IDE, but there's only so far it can take you. Visual Studio is one of the most advanced software development tools ever made, but a powerful IDE is only the beginning. It's time to dig in to C# code: how it's structured, how it works, and how you can take control of it — because there's no limit to what you can get your apps to do.

</template>
<template #vi>

Bạn có thể làm được rất nhiều việc chỉ bằng IDE, nhưng IDE cũng chỉ đưa bạn đến một mức nhất định. Visual Studio là một trong những công cụ phát triển phần mềm tiên tiến nhất từ trước đến nay, nhưng một IDE mạnh mẽ chỉ là điểm khởi đầu. Đã đến lúc đi sâu vào code C#: cách nó được cấu trúc, cách nó hoạt động, và cách bạn kiểm soát nó — vì không có giới hạn nào cho những gì ứng dụng của bạn có thể làm.

</template>
</Parallel>

<BiHeading :level="2" anchor="files-console-app" en="Files for a console app" vi="Các file của một console app" />

<Parallel>
<template #en>

When you create a new .NET Core Console App project, Visual Studio creates two folders and three files. The key file is `Program.cs`, which contains your code. At the top is a `using` directive, followed by a `namespace` declaration, which wraps a `class`, which in turn contains a `Main` method. That `Main` method holds your program's first statement: `Console.WriteLine("Hello World!");`.

</template>
<template #vi>

Khi bạn tạo một dự án .NET Core Console App mới, Visual Studio tạo hai thư mục và ba file. File quan trọng nhất là `Program.cs`, chứa code của bạn. Ở trên cùng là một chỉ thị `using`, tiếp theo là khai báo `namespace`, bao bọc một `class`, bên trong đó chứa method `Main`. Method `Main` đó giữ câu lệnh đầu tiên của chương trình: `Console.WriteLine("Hello World!");`.

</template>
</Parallel>

<Parallel>
<template #en>

The project also gets a `.csproj` file that holds everything Visual Studio needs to build the code. Later you'll see a `bin/` folder with the built executable and an `obj/` folder for temporary build files. A solution file (`.sln`) acts as a container and can hold multiple projects, though yours has just one.

</template>
<template #vi>

Dự án cũng có một file `.csproj` chứa mọi thứ Visual Studio cần để build code. Sau này bạn sẽ thấy thư mục `bin/` chứa file thực thi đã build và thư mục `obj/` chứa các file build tạm thời. File solution (`.sln`) đóng vai trò container và có thể chứa nhiều dự án, mặc dù của bạn hiện chỉ có một.

</template>
</Parallel>

<BiHeading :level="2" anchor="statement-action" en="A statement performs one single action" vi="Một câu lệnh thực hiện một hành động duy nhất" />

<Parallel>
<template #en>

Every method is made up of statements. When your program calls a method, it executes the first statement, then the next, then the next. When the method runs out of statements — or hits a `return` statement — it ends, and execution resumes after the statement that originally called it. The building blocks of your apps are classes containing methods containing statements.

</template>
<template #vi>

Mọi method đều được tạo thành từ các câu lệnh. Khi chương trình gọi một method, nó thực thi câu lệnh đầu tiên, rồi câu tiếp theo, rồi tiếp theo nữa. Khi method hết câu lệnh — hoặc gặp câu lệnh `return` — nó kết thúc, và việc thực thi tiếp tục ngay sau câu lệnh đã gọi method đó. Các khối xây dựng của ứng dụng là các class chứa các method, bên trong chứa các câu lệnh.

</template>
</Parallel>

<Parallel>
<template #en>

The four major kinds of statements you'll use are variable declarations (to store and work with data), mathematical operators (to add, subtract, multiply, divide), conditionals (to choose between options), and loops (to run the same block over and over until a condition is satisfied).

</template>
<template #vi>

Bốn loại câu lệnh chính bạn sẽ dùng là khai báo biến (để lưu trữ và xử lý dữ liệu), toán tử số học (để cộng, trừ, nhân, chia), câu lệnh điều kiện (để lựa chọn giữa các tùy chọn), và vòng lặp (để chạy cùng một khối lệnh lặp đi lặp lại cho đến khi một điều kiện được thỏa mãn).

</template>
</Parallel>

<BiHeading :level="2" anchor="ide-helps" en="The IDE helps you build your code right" vi="IDE giúp bạn viết code đúng ngay từ đầu" />

<Parallel>
<template #en>

Modern IDEs like Visual Studio provide error highlighting, IntelliSense autocomplete, WYSIWYG window editing, and automatic code generation. When you type a method call that doesn't exist yet, Visual Studio draws a red squiggly underline and offers to generate that method for you. Press **Alt+Enter** (or **Ctrl+.**) on Windows to see the potential fix, then click **Apply** to insert the generated method.

</template>
<template #vi>

Các IDE hiện đại như Visual Studio cung cấp tô sáng lỗi, tự động hoàn thành IntelliSense, chỉnh sửa cửa sổ theo dạng WYSIWYG, và tự động tạo code. Khi bạn gõ một lời gọi method chưa tồn tại, Visual Studio vẽ đường gạch đỏ bên dưới và đề nghị tạo method đó cho bạn. Nhấn **Alt+Enter** (hoặc **Ctrl+.**) trên Windows để xem cách sửa tiềm năng, rồi nhấn **Apply** để chèn method đã tạo.

</template>
</Parallel>

<Parallel>
<template #en>

After Visual Studio generates a method, it adds a stub with a `throw new NotImplementedException()` body. Replace that with real code. This workflow — write the call first, let the IDE generate the skeleton, then fill it in — is a fast and reliable way to build out a program.

</template>
<template #vi>

Sau khi Visual Studio tạo một method, nó thêm một stub với thân hàm `throw new NotImplementedException()`. Hãy thay thế phần đó bằng code thực. Quy trình làm việc này — viết lời gọi trước, để IDE tạo khung, rồi điền vào — là cách nhanh và đáng tin cậy để phát triển chương trình.

</template>
</Parallel>

<BiHeading :level="2" anchor="qanda-namespace" en="Q&A: Namespace, entry point, and cross-platform" vi="Hỏi & Đáp: Namespace, điểm vào và đa nền tảng" />

<CalloutBox type="note">

**Q: So what exactly is a namespace, and why do I need it?**

**A:** Namespaces keep all the tools your programs use organized. .NET contains thousands of classes, so it uses namespaces to group them. The `Console` class lives in the `System` namespace, so your code needs `using System;` at the top to use it.

---

**Q: I don't quite get what the entry point is. Can you explain it one more time?**

**A:** Your program has many statements, but they can't all run at the same time. When you run your program, it needs to know which statement to start with. Your code won't build unless there is exactly one method called `Main`. The program starts running — *enters* the code — with the first statement in `Main`.

---

**Q: So my .NET Core console apps really run on other operating systems?**

**A:** Yes! .NET Core is the cross-platform implementation of .NET, so you can run your app on any computer running Windows, macOS, or Linux. You can also use `dotnet publish` to create self-contained executables for specific platforms using a runtime identifier (RID) such as `win10-x64` or `osx-x64`.

---

**Q: That's a lot of curly brackets — it's hard to keep track of them all.**

**A:** C# uses curly brackets to group statements into blocks, and they always come in pairs. The IDE helps: click on one bracket and it highlights its match. You can also use the collapse/expand button on the left margin of the editor.

</CalloutBox>
