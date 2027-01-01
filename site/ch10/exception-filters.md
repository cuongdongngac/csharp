---
title: "Exception Filters and Unity Lab"
description: "Exception filters, LoanShark example, best practices, Unity Lab 6 Scene Navigation"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Exception và try/catch</span><span class=\"nav-en\">Exceptions and try/catch</span></span>"
  link: "/ch10/exceptions"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">ASP.NET Core Blazor</span><span class=\"nav-en\">ASP.NET Core Blazor</span></span>"
  link: "/appx/blazor"
---

<BiHeading :level="1" anchor="exception-filters" en="Exception Filters and Unity Lab" vi="Exception Filter và Unity Lab" />

<Parallel>
<template #en>

Exception filters let you catch an exception only when a specific condition is true. You add a `when` clause after the exception type in a `catch` block. If the condition is false, the `catch` block is skipped and the exception falls through to the next `catch` block. This lets you write precise handlers for situations where the same exception type can arise from different causes that need different responses.

</template>
<template #vi>

Exception filter cho phép bạn bắt exception chỉ khi một điều kiện cụ thể đúng. Bạn thêm mệnh đề `when` sau kiểu exception trong khối `catch`. Nếu điều kiện là false, khối `catch` bị bỏ qua và exception rơi xuống khối `catch` tiếp theo. Điều này cho phép bạn viết các handler chính xác cho các tình huống mà cùng kiểu exception có thể phát sinh từ các nguyên nhân khác nhau cần phản hồi khác nhau.

</template>
</Parallel>

<BiHeading :level="2" anchor="loanshark" en="LoanShark example — exception filters in action" vi="Ví dụ LoanShark — exception filter trong thực tế" />

<Parallel>
<template #en>

Consider a loan shark collecting cash from characters in a game. When `GiveCash` throws an `OutOfCashException`, the loan shark normally dishes out a gangland lesson. But the golden rule is: never try to collect from Al Capone. An exception filter handles that special case cleanly — the first `catch` block runs only when `guy.Name == "Al Capone"`, and the second `catch` block handles everyone else.

</template>
<template #vi>

Hãy xem xét một tên cho vay nặng lãi thu tiền từ các nhân vật trong game. Khi `GiveCash` ném `OutOfCashException`, tên cho vay nặng lãi thường dạy một bài học theo kiểu giang hồ. Nhưng nguyên tắc vàng là: đừng bao giờ cố thu tiền từ Al Capone. Exception filter xử lý trường hợp đặc biệt đó gọn gàng — khối `catch` đầu tiên chỉ chạy khi `guy.Name == "Al Capone"`, và khối `catch` thứ hai xử lý tất cả người còn lại.

</template>
</Parallel>

<CodeCaption en="Exception filter with the when keyword" vi="Exception filter với từ khóa when" />

```csharp
try {
    loanShark += guy.GiveCash(amount);
    emergencyReserves -= amount;
}
catch (OutOfCashException) when (guy.Name == "Al Capone") {
    Console.WriteLine("Don't mess with the mafia boss");
    loanShark += amount;
}
catch (OutOfCashException ex) {
    Console.Error.WriteLine(
        $"Time to teach {guy.Name} a lesson: {ex.Message}");
}
```

<Parallel>
<template #en>

When the first `catch` block's `when` condition is false — that is, `guy.Name` is not `"Al Capone"` — the runtime treats it as if that `catch` block did not match and moves to the next one. The exception is never considered handled until a matching `catch` block actually runs. This is different from catching the exception and rethrowing it, which would unwind the stack.

</template>
<template #vi>

Khi điều kiện `when` của khối `catch` đầu tiên là false — tức là `guy.Name` không phải `"Al Capone"` — runtime coi như khối `catch` đó không khớp và chuyển sang cái tiếp theo. Exception không bao giờ được coi là đã xử lý cho đến khi khối `catch` khớp thực sự chạy. Điều này khác với việc bắt exception rồi ném lại, điều đó sẽ unwind (thu gọn) stack.

</template>
</Parallel>

<BiHeading :level="2" anchor="precise-handlers" en="Build the most precise exception handlers you can" vi="Xây dựng handler exception càng chính xác càng tốt" />

<Parallel>
<template #en>

The IDE does not wrap everything in `try/catch` automatically because there is no one-size-fits-all approach to handling the unexpected. Sometimes you should prevent an exception before it happens. Sometimes you should catch and handle it. Sometimes you should let it bubble up so a higher-level piece of code can decide what to do. Planning exception handling means thinking about which of these three strategies applies to each potential failure point.

</template>
<template #vi>

IDE không tự động bọc mọi thứ trong `try/catch` vì không có cách tiếp cận một-size-fits-all để xử lý những điều bất ngờ. Đôi khi bạn nên ngăn exception trước khi nó xảy ra. Đôi khi bạn nên bắt và xử lý nó. Đôi khi bạn nên để nó lan truyền lên để một đoạn code cấp cao hơn quyết định phải làm gì. Lên kế hoạch xử lý exception có nghĩa là suy nghĩ về chiến lược nào trong ba chiến lược này áp dụng cho từng điểm có thể thất bại.

</template>
</Parallel>

<Parallel>
<template #en>

.NET has many exception classes inheriting from `System.Exception` precisely because different failures need different responses. A `FileNotFoundException` might prompt the user to browse for a different file; an `UnauthorizedAccessException` might display a permissions error; a `FormatException` might ask the user to re-enter a value. Catching `Exception` at the top level handles them all the same way, which is rarely what you want.

</template>
<template #vi>

