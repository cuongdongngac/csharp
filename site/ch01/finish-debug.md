---
title: "Finishing the Game and Debugging"
description: "Thêm timer, debug exception, foreach loop, sửa bug, hoàn thiện code và cập nhật source control"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế giao diện với XAML</span><span class=\"nav-en\">Designing UI with XAML</span></span>"
  link: "/ch01/xaml-ui"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Câu lệnh, lớp và mã nguồn</span><span class=\"nav-en\">Statements, Classes, and Code</span></span>"
  link: "/ch02/statements-classes"
---

<BiHeading :level="1" anchor="finish-debug" en="Finishing the Game and Debugging" vi="Hoàn thiện game và Debug" />

<Parallel>
<template #en>

Our animal match game will be more exciting if players can try to beat their best time. We'll add a timer that "ticks" after a fixed interval by repeatedly calling a method. The time elapsed since the game started will appear at the bottom of the window, constantly going up, and only stopping after the last animal is matched.

</template>
<template #vi>

Game ghép hình động vật sẽ thú vị hơn nếu người chơi có thể cố phá kỷ lục của mình. Chúng ta sẽ thêm một bộ đếm giờ "tích tắc" sau mỗi khoảng thời gian cố định bằng cách gọi lặp lại một method. Thời gian trôi qua kể từ khi bắt đầu game sẽ hiển thị ở cuối cửa sổ, liên tục tăng lên, và chỉ dừng lại sau khi cặp động vật cuối cùng được ghép.

</template>
</Parallel>

<BiHeading :level="2" anchor="add-timer" en="Add a timer to your game's code" vi="Thêm bộ đếm giờ vào code game" />

<Parallel>
<template #en>

Start by finding the `namespace` keyword near the top of MainWindow.xaml.cs and add the line `using System.Windows.Threading;` directly underneath it. Then find `public partial class MainWindow` and add three lines just after the opening curly bracket to create a new timer and two fields: `DispatcherTimer timer = new DispatcherTimer();`, `int tenthsOfSecondsElapsed;`, and `int matchesFound;`.

</template>
<template #vi>

Bắt đầu bằng cách tìm từ khóa `namespace` gần đầu file MainWindow.xaml.cs và thêm dòng `using System.Windows.Threading;` ngay bên dưới nó. Sau đó tìm `public partial class MainWindow` và thêm ba dòng ngay sau dấu ngoặc nhọn mở để tạo một timer mới và hai field: `DispatcherTimer timer = new DispatcherTimer();`, `int tenthsOfSecondsElapsed;`, và `int matchesFound;`.

</template>
</Parallel>

<Parallel>
<template #en>

Click at the beginning of the line where you call `SetUpGame()` and add two lines starting with `timer.` — as soon as you type `+=` the IDE will display a "Press TAB to insert" message. Press the Tab key and the IDE will finish the line of code and add a `Timer_Tick` method automatically.

</template>
<template #vi>

Nhấp vào đầu dòng gọi `SetUpGame()` và thêm hai dòng bắt đầu bằng `timer.` — ngay khi bạn gõ `+=` IDE sẽ hiển thị thông báo "Press TAB to insert". Nhấn phím Tab và IDE sẽ hoàn thành dòng code đó và tự động thêm method `Timer_Tick`.

</template>
</Parallel>

<Parallel>
<template #en>

The `Timer_Tick` method will update a TextBlock that spans the entire bottom row of the grid. Drag a TextBlock into the lower-left square of the grid. Use the Name box at the top of the Properties window to give it the name `timeTextBlock`. Reset its margins, center it in the cell, set the FontSize to 36px and Text to "Elapsed time". Find the ColumnSpan property and set it to 4. Add a MouseDown event handler called `TimeTextBlock_MouseDown`.

</template>
<template #vi>

Method `Timer_Tick` sẽ cập nhật một TextBlock trải dài suốt hàng cuối cùng của lưới. Kéo một TextBlock vào ô dưới cùng bên trái của lưới. Dùng ô Name ở đầu cửa sổ Properties để đặt tên cho nó là `timeTextBlock`. Reset margin, căn giữa nó trong ô, đặt FontSize là 36px và Text là "Elapsed time". Tìm thuộc tính ColumnSpan và đặt là 4. Thêm event handler MouseDown tên `TimeTextBlock_MouseDown`.

</template>
</Parallel>

<Parallel>
<template #en>

Add code to the `TimeTextBlock_MouseDown` method to reset the game if all 8 matched pairs have been found — otherwise it does nothing because the game is still running. Then add code to the `Timer_Tick` method to increment `tenthsOfSecondsElapsed`, update `timeTextBlock.Text` with the elapsed time formatted as `"0.0s"`, and stop the timer plus display "- Play again?" when `matchesFound == 8`.

</template>
<template #vi>

