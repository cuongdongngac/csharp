---
title: "Exception Handling"
description: "Exception handling intro, try/catch/finally, exception types, throw, rethrow, custom exceptions"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đọc và ghi file</span><span class=\"nav-en\">Reading and Writing Files</span></span>"
  link: "/ch09/files"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Exception filter và Unity Lab</span><span class=\"nav-en\">Exception Filters and Unity Lab</span></span>"
  link: "/ch10/exception-filters"
---

<BiHeading :level="1" anchor="ch10" en="Chapter 10: Exception Handling" vi="Chương 10: Xử lý ngoại lệ" />

<Parallel>
<template #en>

Any statement in a C# program can throw an exception if something fails at runtime. An unhandled exception stops your program and displays an error window. A `try/catch` block lets you intercept exceptions and decide what to do with them — display a message, log the problem, retry the operation, or continue running. Without exception handling, even small unexpected inputs can crash your program.

</template>
<template #vi>

Bất kỳ câu lệnh nào trong chương trình C# đều có thể ném exception (ngoại lệ) nếu có gì đó thất bại lúc runtime. Exception không được xử lý sẽ dừng chương trình và hiển thị cửa sổ lỗi. Khối `try/catch` cho phép bạn bắt exception và quyết định làm gì với chúng — hiển thị thông báo, ghi nhật ký vấn đề, thử lại thao tác, hoặc tiếp tục chạy. Không có xử lý exception, ngay cả đầu vào không mong đợi nhỏ cũng có thể làm sập chương trình.

</template>
</Parallel>

<BiHeading :level="2" anchor="try-catch" en="Use try/catch to handle exceptions" vi="Dùng try/catch để xử lý exception" />

<Parallel>
<template #en>

Wrap the code that might fail in a `try` block. Write one or more `catch` blocks immediately after it, each specifying the type of exception to catch. When an exception is thrown inside the `try` block, execution jumps immediately to the first `catch` block whose exception type matches. The `catch` block receives an `Exception` object with properties like `Message` and `StackTrace` that describe what went wrong.

</template>
<template #vi>

Bọc code có thể thất bại trong khối `try`. Viết một hoặc nhiều khối `catch` ngay sau nó, mỗi cái chỉ định kiểu exception cần bắt. Khi exception được ném trong khối `try`, việc thực thi nhảy ngay đến khối `catch` đầu tiên có kiểu exception khớp. Khối `catch` nhận đối tượng `Exception` với các thuộc tính như `Message` và `StackTrace` mô tả điều gì đã xảy ra.

</template>
</Parallel>

<CodeCaption en="try/catch with multiple exception types" vi="try/catch với nhiều kiểu exception" />

```csharp
try {
    // các câu lệnh có thể ném exception
    string text = File.ReadAllText(path);
    int number  = int.Parse(text);
}
catch (FileNotFoundException ex) {
    Console.WriteLine($"File not found: {ex.Message}");
}
catch (FormatException ex) {
    Console.WriteLine($"Invalid number format: {ex.Message}");
}
catch (UnauthorizedAccessException) {
    Console.WriteLine("Access denied.");
}
```

<Parallel>
<template #en>

Each `catch` block handles a specific exception type. The runtime checks them in order and runs the first one that matches the thrown exception's type. Catching the base `Exception` type at the end acts as a catch-all, but you should avoid catch-all handlers when you can — they hide problems and make debugging harder. Handle specific exception types whenever you know what can go wrong.

</template>
<template #vi>

Mỗi khối `catch` xử lý một kiểu exception cụ thể. Runtime kiểm tra chúng theo thứ tự và chạy cái đầu tiên khớp với kiểu exception được ném. Bắt kiểu `Exception` cơ sở ở cuối đóng vai trò bắt tất cả, nhưng bạn nên tránh handler bắt tất cả khi có thể — chúng che giấu vấn đề và làm debug khó hơn. Xử lý các kiểu exception cụ thể bất cứ khi nào bạn biết điều gì có thể xảy ra.

</template>
</Parallel>

<BiHeading :level="2" anchor="finally" en="The finally block always runs" vi="Khối finally luôn chạy" />

<Parallel>
<template #en>

A `finally` block runs after the `try` and any `catch` blocks, regardless of whether an exception was thrown or caught. It runs even if an exception is not caught and the program would otherwise crash. Use `finally` for cleanup that must always happen — closing a stream, releasing a lock, or resetting shared state. You can have a `try/finally` without any `catch` block.

</template>
<template #vi>

Khối `finally` chạy sau khối `try` và bất kỳ khối `catch` nào, bất kể exception có được ném hay bắt không. Nó chạy ngay cả khi exception không được bắt và chương trình sẽ crash. Dùng `finally` cho việc dọn dẹp phải luôn xảy ra — đóng stream, giải phóng khóa, hoặc reset trạng thái chung. Bạn có thể có `try/finally` mà không có bất kỳ khối `catch` nào.

</template>
</Parallel>

<CodeCaption en="try/catch/finally structure" vi="Cấu trúc try/catch/finally" />

```csharp
StreamReader reader = null;
try {
    reader = new StreamReader("data.txt");
    Process(reader.ReadToEnd());
}
catch (IOException ex) {
    Console.WriteLine($"IO error: {ex.Message}");
}
finally {
    reader?.Close();   // luôn chạy, kể cả khi có exception
}
```

<BiHeading :level="2" anchor="throw-rethrow" en="Throw and rethrow exceptions" vi="Ném và ném lại exception" />

<Parallel>
<template #en>

