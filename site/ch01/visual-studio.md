---
title: "Visual Studio and Your First Project"
description: "Tại sao học C#, cài đặt Visual Studio, tạo Console App đầu tiên và chạy Hello World"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Học thế nào cho hiệu quả</span><span class=\"nav-en\">How to Learn</span></span>"
  link: "/ch00/how-to-learn"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng game ghép hình</span><span class=\"nav-en\">Building the Matching Game</span></span>"
  link: "/ch01/build-the-game"
---

<BiHeading :level="1" anchor="visual-studio-first-project" en="Start Building with C# — Visual Studio and Your First Project" vi="Bắt đầu xây dựng với C# — Visual Studio và dự án đầu tiên" />

<Parallel>
<template #en>

With C#, you've got a modern programming language and a valuable tool at your fingertips. And with Visual Studio, you've got an amazing development environment with highly intuitive features that make coding as easy as possible. Not only is Visual Studio a great tool for writing code, it's also a really valuable learning tool for exploring C#.

</template>
<template #vi>

Với C#, bạn có trong tay một ngôn ngữ lập trình hiện đại và đầy sức mạnh. Còn với Visual Studio, bạn có một môi trường phát triển tuyệt vời với những tính năng rất trực quan, giúp việc viết code trở nên dễ dàng nhất có thể. Visual Studio không chỉ là công cụ tốt để viết code — nó còn là một công cụ học tập cực kỳ có giá trị để khám phá C#.

</template>
</Parallel>

<BiHeading :level="2" anchor="why-csharp" en="Why you should learn C#" vi="Tại sao nên học C#" />

<Parallel>
<template #en>

C# is a simple, modern language that lets you do incredible things. When you learn C#, you're learning more than just a language. C# unlocks the whole world of .NET, an incredibly powerful open source platform for building all sorts of applications.

</template>
<template #vi>

C# là một ngôn ngữ đơn giản, hiện đại và cho phép bạn làm những điều phi thường. Khi học C#, bạn không chỉ học một ngôn ngữ. C# mở ra toàn bộ thế giới .NET — một nền tảng mã nguồn mở cực kỳ mạnh mẽ để xây dựng đủ loại ứng dụng.

</template>
</Parallel>

<BiHeading :level="2" anchor="install-visual-studio" en="Visual Studio is your gateway to C#" vi="Visual Studio là cánh cổng vào C#" />

<Parallel>
<template #en>

If you haven't installed Visual Studio 2019 yet, this is the time to do it. Go to https://visualstudio.microsoft.com and download the Visual Studio Community edition. If it's already installed, run the Visual Studio Installer to update your installed options.

</template>
<template #vi>

Nếu bạn chưa cài Visual Studio 2019, đây là lúc làm điều đó. Truy cập https://visualstudio.microsoft.com và tải về phiên bản Visual Studio Community. Nếu đã cài rồi, hãy chạy Visual Studio Installer để cập nhật các tùy chọn cài đặt.

</template>
</Parallel>

<Parallel>
<template #en>

**If you're on Windows:** Make sure to check the options to install support for .NET Core cross-platform development and .NET desktop development. Don't check the Game development with Unity option — you'll install Unity separately later. **If you're on a Mac:** Download and run the Visual Studio for Mac installer and make sure the .NET Core target is checked.

</template>
<template #vi>

**Nếu dùng Windows:** Đảm bảo chọn các tùy chọn để cài hỗ trợ phát triển đa nền tảng .NET Core và phát triển desktop .NET. Đừng chọn tùy chọn phát triển game với Unity — bạn sẽ cài Unity riêng sau. **Nếu dùng Mac:** Tải về và chạy bộ cài Visual Studio for Mac, đảm bảo chọn mục tiêu .NET Core.

</template>
</Parallel>

<Parallel>
<template #en>

Make sure you're installing Visual Studio, not Visual Studio Code. Visual Studio Code is an amazing open source, cross-platform code editor, but it's not tailored to .NET development the way Visual Studio is. Most projects in this book are .NET Core console apps that work on both Windows and Mac. Some chapters have Windows-only desktop projects using WPF — for those, Mac users should use the Visual Studio for Mac Learner's Guide appendix.