Thêm code vào method `TimeTextBlock_MouseDown` để reset game nếu tất cả 8 cặp đã được ghép — nếu không nó không làm gì vì game vẫn đang chạy. Rồi thêm code vào method `Timer_Tick` để tăng `tenthsOfSecondsElapsed`, cập nhật `timeTextBlock.Text` với thời gian trôi qua theo định dạng `"0.0s"`, và dừng timer đồng thời hiển thị "- Play again?" khi `matchesFound == 8`.

</template>
</Parallel>

<BiHeading :level="2" anchor="debug-exception" en="Use the debugger to troubleshoot the exception" vi="Dùng debugger để tìm nguyên nhân exception" />

<Parallel>
<template #en>

Run your code — you get an exception. Every bug has an explanation, and the Visual Studio debugger is a great tool for understanding one. The first thing to notice is that your program always throws the same type of exception with the same message: an `ArgumentOutOfRangeException` with the message "Index was out of range." That's useful information to help figure out what went wrong.

</template>
<template #vi>

Chạy code — bạn gặp một exception. Mọi bug đều có lý do giải thích, và Visual Studio debugger là công cụ tuyệt vời để tìm hiểu nguyên nhân. Điều đầu tiên cần chú ý là chương trình luôn ném ra cùng một loại exception với cùng một thông báo: `ArgumentOutOfRangeException` với nội dung "Index was out of range." Đây là thông tin hữu ích để tìm ra điều gì đã xảy ra.

</template>
</Parallel>

<Parallel>
<template #en>

Restart your game a few times and watch the Locals window closely, keeping an eye on the `animalEmoji` variable. The app is adding random emoji from the `animalEmoji` list to the TextBlocks and then removing them from the list, so its count should go down by 1 each time. Things go fine until the `animalEmoji` list is empty (Count is 0) — then you get the exception. Your app halted 17 times before throwing it.

</template>
<template #vi>

Khởi động lại game vài lần và theo dõi kỹ cửa sổ Locals, đặc biệt chú ý biến `animalEmoji`. Ứng dụng đang thêm emoji ngẫu nhiên từ danh sách `animalEmoji` vào các TextBlock rồi xóa chúng khỏi danh sách, vì vậy số lượng phải giảm đi 1 mỗi lần. Mọi thứ diễn ra bình thường cho đến khi danh sách `animalEmoji` trống (Count bằng 0) — lúc đó bạn gặp exception. Ứng dụng của bạn dừng lại 17 lần trước khi ném exception.

</template>
</Parallel>

<BiHeading :level="2" anchor="foreach-loop" en="foreach is a kind of loop that runs on every element in a collection" vi="foreach là loại vòng lặp chạy qua mọi phần tử trong một collection" />

<Parallel>
<template #en>

A loop is a way to run a block of code over and over again. Your code uses a `foreach` loop — a special kind of loop that runs the same code for each element in a collection (like your `animalEmoji` list). The `foreach` loop creates a new variable, then goes through the collection in order and executes the code block for each element, setting that variable to each value in turn.

</template>
<template #vi>

Vòng lặp là cách để chạy một khối code lặp đi lặp lại. Code của bạn dùng vòng lặp `foreach` — một loại vòng lặp đặc biệt chạy cùng một code cho từng phần tử trong một collection (như danh sách `animalEmoji` của bạn). Vòng lặp `foreach` tạo một biến mới, sau đó đi qua collection theo thứ tự và thực thi khối code cho mỗi phần tử, gán biến đó bằng từng giá trị lần lượt.

</template>
</Parallel>

<BiHeading :level="2" anchor="fix-bug" en="Figure out and fix the bug" vi="Tìm hiểu và sửa bug" />

<Parallel>
<template #en>

The reason your program is crashing is that it's trying to get the next emoji from the `animalEmoji` list but the list is empty. Before the most recent change, you had 16 TextBlocks and a list of 16 emoji — just enough to add one emoji to each TextBlock. After adding the `timeTextBlock`, you now have 17 TextBlocks but still only 16 emoji, so your program runs out of emoji and throws the exception.

</template>
<template #vi>

Lý do chương trình bị crash là nó đang cố lấy emoji tiếp theo từ danh sách `animalEmoji` nhưng danh sách đã hết. Trước khi thay đổi gần nhất, bạn có 16 TextBlock và một danh sách 16 emoji — vừa đủ để thêm một emoji vào mỗi TextBlock. Sau khi thêm `timeTextBlock`, bạn giờ có 17 TextBlock nhưng vẫn chỉ có 16 emoji, vì vậy chương trình hết emoji và ném exception.

</template>
</Parallel>

<Parallel>
<template #en>

Fix the bug by adding an `if` statement inside the `foreach` loop that skips the TextBlock with the name `timeTextBlock`. The condition to add is `if (textBlock.Name != "timeTextBlock")` — wrap the existing code inside the loop in this check. Remove any breakpoints you set during debugging.

</template>
<template #vi>