.NET có nhiều class exception kế thừa từ `System.Exception` chính xác vì các thất bại khác nhau cần phản hồi khác nhau. `FileNotFoundException` có thể nhắc người dùng duyệt đến file khác; `UnauthorizedAccessException` có thể hiển thị lỗi quyền truy cập; `FormatException` có thể yêu cầu người dùng nhập lại giá trị. Bắt `Exception` ở cấp cao nhất xử lý tất cả chúng theo cùng một cách, điều đó hiếm khi là điều bạn muốn.

</template>
</Parallel>

<BiHeading :level="2" anchor="using-syntactic-sugar" en="The using statement is syntactic sugar" vi="Câu lệnh using là cú pháp rút gọn" />

<Parallel>
<template #en>

The `using` statement is shorthand for a `try/finally` block that calls `Dispose`. When you write `using (var sw = new StreamWriter(...)) { ... }`, the compiler generates a `try` block containing your code and a `finally` block that calls `sw.Dispose()`. This guarantees cleanup even if an exception is thrown inside the block. You can only use `using` with types that implement `IDisposable` — the compiler enforces this.

</template>
<template #vi>

Câu lệnh `using` là viết tắt của khối `try/finally` gọi `Dispose`. Khi bạn viết `using (var sw = new StreamWriter(...)) { ... }`, trình biên dịch tạo khối `try` chứa code của bạn và khối `finally` gọi `sw.Dispose()`. Điều này đảm bảo dọn dẹp ngay cả khi exception được ném bên trong khối. Bạn chỉ có thể dùng `using` với các kiểu cài đặt `IDisposable` — trình biên dịch bắt buộc điều này.

</template>
</Parallel>

<CalloutBox type="note">

**Q: Is it OK to do exception handling inside a using block?**

A: Yes. A `using` block is just a `try/finally` under the hood, so you can add `catch` blocks inside it exactly as you would with any other `try` block.

**Q: Can I have a try without a catch — only a finally?**

A: Yes. `try { ... } finally { ... }` is valid. If code in the `try` block throws, the `finally` block runs before the exception propagates to the caller. This pattern is useful when you want to guarantee cleanup without swallowing the exception.

**Q: Should I always use a using statement with IDisposable objects?**

A: Yes, whenever practical. You can call `Dispose()` manually, but a `using` block guarantees that `Dispose` is called even if an unexpected exception is thrown. The only common exception is when you need to keep the object alive across method boundaries — in that case, you must track it manually and call `Dispose` when you are truly done with it.

</CalloutBox>

<BiHeading :level="2" anchor="unity-lab-6" en="Unity Lab 6 — Scene Navigation" vi="Unity Lab 6 — Điều hướng Scene" />

<Parallel>
<template #en>

Unity Lab 6 builds on the NavMesh, NavMesh Agent, and raycasting work from the previous lab. In this lab you extend the scene by adding stairs, a ramp, a platform, and an obstacle. The goal is to understand how Unity's pathfinding AI handles different terrain features, and to get more practice writing C# code inside MonoBehaviours.

</template>
<template #vi>

Unity Lab 6 xây dựng dựa trên công việc NavMesh, NavMesh Agent và raycasting từ lab trước. Trong lab này bạn mở rộng scene bằng cách thêm cầu thang, dốc, sân thượng và chướng ngại vật. Mục tiêu là hiểu cách AI tìm đường của Unity xử lý các đặc điểm địa hình khác nhau, và luyện tập thêm việc viết code C# bên trong MonoBehaviour.

</template>
</Parallel>

<Parallel>
<template #en>

The four key pieces from the previous lab work together: the NavMesh defines walkable areas baked from the scene geometry; the NavMesh Agent component moves the Player GameObject by calling `SetDestination`; `Camera.ScreenPointToRay` and `Physics.Raycast` convert a mouse-click screen position into a 3D world point; and `NavMeshAgent.SetDestination` tells the agent to path-find to that point. Adding stairs and a ramp requires adjusting the bake settings — Step Height must exceed the stair rise, and Max Slope must accommodate the ramp's incline.

</template>
<template #vi>

Bốn thành phần chính từ lab trước hoạt động cùng nhau: NavMesh xác định các khu vực có thể đi được được bake từ hình học scene; component NavMesh Agent di chuyển GameObject Player bằng cách gọi `SetDestination`; `Camera.ScreenPointToRay` và `Physics.Raycast` chuyển đổi vị trí màn hình khi nhấp chuột thành điểm thế giới 3D; và `NavMeshAgent.SetDestination` nói với agent để tìm đường đến điểm đó. Thêm cầu thang và dốc yêu cầu điều chỉnh cài đặt bake — Step Height phải vượt quá độ cao bậc thang, và Max Slope phải phù hợp với độ nghiêng của dốc.

</template>
</Parallel>

<Parallel>
<template #en>

The bonus challenge for this lab asks you to write a `MoveCamera` script. The script should use `Input.GetKey(KeyCode.LeftArrow)` and the other arrow keys to rotate the camera around the player, and use `Input.GetAxis("Mouse ScrollWheel")` to zoom in and out. The script holds a `Transform` field called `Player` so it knows what point to orbit around — drag the Player GameObject onto that field in the Inspector to wire it up.

</template>
<template #vi>

Thách thức thêm cho lab này yêu cầu bạn viết script `MoveCamera`. Script nên dùng `Input.GetKey(KeyCode.LeftArrow)` và các phím mũi tên khác để xoay camera xung quanh người chơi, và dùng `Input.GetAxis("Mouse ScrollWheel")` để phóng to thu nhỏ. Script giữ field `Transform` tên `Player` để biết điểm nào để quay quanh — kéo Player GameObject lên field đó trong Inspector để kết nối.

</template>
</Parallel>