Your code can throw an exception deliberately with `throw new ExceptionType("message")`. This is useful when you detect an invalid state that the caller needs to know about. Inside a `catch` block, `throw;` (with no argument) rethrows the current exception while preserving the original call stack. Rethrowing with `throw ex;` (with the variable) resets the call stack, making it harder to find the original source of the problem — prefer `throw;`.

</template>
<template #vi>

Code của bạn có thể ném exception có chủ đích bằng `throw new ExceptionType("message")`. Điều này hữu ích khi bạn phát hiện trạng thái không hợp lệ mà người gọi cần biết. Bên trong khối `catch`, `throw;` (không có đối số) ném lại exception hiện tại trong khi giữ nguyên call stack gốc. Ném lại bằng `throw ex;` (có biến) reset call stack, làm cho việc tìm nguồn gốc của vấn đề khó hơn — hãy ưu tiên dùng `throw;`.

</template>
</Parallel>

<BiHeading :level="2" anchor="exception-types" en="Many exception types, one base class" vi="Nhiều kiểu exception, một class cơ sở" />

<Parallel>
<template #en>

.NET has dozens of built-in exception classes — `FileNotFoundException`, `ArgumentException`, `NullReferenceException`, `OverflowException`, `InvalidCastException`, `DivideByZeroException`, and many more — all inheriting from `System.Exception`. Each communicates a specific kind of failure. You can also create your own exception type by writing a class that extends `Exception`. A custom exception class lets you attach domain-specific data to the exception and makes it easier for callers to write a targeted `catch` block.

</template>
<template #vi>

.NET có hàng chục class exception tích hợp sẵn — `FileNotFoundException`, `ArgumentException`, `NullReferenceException`, `OverflowException`, `InvalidCastException`, `DivideByZeroException`, và nhiều hơn nữa — tất cả kế thừa từ `System.Exception`. Mỗi cái truyền đạt một loại thất bại cụ thể. Bạn cũng có thể tạo kiểu exception riêng bằng cách viết class mở rộng `Exception`. Class exception tùy chỉnh cho phép bạn gắn dữ liệu riêng của miền vào exception và làm cho người gọi dễ viết khối `catch` nhắm mục tiêu hơn.

</template>
</Parallel>

<CodeCaption en="Creating a custom exception class" vi="Tạo class exception tùy chỉnh" />

```csharp
class OutOfCashException : Exception {
    public OutOfCashException(string message) : base(message) { }
}

// Ném nó
void GiveCash(int amount) {
    if (cash < amount)
        throw new OutOfCashException($"Only {cash} available, {amount} requested");
    cash -= amount;
}
```

<BiHeading :level="2" anchor="bubbling" en="Exceptions bubble up the call stack" vi="Exception lan truyền lên call stack" />

<Parallel>
<template #en>

When a method throws an exception and does not catch it, the exception travels up the call stack to the method that called it. If that method also does not catch it, it travels further up. This continues until either a `catch` block handles it or the program terminates. Letting an exception bubble up is sometimes the right choice — not every method needs to know how to handle every exception. A method deep in your business logic should not necessarily know how to display a dialog box.

</template>
<template #vi>

Khi method ném exception và không bắt nó, exception di chuyển lên call stack đến method đã gọi nó. Nếu method đó cũng không bắt nó, nó tiếp tục di chuyển lên trên. Điều này tiếp tục cho đến khi khối `catch` xử lý nó hoặc chương trình kết thúc. Để exception lan truyền lên đôi khi là lựa chọn đúng — không phải mọi method đều cần biết cách xử lý mọi exception. Method sâu trong logic nghiệp vụ của bạn không nhất thiết phải biết cách hiển thị hộp thoại.

</template>
</Parallel>

<BiHeading :level="2" anchor="avoid-bury" en="Handle your exceptions — do not bury them" vi="Xử lý exception — đừng chôn vùi chúng" />

<Parallel>
<template #en>

An empty `catch` block or a `catch` block that only adds a TODO comment buries the exception. The program keeps running, but it is now in an unknown state. A division by zero in a `Divide` method that silently catches the exception will return a wrong result to every caller, making the bug extremely hard to trace. If you cannot handle an exception properly right now, at minimum log it — but do not silence it with an empty catch block. Letting the exception propagate is better than hiding it.

</template>
<template #vi>

Khối `catch` rỗng hoặc khối `catch` chỉ thêm comment TODO chôn vùi exception. Chương trình tiếp tục chạy, nhưng giờ nó ở trạng thái không xác định. Lỗi chia cho không trong method `Divide` mà im lặng bắt exception sẽ trả về kết quả sai cho mọi người gọi, làm cho bug cực kỳ khó truy vết. Nếu bạn không thể xử lý exception đúng cách ngay bây giờ, ít nhất hãy ghi log — nhưng đừng im lặng nó bằng khối catch rỗng. Để exception lan truyền tốt hơn là ẩn nó.

</template>
</Parallel>

<CalloutBox type="note">

**Q: When should I catch an exception vs. let it bubble up?**

A: Catch an exception when you can genuinely recover from it or provide a meaningful response — like asking the user to choose a different file when a `FileNotFoundException` is thrown. Let it bubble up when the calling code is in a better position to decide what to do. Always prefer preventing exceptions over catching them: validate inputs before using them, check for null before dereferencing, and use `TryParse` instead of `Parse` when input comes from a user.

**Q: What is the difference between throw and throw ex?**

A: `throw;` inside a catch block rethrows the current exception unchanged, keeping the original stack trace intact. `throw ex;` creates a new exception object from the existing one, which resets the stack trace to the current line. The original source of the error becomes invisible, making debugging much harder. Always use `throw;` when you want to rethrow.

</CalloutBox>