</template>
<template #vi>

Hãy chắc chắn bạn đang cài Visual Studio, không phải Visual Studio Code. Visual Studio Code là một trình soạn thảo code mã nguồn mở, đa nền tảng rất tuyệt vời, nhưng nó không được tối ưu cho phát triển .NET như Visual Studio. Hầu hết các dự án trong sách này là ứng dụng console .NET Core chạy được trên cả Windows lẫn Mac. Một số chương có dự án desktop chỉ chạy trên Windows dùng WPF — với những chương đó, người dùng Mac nên dùng phụ lục Hướng dẫn Visual Studio for Mac.

</template>
</Parallel>

<BiHeading :level="2" anchor="ide-overview" en="Visual Studio is a tool for writing code and exploring C#" vi="Visual Studio là công cụ viết code và khám phá C#" />

<Parallel>
<template #en>

An IDE — that's short for integrated development environment — is a text editor, visual designer, file manager, debugger... it's like a multitool for everything you need to write code. Visual Studio helps you build an application fast: it manages all your project files, makes it easy to edit your project's code, keeps track of your project's graphics and other resources, and helps you debug your code by stepping through it line by line.

</template>
<template #vi>

IDE — viết tắt của integrated development environment (môi trường phát triển tích hợp) — là trình soạn thảo văn bản, trình thiết kế trực quan, quản lý file, debugger... tất cả trong một, như một bộ đa năng cho mọi thứ bạn cần để viết code. Visual Studio giúp bạn xây dựng ứng dụng nhanh chóng: nó quản lý toàn bộ file dự án, giúp dễ dàng chỉnh sửa code, theo dõi tài nguyên đồ họa và các tài nguyên khác, đồng thời giúp debug từng dòng code.

</template>
</Parallel>

<Parallel>
<template #en>

The Visual Designer in the Visual Studio IDE is one of the easiest-to-use design tools out there. When you combine C# with XAML (the visual markup language for designing user interfaces for WPF desktop applications), you're using one of the most effective tools around for creating visual programs. Visual Studio is also a fantastic learning tool — we're going to use the IDE to explore C#, which gives us a fast track for getting important programming concepts into your brain fast.

</template>
<template #vi>

Visual Designer trong Visual Studio IDE là một trong những công cụ thiết kế dễ dùng nhất hiện có. Khi kết hợp C# với XAML (ngôn ngữ đánh dấu trực quan để thiết kế giao diện người dùng cho ứng dụng desktop WPF), bạn đang dùng một trong những bộ công cụ hiệu quả nhất để tạo chương trình có giao diện. Visual Studio còn là công cụ học tập tuyệt vời — chúng ta sẽ dùng IDE để khám phá C#, tạo ra một con đường nhanh để đưa các khái niệm lập trình quan trọng vào đầu bạn.

</template>
</Parallel>

<BiHeading :level="2" anchor="create-first-project" en="Create your first project in Visual Studio" vi="Tạo dự án đầu tiên trong Visual Studio" />

<Parallel>
<template #en>

The best way to learn C# is to start writing code, so we're going to use Visual Studio to create a new project and start writing code immediately. Start up Visual Studio 2019. When it first starts up, it shows you a "Create a new project" window. Choose "Create a new project." Don't worry if you dismiss the window — you can always get it back by choosing File >> New >> Project from the menu.

</template>
<template #vi>

Cách tốt nhất để học C# là bắt đầu viết code ngay, vì vậy chúng ta sẽ dùng Visual Studio để tạo một dự án mới và bắt đầu viết code luôn. Khởi động Visual Studio 2019. Lần đầu khởi động, nó hiển thị cửa sổ "Create a new project". Chọn "Create a new project". Đừng lo nếu bạn lỡ đóng cửa sổ — bạn luôn có thể mở lại bằng cách chọn File >> New >> Project từ menu.

</template>
</Parallel>

<Parallel>
<template #en>

