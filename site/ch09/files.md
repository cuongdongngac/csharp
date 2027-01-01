---
title: "Reading and Writing Files"
description: "Streams, FileStream, StreamWriter, StreamReader, IDisposable, and using statements"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Lambda expression</span><span class=\"nav-en\">Lambda Expressions</span></span>"
  link: "/ch09/lambdas"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Exception và try/catch</span><span class=\"nav-en\">Exceptions and try/catch</span></span>"
  link: "/ch10/exceptions"
---

<BiHeading anchor="files" en="Reading and Writing Files" vi="Đọc và ghi file" />

<Parallel>
<template #en>

.NET uses **streams** to read and write data. A stream is an abstract sequence of bytes flowing from a source to a destination. Different stream classes handle different targets — `FileStream` reads and writes bytes in a file, `MemoryStream` keeps data in memory, and `NetworkStream` communicates over a network.

</template>
<template #vi>

.NET dùng **stream** (luồng) để đọc và ghi dữ liệu. Stream là chuỗi byte trừu tượng chảy từ nguồn đến đích. Các class stream khác nhau xử lý các đích khác nhau — `FileStream` đọc và ghi byte trong file, `MemoryStream` giữ dữ liệu trong bộ nhớ, và `NetworkStream` giao tiếp qua mạng.

</template>
</Parallel>

<BiHeading :level="2" anchor="streamwriter" en="Writing Text with StreamWriter" vi="Ghi văn bản bằng StreamWriter" />

<Parallel>
<template #en>

`StreamWriter` wraps a stream and lets you write text with familiar `Write` and `WriteLine` methods. To write text to a file in three steps: open or create the file by constructing a `StreamWriter` with a filename, call `WriteLine` to write lines of text, then call `Close` to release the file and flush any buffered data.

</template>
<template #vi>

`StreamWriter` bọc stream và cho phép bạn ghi văn bản bằng các method `Write` và `WriteLine` quen thuộc. Để ghi văn bản vào file trong ba bước: mở hoặc tạo file bằng cách tạo `StreamWriter` với tên file, gọi `WriteLine` để ghi các dòng văn bản, rồi gọi `Close` để giải phóng file và flush mọi dữ liệu đã đệm.

</template>
</Parallel>

<BiHeading :level="2" anchor="streamreader" en="Reading Text with StreamReader" vi="Đọc văn bản bằng StreamReader" />

<Parallel>
<template #en>

`StreamReader` wraps a stream and lets you read text line by line with `ReadLine`, or read the entire content at once with `ReadToEnd`. Data can flow through more than one stream at a time — for example, a `StreamReader` can wrap a `FileStream` to add text-reading capability on top of raw byte reading.

</template>
<template #vi>

`StreamReader` bọc stream và cho phép bạn đọc văn bản từng dòng bằng `ReadLine`, hoặc đọc toàn bộ nội dung cùng lúc bằng `ReadToEnd`. Dữ liệu có thể chảy qua nhiều hơn một stream cùng lúc — ví dụ, `StreamReader` có thể bọc `FileStream` để thêm khả năng đọc văn bản lên trên việc đọc byte thô.

</template>
</Parallel>

<BiHeading :level="2" anchor="file-directory" en="Static File and Directory Classes" vi="Class tĩnh File và Directory" />

<Parallel>
<template #en>

The static `File` class provides one-line convenience methods: `File.ReadAllText`, `File.WriteAllText`, `File.ReadAllLines`, `File.Exists`, `File.Delete`, and more. The `Directory` class offers equivalent methods for folders. For more detailed metadata, `FileInfo` and `DirectoryInfo` are instance-based counterparts that expose properties like `Length`, `CreationTime`, and `LastWriteTime`.

</template>
<template #vi>

Class tĩnh `File` cung cấp các method tiện ích một dòng: `File.ReadAllText`, `File.WriteAllText`, `File.ReadAllLines`, `File.Exists`, `File.Delete`, và nhiều hơn nữa. Class `Directory` cung cấp các method tương đương cho thư mục. Để có metadata chi tiết hơn, `FileInfo` và `DirectoryInfo` là các đối phần dựa trên thực thể hiển thị các thuộc tính như `Length`, `CreationTime`, và `LastWriteTime`.

</template>
</Parallel>

<BiHeading :level="2" anchor="idisposable" en="IDisposable and using Statements" vi="IDisposable và câu lệnh using" />