Sửa bug bằng cách thêm câu lệnh `if` bên trong vòng lặp `foreach` để bỏ qua TextBlock có tên `timeTextBlock`. Điều kiện cần thêm là `if (textBlock.Name != "timeTextBlock")` — bọc code hiện có bên trong vòng lặp vào điều kiện kiểm tra này. Xóa các breakpoint bạn đã đặt trong lúc debug.

</template>
</Parallel>

<BiHeading :level="2" anchor="finish-code" en="Add the rest of the code and finish the game" vi="Thêm phần code còn lại và hoàn thiện game" />

<Parallel>
<template #en>

Add three lines to the very end of the `SetUpGame` method, immediately after the closing bracket of the `foreach` loop: `timer.Start();`, `tenthsOfSecondsElapsed = 0;`, and `matchesFound = 0;`. These start the timer and reset the tracking fields each time a new game starts.

</template>
<template #vi>

Thêm ba dòng vào cuối method `SetUpGame`, ngay sau dấu ngoặc nhọn đóng của vòng lặp `foreach`: `timer.Start();`, `tenthsOfSecondsElapsed = 0;`, và `matchesFound = 0;`. Những dòng này khởi động timer và reset các field theo dõi mỗi khi bắt đầu game mới.

</template>
</Parallel>

<Parallel>
<template #en>

Also add `matchesFound++;` to the middle block of the `if/else` in `TextBlock_MouseDown` — specifically in the block where a matching pair is found. This line increases `matchesFound` by one every time the player successfully finds a match. Now your game has a timer that stops when the player finishes matching animals, and when the game is over you can click the timer display to play again.

</template>
<template #vi>

Cũng thêm `matchesFound++;` vào khối giữa của `if/else` trong `TextBlock_MouseDown` — cụ thể là trong khối xử lý khi tìm thấy cặp trùng khớp. Dòng này tăng `matchesFound` lên một mỗi khi người chơi ghép thành công một cặp. Giờ game của bạn có đồng hồ dừng lại khi người chơi ghép hết các con vật, và khi game kết thúc bạn có thể nhấp vào màn hình hiển thị thời gian để chơi lại.

</template>
</Parallel>

<BiHeading :level="2" anchor="update-source-control" en="Update your code in source control" vi="Cập nhật code lên source control" />

<Parallel>
<template #en>

Now that you've finished the game, commit your changes to source control. Visual Studio makes it easy — use the Git menu or the Git Changes window to stage all changes and commit them with a message describing what you did. Push the commit to your GitHub repository to keep a remote backup of your completed game.

</template>
<template #vi>

Giờ bạn đã hoàn thành game, hãy commit các thay đổi lên source control. Visual Studio làm điều này dễ dàng — dùng menu Git hoặc cửa sổ Git Changes để stage tất cả thay đổi và commit với một thông điệp mô tả những gì bạn đã làm. Push commit lên repository GitHub của bạn để lưu bản sao lưu từ xa của game đã hoàn thiện.

</template>
</Parallel>

<BiHeading :level="2" anchor="better-ifs" en="Even better ifs..." vi="Cải tiến thêm nếu muốn..." />

<Parallel>
<template #en>

Your game is pretty good! But every game — in fact, pretty much every program — can be improved. Here are a few ideas: add different kinds of animals so the same ones don't show up each time; keep track of the player's best time so they can try to beat it; make the timer count down instead of counting up so the player has a limited amount of time. Can you think of your own improvements for the game? Take a few minutes and write down at least three.

</template>
<template #vi>

Game của bạn khá tốt rồi! Nhưng mọi game — thực ra là hầu hết mọi chương trình — đều có thể cải thiện thêm. Đây là một vài ý tưởng: thêm các loại động vật khác nhau để không lặp lại cùng một con mỗi lần; lưu thành tích tốt nhất của người chơi để họ cố phá kỷ lục; làm đồng hồ đếm ngược thay vì đếm lên để người chơi có giới hạn thời gian. Bạn có thể nghĩ ra những cải tiến nào khác cho game không? Hãy dành vài phút và viết ra ít nhất ba ý tưởng.

</template>
</Parallel>

<Parallel>
<template #en>

You've built your first game in C# — congratulations! Download the complete code for this project and all other projects in this book from https://github.com/head-first-csharp/fourth-edition. The key concepts from this chapter: Visual Studio IDE, .NET Core console apps, WPF, XAML, Grid and TextBlock controls, event handlers, timers, `foreach` loops, exceptions and debugging, and source control with Git.

</template>
<template #vi>

Bạn đã xây dựng game đầu tiên bằng C# — chúc mừng! Tải về code đầy đủ cho dự án này và tất cả các dự án khác trong sách tại https://github.com/head-first-csharp/fourth-edition. Các khái niệm chính của chương này: Visual Studio IDE, ứng dụng console .NET Core, WPF, XAML, các điều khiển Grid và TextBlock, event handler, timer, vòng lặp `foreach`, exception và debugging, và quản lý mã nguồn với Git.

</template>
</Parallel>