Choose the Console App (.NET Core) project type by clicking on it, then press the Next button. Name your project **MyFirstConsoleApp** and click the Create button. When Visual Studio creates a new project, it gives you a starting point that you can build on. It automatically creates a class called `Program` with a method called `Main` that contains a single statement writing a line of text to the console.

</template>
<template #vi>

Chọn loại dự án Console App (.NET Core) bằng cách nhấp vào nó, rồi nhấn nút Next. Đặt tên dự án là **MyFirstConsoleApp** và nhấn nút Create. Khi Visual Studio tạo dự án mới, nó cung cấp cho bạn một điểm khởi đầu để xây dựng tiếp. Nó tự động tạo một class tên `Program` với một method tên `Main` chứa một câu lệnh duy nhất in một dòng chữ ra màn hình console.

</template>
</Parallel>

<BiHeading :level="2" anchor="run-hello-world" en="Run your new app — Hello World!" vi="Chạy ứng dụng đầu tiên — Hello World!" />

<Parallel>
<template #en>

The app Visual Studio created for you is ready to run. At the top of the Visual Studio IDE, find the button with a green triangle and your app's name and click it. The Microsoft Visual Studio Debug Console window will pop up and show you the output of the program. At the top of the window is the output: **Hello World!** Your program printed a single line of text and then exited. Press a key to close the window, then run your program again. This is how you'll run all of the .NET Core Console App projects throughout the book.

</template>
<template #vi>

Ứng dụng mà Visual Studio vừa tạo đã sẵn sàng để chạy. Ở trên cùng của Visual Studio IDE, tìm nút có hình tam giác xanh kèm tên ứng dụng và nhấp vào nó. Cửa sổ Microsoft Visual Studio Debug Console sẽ hiện ra và hiển thị kết quả của chương trình. Ở đầu cửa sổ là kết quả: **Hello World!** Chương trình của bạn in ra một dòng chữ rồi thoát. Nhấn một phím để đóng cửa sổ, rồi chạy lại chương trình. Đây là cách bạn sẽ chạy tất cả các dự án Console App .NET Core trong suốt cuốn sách.

</template>
</Parallel>

<BiHeading :level="2" anchor="xaml-intro" en="What is XAML?" vi="XAML là gì?" />

<Parallel>
<template #en>

XAML (the X is pronounced like Z, and it rhymes with "camel") is a markup language that you'll use to build user interfaces for your WPF apps. XAML is based on XML — if you've ever worked with HTML you have a head start. Here's an example of a XAML tag to draw a gray ellipse: `&lt;Ellipse Fill="Gray" Height="100" Width="75"/&gt;`. A tag starts with `&lt;` followed by a word, which identifies the control type. Tags have properties and can contain other tags.

</template>
<template #vi>

XAML (chữ X đọc như Z, vần với "camel") là một ngôn ngữ đánh dấu mà bạn sẽ dùng để xây dựng giao diện người dùng cho các ứng dụng WPF. XAML dựa trên XML — nếu bạn đã từng làm việc với HTML thì bạn có lợi thế ngay từ đầu. Đây là ví dụ một thẻ XAML để vẽ một hình elip màu xám: `&lt;Ellipse Fill="Gray" Height="100" Width="75"/&gt;`. Một thẻ bắt đầu bằng `&lt;` theo sau là một từ xác định loại điều khiển (control). Các thẻ có thuộc tính và có thể chứa các thẻ khác bên trong.

</template>
</Parallel>

<Parallel>
<template #en>

XAML is code that defines the user interface. C# is code that defines the behavior. The user interface for any WPF app is built with XAML (eXtensible Application Markup Language). Visual Studio makes it really easy to work with XAML — you'll learn a lot more about it throughout the book.

</template>
<template #vi>

XAML là code định nghĩa giao diện người dùng. C# là code định nghĩa hành vi. Giao diện người dùng cho bất kỳ ứng dụng WPF nào đều được xây dựng bằng XAML (eXtensible Application Markup Language — Ngôn ngữ Đánh dấu Ứng dụng Mở rộng). Visual Studio giúp làm việc với XAML rất dễ dàng — bạn sẽ tìm hiểu thêm nhiều hơn về nó trong suốt cuốn sách.

</template>
</Parallel>