<Parallel>
<template #en>

Many .NET classes allocate unmanaged resources — file handles, network sockets, database connections — that they won't release until you tell them to. These classes implement `IDisposable`, which has a single method: `Dispose`. You must call `Dispose` when you are finished with the object, or those resources stay locked.

</template>
<template #vi>

Nhiều class .NET cấp phát tài nguyên không được quản lý — file handle, socket mạng, kết nối cơ sở dữ liệu — mà chúng sẽ không giải phóng cho đến khi bạn bảo chúng làm vậy. Các class này cài đặt `IDisposable`, có một method duy nhất: `Dispose`. Bạn phải gọi `Dispose` khi xong với đối tượng, nếu không những tài nguyên đó vẫn bị khóa.

</template>
</Parallel>

<Parallel>
<template #en>

The `using` statement is syntactic sugar that guarantees `Dispose` is called automatically, even if an exception is thrown. You declare the object inside the `using` parentheses, followed by a block of code. When execution leaves that block — normally or via exception — the compiler-generated code calls `Dispose`. You can stack multiple `using` statements without extra curly brackets.

</template>
<template #vi>

Câu lệnh `using` là cú pháp rút gọn đảm bảo `Dispose` được gọi tự động, ngay cả khi có exception được ném. Bạn khai báo đối tượng trong dấu ngoặc tròn của `using`, theo sau là khối code. Khi việc thực thi rời khỏi khối đó — bình thường hoặc qua exception — code do trình biên dịch tạo ra gọi `Dispose`. Bạn có thể xếp chồng nhiều câu lệnh `using` mà không cần thêm dấu ngoặc nhọn.

</template>
</Parallel>

<Parallel>
<template #en>

Some streams don't flush all their data until they're closed. If you read from a `MemoryStream` before closing the `StreamWriter` that feeds it, you may get empty output. The fix is to close the `StreamWriter` first (using a nested `using` block) before calling `MemoryStream.ToArray()`.

</template>
<template #vi>

Một số stream không flush toàn bộ dữ liệu cho đến khi bị đóng. Nếu bạn đọc từ `MemoryStream` trước khi đóng `StreamWriter` cấp dữ liệu cho nó, bạn có thể nhận được kết quả rỗng. Cách sửa là đóng `StreamWriter` trước (dùng khối `using` lồng nhau) trước khi gọi `MemoryStream.ToArray()`.

</template>
</Parallel>

<BiHeading :level="2" anchor="verbatim-strings" en="Verbatim String Literals with @" vi="Chuỗi literal verbatim với @" />

<Parallel>
<template #en>

Windows file paths contain backslashes, but C# normally interprets `\` as the start of an escape sequence. Prefixing a string with `@` creates a **verbatim string literal** — backslashes are treated as literal characters and line breaks inside the string are preserved. For example, `@"C:\Logs\errors.txt"` is safe to use as a file path without doubling every backslash.

</template>
<template #vi>

Đường dẫn file Windows chứa dấu gạch chéo ngược, nhưng C# thường hiểu `\` là bắt đầu chuỗi thoát. Thêm tiền tố `@` vào chuỗi tạo ra **verbatim string literal** (chuỗi literal nguyên văn) — dấu gạch chéo ngược được coi là ký tự literal và xuống dòng bên trong chuỗi được giữ nguyên. Ví dụ, `@"C:\Logs\errors.txt"` an toàn để dùng làm đường dẫn file mà không cần nhân đôi mọi dấu gạch chéo ngược.

</template>
</Parallel>

<Parallel>
<template #en>

`Encoding.UTF8.GetString(bytes)` converts a byte array to a string. This comes up whenever you retrieve raw bytes from a `MemoryStream` or a network response and need to interpret them as human-readable text. The reverse operation — converting a string to bytes — is `Encoding.UTF8.GetBytes(text)`.

</template>
<template #vi>

`Encoding.UTF8.GetString(bytes)` chuyển đổi mảng byte thành chuỗi. Điều này xuất hiện bất cứ khi nào bạn truy xuất byte thô từ `MemoryStream` hay phản hồi mạng và cần diễn giải chúng thành văn bản có thể đọc được. Thao tác ngược lại — chuyển đổi chuỗi thành byte — là `Encoding.UTF8.GetBytes(text)`.

</template>
</Parallel>
