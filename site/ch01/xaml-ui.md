---
title: "Writing Code for the Game"
description: "Tạo SetUpGame method, thêm List emoji, chạy chương trình, source control, và xử lý cú click chuột"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Xây dựng game ghép hình</span><span class=\"nav-en\">Building the Matching Game</span></span>"
  link: "/ch01/build-the-game"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Hoàn thiện game và debug</span><span class=\"nav-en\">Finishing the Game and Debugging</span></span>"
  link: "/ch01/finish-debug"
---

<BiHeading :level="1" anchor="writing-code-for-game" en="Now You're Ready to Start Writing Code for Your Game" vi="Giờ bạn đã sẵn sàng để bắt đầu viết code cho game" />

<Parallel>
<template #en>

You've finished designing the main window — or at least enough of it to get the next part of your game working. Now it's time to add C# code to make your game work.

</template>
<template #vi>

Bạn đã hoàn thành thiết kế cửa sổ chính — hay ít nhất là đủ để đưa phần tiếp theo của game vào hoạt động. Giờ là lúc thêm code C# để game thực sự chạy được.

</template>
</Parallel>

<BiHeading :level="2" anchor="generate-setupgame" en="Generate a method to set up the game" vi="Tạo method để khởi tạo game" />

<Parallel>
<template #en>

Now that the user interface is set up, it's time to start writing code for the game. You're going to do that by generating a method (just like the `Main` method you saw earlier), and then adding code to it. Click the triangle next to MainWindow.xaml in the Solution Explorer and double-click on MainWindow.xaml.cs to open it in the IDE's code editor.

</template>
<template #vi>

Giao diện người dùng đã được thiết lập xong, giờ là lúc bắt đầu viết code cho game. Bạn sẽ làm điều đó bằng cách tạo một method (giống method `Main` bạn đã thấy trước đó), rồi thêm code vào nó. Nhấp vào hình tam giác bên cạnh MainWindow.xaml trong Solution Explorer và nhấp đúp vào MainWindow.xaml.cs để mở nó trong code editor của IDE.

</template>
</Parallel>

<Parallel>
<template #en>

Find this part of the code: `public MainWindow() { ... InitializeComponent(); }`. Click at the end of the `InitializeComponent();` line to put your cursor just to the right of the semicolon. Press Enter two times, then type: `SetUpGame();`. As soon as you type the semicolon, a red squiggly line will appear underneath SetUpGame. Click on the word SetUpGame — you should see a light bulb icon at the left side of the window. Click on it to open the Quick Actions menu and use it to generate a method.

</template>
<template #vi>

Tìm đoạn code này: `public MainWindow() { ... InitializeComponent(); }`. Nhấp vào cuối dòng `InitializeComponent();` để đặt con trỏ ngay sau dấu chấm phẩy. Nhấn Enter hai lần, rồi gõ: `SetUpGame();`. Ngay khi gõ dấu chấm phẩy, một đường gạch dưới màu đỏ ngoằn ngoèo sẽ xuất hiện bên dưới SetUpGame. Nhấp vào chữ SetUpGame — bạn sẽ thấy một biểu tượng bóng đèn ở phía trái cửa sổ. Nhấp vào nó để mở menu Quick Actions và dùng nó để tạo method.

</template>
</Parallel>

<Parallel>
<template #en>

Try running your code. Click the button at the top of the IDE to start your program. You'll see it throws an exception: `System.NotImplementedException: 'The method or operation is not implemented.'` That's actually exactly what we expected! The IDE generated a method that tells C# to throw an exception — it's a nice reminder that you still have work to do. Click the square Stop Debugging button to stop your program so you can finish implementing the SetUpGame method.

</template>
<template #vi>

Thử chạy code. Nhấp nút ở trên cùng IDE để khởi chạy chương trình. Bạn sẽ thấy nó ném ra một exception: `System.NotImplementedException: 'The method or operation is not implemented.'` Đây là chính xác những gì chúng ta kỳ vọng! IDE đã tạo ra một method có lệnh báo C# ném exception — đó là một lời nhắc nhở hữu ích rằng bạn vẫn còn việc cần làm. Nhấp nút Stop Debugging hình vuông để dừng chương trình để bạn có thể hoàn thiện method SetUpGame.

</template>
</Parallel>

<BiHeading :level="2" anchor="add-list-values" en="Add a List of animal emoji values to SetUpGame" vi="Thêm List emoji động vật vào SetUpGame" />

<Parallel>
<template #en>

Your SetUpGame method will take eight pairs of animal emoji characters and randomly assign them to the TextBlock controls so the player can match them. Select the `throw` statement that the IDE added and delete it. Then put your cursor where that statement was and type `List` — the IDE will pop up an IntelliSense window with matching keywords. Choose `List`, then type `&lt;string&gt;` and complete the line.

</template>
<template #vi>

Method SetUpGame sẽ lấy tám cặp ký tự emoji động vật và gán ngẫu nhiên chúng vào các điều khiển TextBlock để người chơi ghép đôi. Chọn câu lệnh `throw` mà IDE đã thêm vào và xóa nó đi. Rồi đặt con trỏ vào chỗ câu lệnh đó và gõ `List` — IDE sẽ hiện ra cửa sổ IntelliSense với các từ khóa phù hợp. Chọn `List`, sau đó gõ `&lt;string&gt;` và hoàn thiện dòng lệnh.

</template>
</Parallel>

<Parallel>
<template #en>

Use the Windows emoji panel (press Windows logo key + period) or go to an emoji website (such as https://emojipedia.org/nature) and copy animal emoji. Build a list of eight pairs of animal emoji between the brackets. Add a semicolon after the closing curly bracket. The red squiggly line under `mainGrid` means your program won't build until you go back to the XAML editor, click on the `&lt;Grid&gt;` tag, and enter `mainGrid` in the Name box in the Properties window.

</template>
<template #vi>

Dùng bảng emoji của Windows (nhấn phím logo Windows + dấu chấm) hoặc truy cập một trang web emoji (như https://emojipedia.org/nature) và sao chép emoji động vật. Tạo một danh sách gồm tám cặp emoji động vật giữa các dấu ngoặc nhọn. Thêm dấu chấm phẩy sau dấu ngoặc nhọn đóng. Đường gạch đỏ bên dưới `mainGrid` có nghĩa là chương trình sẽ không build được cho đến khi bạn quay lại XAML editor, nhấp vào thẻ `&lt;Grid&gt;`, và nhập `mainGrid` vào ô Name trong cửa sổ Properties.

</template>
</Parallel>

<Parallel>
<template #en>

After adding the List and the rest of the SetUpGame method, your code uses a `Random` object to pick emoji from the list and assign them to each TextBlock in the grid. The method iterates through all the TextBlocks in `mainGrid.Children`, picks a random emoji from the list, sets the TextBlock's Text to that emoji, then removes it from the list so each emoji is used exactly once.

</template>
<template #vi>

Sau khi thêm List và phần còn lại của method SetUpGame, code của bạn dùng một đối tượng `Random` để chọn emoji ngẫu nhiên từ danh sách và gán chúng vào mỗi TextBlock trong lưới. Method lặp qua tất cả TextBlock trong `mainGrid.Children`, chọn một emoji ngẫu nhiên từ danh sách, đặt Text của TextBlock thành emoji đó, rồi xóa nó khỏi danh sách để mỗi emoji chỉ được dùng đúng một lần.

</template>
</Parallel>

<BiHeading :level="2" anchor="run-program" en="Run your program" vi="Chạy chương trình" />

<Parallel>
<template #en>

Click the button in the IDE's toolbar to start your program. A window will pop up with your eight pairs of animals in random positions. The IDE goes into debugging mode while your program is running. Stop your program by clicking X in the upper-right corner of the window, or the square Stop button in the debug controls. Run it a few times — the animals will get shuffled each time.

</template>
<template #vi>

Nhấp nút trên thanh công cụ IDE để khởi chạy chương trình. Một cửa sổ sẽ hiện ra với tám cặp động vật ở các vị trí ngẫu nhiên. IDE chuyển sang chế độ debugging khi chương trình đang chạy. Dừng chương trình bằng cách nhấp X ở góc trên phải của cửa sổ, hoặc nút Stop hình vuông trong debug controls. Chạy vài lần — các con vật sẽ được xáo trộn mỗi lần.

</template>
</Parallel>

<Parallel>
<template #en>

When you build a new game, you're not just writing code — you're also running a project. A really effective way to run a project is to build it in small increments, taking stock along the way to make sure things are going in a good direction. That way you have plenty of opportunities to change course.

</template>
<template #vi>

Khi xây dựng một game mới, bạn không chỉ đang viết code — bạn đang điều hành một dự án. Một cách rất hiệu quả để thực hiện dự án là xây dựng từng bước nhỏ, liên tục đánh giá tiến độ để đảm bảo mọi thứ đang đi đúng hướng. Như vậy bạn có đủ cơ hội để điều chỉnh nếu cần.

</template>
</Parallel>

<BiHeading :level="2" anchor="source-control" en="Add your new project to source control" vi="Thêm dự án vào source control" />

<Parallel>
<template #en>

Wouldn't it be great if there was an easy way to back up your projects and access them from anywhere? What if you make a mistake — wouldn't it be really convenient to roll back to a previous version of your code? That's exactly what source control does. Visual Studio makes it easy to add your projects to source control.

</template>
<template #vi>

Sẽ tuyệt vời biết mấy nếu có một cách dễ dàng để sao lưu dự án và truy cập từ bất cứ đâu? Nếu bạn mắc lỗi — liệu có tiện không nếu có thể quay lại phiên bản code trước đó? Đó chính xác là điều source control (quản lý mã nguồn) làm. Visual Studio giúp bạn dễ dàng thêm dự án vào source control.

</template>
</Parallel>

<Parallel>
<template #en>

Git is a popular version control system, and Visual Studio will publish your source to any Git repository. Find **Add to Source Control** in the status bar at the bottom of the IDE and click on it. Visual Studio will prompt you to add your code to Git and display the **Create a Git repository** window. Visual Studio will create a repository in your GitHub account, by default with the same name as your project. Adding your project to source control is optional — you can skip this step or publish to a private repository if you prefer.

</template>
<template #vi>

Git là một hệ thống quản lý phiên bản phổ biến, và Visual Studio sẽ đẩy mã nguồn của bạn lên bất kỳ repository Git nào. Tìm **Add to Source Control** trong thanh trạng thái ở cuối IDE và nhấp vào nó. Visual Studio sẽ nhắc bạn thêm code vào Git và hiển thị cửa sổ **Create a Git repository**. Visual Studio sẽ tạo một repository trong tài khoản GitHub của bạn, mặc định có cùng tên với dự án. Thêm dự án vào source control là tùy chọn — bạn có thể bỏ qua bước này hoặc đẩy lên repository riêng tư nếu muốn.

</template>
</Parallel>

<BiHeading :level="2" anchor="mouse-clicks" en="The next step: handling mouse clicks" vi="Bước tiếp theo: xử lý cú nhấp chuột" />

<Parallel>
<template #en>

Now that the game is displaying the animals for the player to click on, we need to add code that makes the gameplay work. The player will click on animals in pairs. The first animal clicked disappears. If the second animal clicked matches the first, that one disappears too. If it doesn't, the first animal reappears. We'll make all of this work by adding an event handler — a method that gets called when certain actions (like mouse clicks, double-clicks, or windows getting resized) happen in the app.

</template>
<template #vi>

Giờ game đã hiển thị các con vật để người chơi nhấp vào, chúng ta cần thêm code để trò chơi hoạt động được. Người chơi sẽ nhấp vào các con vật theo từng cặp. Con vật đầu tiên được nhấp sẽ biến mất. Nếu con vật thứ hai nhấp vào trùng với con đầu tiên, nó cũng biến mất. Nếu không trùng, con vật đầu tiên hiện ra lại. Chúng ta sẽ làm tất cả điều này hoạt động bằng cách thêm một event handler — một method được gọi khi các hành động nhất định (như nhấp chuột, nhấp đúp, hoặc cửa sổ bị thay đổi kích thước) xảy ra trong ứng dụng.

</template>
</Parallel>

<BiHeading :level="2" anchor="textblock-mousedown" en="Make your TextBlocks respond to mouse clicks" vi="Cho phép TextBlock phản hồi cú nhấp chuột" />

<Parallel>
<template #en>

Go back to the XAML editor and click the first TextBlock tag — this will cause the IDE to select it in the designer so you can edit its properties. Then go to the Properties window and click the Event Handlers button. Scroll down the Properties window and look through the names of the different events your TextBlock can add event handlers for. Double-click inside the box to the right of the event called **MouseDown**.

</template>
<template #vi>

Quay lại XAML editor và nhấp vào thẻ TextBlock đầu tiên — điều này sẽ khiến IDE chọn nó trong designer để bạn có thể chỉnh sửa thuộc tính của nó. Rồi vào cửa sổ Properties và nhấp nút Event Handlers. Cuộn xuống cửa sổ Properties và xem qua tên của các sự kiện khác nhau mà TextBlock có thể thêm event handler. Nhấp đúp vào ô bên phải sự kiện có tên **MouseDown**.

</template>
</Parallel>

<Parallel>
<template #en>

The IDE fills in the MouseDown box with the method name `TextBlock_MouseDown`, and the XAML for the TextBlock now has a `MouseDown` property. The IDE also adds a new method to the code-behind and immediately switches to the C# editor to display it. Whenever the player clicks on the TextBlock, the app will automatically call the `TextBlock_MouseDown` method — so now we just need to add code to it, then hook up all the other TextBlocks to call it too.

</template>
<template #vi>

IDE điền tên method `TextBlock_MouseDown` vào ô MouseDown, và XAML của TextBlock giờ có thuộc tính `MouseDown`. IDE cũng thêm một method mới vào code-behind và ngay lập tức chuyển sang C# editor để hiển thị nó. Bất cứ khi nào người chơi nhấp vào TextBlock, ứng dụng sẽ tự động gọi method `TextBlock_MouseDown` — vì vậy giờ chúng ta chỉ cần thêm code vào nó, rồi kết nối tất cả TextBlock còn lại để chúng cũng gọi method này.

</template>
</Parallel>

<Parallel>
<template #en>

The `TextBlock_MouseDown` method uses two fields: `TextBlock lastTextBlockClicked` and `bool findingMatch = false`. The `findingMatch` field tracks whether the player just clicked on the first animal in a pair. The `if (findingMatch == false)` block hides the first animal and saves a reference to it. The `else if (textBlock.Text == lastTextBlockClicked.Text)` block hides the matching second animal. The final `else` block makes the first animal visible again when no match is found.

</template>
<template #vi>

Method `TextBlock_MouseDown` dùng hai field: `TextBlock lastTextBlockClicked` và `bool findingMatch = false`. Field `findingMatch` theo dõi xem người chơi vừa nhấp vào con vật đầu tiên trong một cặp hay chưa. Khối `if (findingMatch == false)` ẩn con vật đầu tiên và lưu tham chiếu đến nó. Khối `else if (textBlock.Text == lastTextBlockClicked.Text)` ẩn con vật thứ hai trùng khớp. Khối `else` cuối cùng làm con vật đầu tiên hiện lại khi không tìm thấy cặp trùng.

</template>
</Parallel>

<Parallel>
<template #en>

After adding the code for `TextBlock_MouseDown`, hook up the remaining 15 TextBlocks to the same event handler. Go to the XAML editor and select the last 15 TextBlock tags. Then use **Edit >> Find and Replace >> Quick Replace** to search for `/>` and replace it with `MouseDown="TextBlock_MouseDown"/>` — make sure there's a space before MouseDown and set the search range to **Selection** so only the selected TextBlocks are modified. Click Replace All — it should report 15 occurrences replaced.

</template>
<template #vi>

Sau khi thêm code cho `TextBlock_MouseDown`, kết nối 15 TextBlock còn lại với cùng event handler đó. Vào XAML editor và chọn 15 thẻ TextBlock cuối. Rồi dùng **Edit >> Find and Replace >> Quick Replace** để tìm `/>` và thay bằng `MouseDown="TextBlock_MouseDown"/>` — đảm bảo có dấu cách trước MouseDown và đặt phạm vi tìm kiếm là **Selection** để chỉ các TextBlock đang chọn được sửa đổi. Nhấp Replace All — nó sẽ báo đã thay thế 15 lần.

</template>
</Parallel>

<Parallel>
<template #en>

Run your program. Now you can click on pairs of animals to make them disappear. The first animal you click will disappear. If you click on its match, that one disappears too. If you click on an animal that doesn't match, the first one will appear again. When all the animals are gone, restart or close the program.

</template>
<template #vi>

Chạy chương trình. Giờ bạn có thể nhấp vào từng cặp động vật để chúng biến mất. Con vật đầu tiên bạn nhấp sẽ biến mất. Nếu bạn nhấp vào con trùng với nó, con đó cũng biến mất. Nếu bạn nhấp vào con không trùng, con đầu tiên sẽ hiện lại. Khi tất cả các con vật đã biến mất, khởi động lại hoặc đóng chương trình.

</template>
</Parallel>
