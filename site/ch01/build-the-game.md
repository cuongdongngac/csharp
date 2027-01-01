---
title: "Building the Matching Game"
description: "Tạo WPF project, tìm hiểu XAML, thiết kế cửa sổ game, thêm hàng/cột và TextBlock"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Visual Studio và dự án đầu tiên</span><span class=\"nav-en\">Visual Studio and Your First Project</span></span>"
  link: "/ch01/visual-studio"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Thiết kế giao diện với XAML</span><span class=\"nav-en\">Designing UI with XAML</span></span>"
  link: "/ch01/xaml-ui"
---

<BiHeading :level="1" anchor="build-the-game" en="Let's Build a Game!" vi="Cùng xây dựng một game!" />

<Parallel>
<template #en>

You've built your first C# app, and that's great! Now let's build something a little more complex. We're going to build an animal matching game, where a player is shown a grid of 16 animals and needs to click on pairs to make them disappear. Building different kinds of projects is an important tool in your C# learning toolbox.

</template>
<template #vi>

Bạn đã xây dựng ứng dụng C# đầu tiên — thật tuyệt! Giờ hãy xây dựng thứ gì đó phức tạp hơn một chút. Chúng ta sẽ làm một game ghép hình động vật, trong đó người chơi được hiển thị một lưới 16 con vật và cần nhấp vào từng cặp để chúng biến mất. Xây dựng các loại dự án khác nhau là một công cụ quan trọng trong bộ dụng cụ học C# của bạn.

</template>
</Parallel>

<BiHeading :level="2" anchor="wpf-app" en="Your animal matching game is a WPF app" vi="Game ghép hình động vật của bạn là một ứng dụng WPF" />

<Parallel>
<template #en>

We chose WPF (Windows Presentation Foundation) for some of the projects in this book because it gives you tools to design highly detailed user interfaces that run on many different versions of Windows. Console apps are great if you just need text input and output. If you want a visual app displayed in a window, you'll need to use a different technology — that's why your animal matching game will be a WPF app.

</template>
<template #vi>

Chúng tôi chọn WPF (Windows Presentation Foundation) cho một số dự án trong sách vì nó cung cấp công cụ để thiết kế giao diện người dùng chi tiết, chạy được trên nhiều phiên bản Windows khác nhau. Ứng dụng console rất tốt nếu bạn chỉ cần nhập và xuất văn bản. Nếu bạn muốn một ứng dụng có giao diện hiển thị trong cửa sổ, bạn cần dùng một công nghệ khác — đó là lý do game ghép hình động vật của bạn sẽ là một ứng dụng WPF.

</template>
</Parallel>

<Parallel>
<template #en>

Are you a Mac user? A learning path just for you is included, featuring Visual Studio for Mac. See the Visual Studio for Mac Learner's Guide appendix at the end of the book. It has a complete replacement for this chapter and Mac versions of all WPF projects throughout the book. The Mac versions of WPF projects use ASP.NET Core, which you can also build on Windows.

</template>
<template #vi>

Bạn đang dùng Mac? Sách có sẵn một lộ trình học riêng cho bạn với Visual Studio for Mac. Xem phụ lục Hướng dẫn Visual Studio for Mac ở cuối sách. Phụ lục này thay thế hoàn toàn chương này và cung cấp phiên bản Mac cho tất cả các dự án WPF trong sách. Các phiên bản Mac của dự án WPF dùng ASP.NET Core, mà bạn cũng có thể xây dựng trên Windows.

</template>
</Parallel>

<Parallel>
<template #en>

Here's how you'll build your game. First you'll create a new desktop application project in Visual Studio. Then you'll use XAML to build the window. You'll write C# code to add random animal emoji to the window. The game needs to let the user click on pairs of emoji to match them. Finally, you'll make the game more exciting by adding a timer.

</template>
<template #vi>

Đây là cách bạn sẽ xây dựng game. Đầu tiên, tạo một dự án ứng dụng desktop mới trong Visual Studio. Rồi dùng XAML để xây dựng cửa sổ. Bạn sẽ viết code C# để thêm các emoji động vật ngẫu nhiên vào cửa sổ. Game cần cho phép người dùng nhấp vào từng cặp emoji để ghép chúng. Cuối cùng, bạn sẽ làm game thú vị hơn bằng cách thêm đồng hồ đếm giờ.

</template>
</Parallel>

<BiHeading :level="2" anchor="create-wpf-project" en="Create a WPF project in Visual Studio" vi="Tạo dự án WPF trong Visual Studio" />

<Parallel>
<template #en>

Start up a new instance of Visual Studio 2019 and create a new project. We're going to build our game as a desktop app using WPF, so select **WPF App (.NET)** and click Next. Visual Studio will ask you to configure your project — enter **MatchGame** as the project name and click the Create button.

</template>
<template #vi>

Khởi động một phiên bản mới của Visual Studio 2019 và tạo dự án mới. Chúng ta sẽ xây dựng game dưới dạng ứng dụng desktop dùng WPF, vì vậy chọn **WPF App (.NET)** và nhấn Next. Visual Studio sẽ yêu cầu bạn cấu hình dự án — nhập **MatchGame** làm tên dự án và nhấn nút Create.

</template>
</Parallel>

<BiHeading :level="2" anchor="files-created" en="Visual Studio created a project folder full of files for you" vi="Visual Studio đã tạo sẵn một thư mục dự án đầy đủ file" />

<Parallel>
<template #en>

As soon as you created the new project, Visual Studio added a new folder called MatchGame and filled it with all of the files and folders that your project needs. You'll be making changes to two of these files: **MainWindow.xaml** (which contains the XAML code that defines the user interface of the main window) and **MainWindow.xaml.cs** (where the C# code that makes your game work will go).

</template>
<template #vi>

Ngay sau khi bạn tạo dự án mới, Visual Studio thêm một thư mục mới tên MatchGame và điền vào đó tất cả các file và thư mục mà dự án cần. Bạn sẽ chỉnh sửa hai file trong số đó: **MainWindow.xaml** (chứa code XAML định nghĩa giao diện người dùng của cửa sổ chính) và **MainWindow.xaml.cs** (nơi code C# làm cho game hoạt động sẽ được đặt vào).

</template>
</Parallel>

<Parallel>
<template #en>

Adjust your IDE to match the screenshot in the book. Open MainWindow.xaml by double-clicking on it in the Solution Explorer window. Then open the Toolbox and Error List windows by choosing them from the View menu. You can figure out the purpose of many of these windows and files based on their names and common sense — take a minute and think about what each part of the Visual Studio IDE does.

</template>
<template #vi>

Điều chỉnh IDE của bạn cho giống với ảnh chụp màn hình trong sách. Mở MainWindow.xaml bằng cách nhấp đúp vào nó trong cửa sổ Solution Explorer. Sau đó mở cửa sổ Toolbox và Error List bằng cách chọn chúng từ menu View. Bạn có thể đoán ra mục đích của nhiều cửa sổ và file này dựa vào tên và suy luận thông thường — hãy dành một chút thời gian để nghĩ xem mỗi phần của Visual Studio IDE làm gì.

</template>
</Parallel>

<BiHeading :level="2" anchor="xaml-intro-detail" en="Use XAML to design your window" vi="Dùng XAML để thiết kế cửa sổ" />

<Parallel>
<template #en>

XAML, which stands for Extensible Application Markup Language, is a flexible markup language that C# developers use to design user interfaces. You'll be building an app with two different kinds of code: first you'll design the user interface with XAML, then you'll add C# code to make the game run. If you've used HTML to design a web page, you'll see a lot of similarities with XAML.

</template>
<template #vi>

XAML, viết tắt của Extensible Application Markup Language (Ngôn ngữ Đánh dấu Ứng dụng Mở rộng), là một ngôn ngữ đánh dấu linh hoạt mà lập trình viên C# dùng để thiết kế giao diện người dùng. Bạn sẽ xây dựng ứng dụng với hai loại code khác nhau: trước tiên thiết kế giao diện người dùng bằng XAML, sau đó thêm code C# để game hoạt động. Nếu bạn đã dùng HTML để thiết kế trang web, bạn sẽ thấy rất nhiều điểm tương đồng với XAML.

</template>
</Parallel>

<Parallel>
<template #en>

WPF applications use XAML for user interface design — and so do other kinds of C# projects. Not only can you use XAML for desktop apps, you can also use the same skills to build C# Android and iOS mobile apps with Xamarin Forms. That's why building user interfaces in XAML is an important skill for any C# developer, and why you'll learn a lot more about XAML throughout the book.

</template>
<template #vi>

Ứng dụng WPF dùng XAML để thiết kế giao diện người dùng — và nhiều loại dự án C# khác cũng vậy. Không chỉ dùng XAML cho ứng dụng desktop, bạn còn có thể dùng kỹ năng tương tự để xây dựng ứng dụng di động Android và iOS bằng C# với Xamarin Forms. Đó là lý do tại sao xây dựng giao diện người dùng bằng XAML là một kỹ năng quan trọng với bất kỳ lập trình viên C# nào, và tại sao bạn sẽ học thêm nhiều hơn về XAML trong suốt cuốn sách.

</template>
</Parallel>

<BiHeading :level="2" anchor="window-size-title" en="Set the window size and title with XAML properties" vi="Đặt kích thước cửa sổ và tiêu đề bằng thuộc tính XAML" />

<Parallel>
<template #en>

Let's start building the UI for your animal matching game. Double-click on MainWindow.xaml in the Solution Explorer to open it in the XAML designer. The designer shows you a preview of the window that you're editing. Any change you make in the designer causes the XAML to be updated, and any change you make in the XAML is immediately displayed in the window above.

</template>
<template #vi>

Hãy bắt đầu xây dựng giao diện người dùng (UI) cho game ghép hình động vật. Nhấp đúp vào MainWindow.xaml trong Solution Explorer để mở nó trong XAML designer. Designer hiển thị bản xem trước của cửa sổ bạn đang chỉnh sửa. Bất kỳ thay đổi nào bạn thực hiện trong designer đều khiến XAML cập nhật theo, và bất kỳ thay đổi nào trong XAML đều được hiển thị ngay lập tức trên cửa sổ bên trên.

</template>
</Parallel>

<Parallel>
<template #en>

Move your mouse to the XAML editor and click anywhere in the first eight lines of XAML code. Expand the Layout section in the Properties window and change the width to **400** — the window in the Design pane will immediately get narrower. Then find the line with the Title property and change it to: `Title="Find all of the matching animals"`. You'll see the change appear in the Common section in the Properties window, and the title bar of the window will show the new text.

</template>
<template #vi>

Di chuyển chuột đến XAML editor và nhấp vào bất kỳ đâu trong tám dòng đầu của code XAML. Mở rộng mục Layout trong cửa sổ Properties và đổi chiều rộng thành **400** — cửa sổ trong Design pane sẽ lập tức thu hẹp lại. Rồi tìm dòng có thuộc tính Title và đổi thành: `Title="Find all of the matching animals"`. Bạn sẽ thấy thay đổi xuất hiện trong mục Common của cửa sổ Properties, và thanh tiêu đề cửa sổ sẽ hiển thị đoạn chữ mới.

</template>
</Parallel>

<BiHeading :level="2" anchor="rows-columns" en="Add rows and columns to the XAML grid" vi="Thêm hàng và cột vào lưới XAML" />

<Parallel>
<template #en>

Your main window actually has a grid — you just don't see anything because it doesn't have any rows or columns yet. A grid is a special kind of control called a container that can contain other controls; it uses rows and columns to define a layout. Move your mouse over the left side of the window in the designer. When a plus appears over the cursor, click to add a row. Repeat four more times to add a total of five rows, then hover over the top of the window and click to add four columns.

</template>
<template #vi>

Cửa sổ chính của bạn thực ra đã có một lưới (grid) — bạn chỉ không thấy gì vì nó chưa có hàng hay cột nào. Grid là một loại điều khiển đặc biệt gọi là container — có thể chứa các điều khiển khác bên trong; nó dùng hàng và cột để định nghĩa bố cục. Di chuyển chuột đến cạnh trái của cửa sổ trong designer. Khi dấu cộng xuất hiện trên con trỏ, nhấp để thêm một hàng. Lặp lại thêm bốn lần để có tổng cộng năm hàng, sau đó di chuột lên trên cùng của cửa sổ và nhấp để thêm bốn cột.

</template>
</Parallel>

<Parallel>
<template #en>

When the game displays the animals for the player to match, we want them to be evenly spaced. Click on the first RowDefinition tag in the XAML editor, go to the Properties window, and reset the Height property for all rows. Then reset the Width property for all columns. Your grid should now have four equally sized columns and five equally sized rows.

</template>
<template #vi>

Khi game hiển thị các con vật để người chơi ghép, chúng ta muốn chúng được phân bố đều nhau. Nhấp vào thẻ RowDefinition đầu tiên trong XAML editor, vào cửa sổ Properties và reset thuộc tính Height cho tất cả các hàng. Sau đó reset thuộc tính Width cho tất cả các cột. Lưới của bạn bây giờ sẽ có bốn cột và năm hàng có kích thước bằng nhau.

</template>
</Parallel>

<BiHeading :level="2" anchor="add-textblock" en="Add a TextBlock control to your grid" vi="Thêm điều khiển TextBlock vào lưới" />

<Parallel>
<template #en>

WPF apps use TextBlock controls to display text, and we'll use them to display the animals to find and match. Expand the Common WPF Controls section in the Toolbox and drag a TextBlock into the cell in the second column and second row. The IDE will add a TextBlock tag between the Grid start and end tags with properties for Text, HorizontalAlignment, VerticalAlignment, Margin, and TextWrapping.

</template>
<template #vi>

Ứng dụng WPF dùng điều khiển TextBlock để hiển thị văn bản, và chúng ta sẽ dùng chúng để hiển thị các con vật cần tìm và ghép. Mở rộng mục Common WPF Controls trong Toolbox và kéo một TextBlock vào ô ở cột thứ hai, hàng thứ hai. IDE sẽ thêm thẻ TextBlock giữa thẻ mở và đóng của Grid với các thuộc tính Text, HorizontalAlignment, VerticalAlignment, Margin, và TextWrapping.

</template>
</Parallel>

<Parallel>
<template #en>

We want each animal to be centered. Click on the label in the designer, then go to the Properties window and click to expand the Layout section. Click Center for both horizontal and vertical alignment properties, then reset the Margin property. Expand the Text section and change the font size to **36 px**. Then go to the Common section and change the Text property to **?** to display a question mark. Also reset the TextWrapping property.

</template>
<template #vi>

Chúng ta muốn mỗi con vật được căn giữa. Nhấp vào label trong designer, rồi vào cửa sổ Properties và nhấp để mở rộng mục Layout. Chọn Center cho cả hai thuộc tính căn ngang và căn dọc, sau đó reset thuộc tính Margin. Mở rộng mục Text và đổi cỡ chữ thành **36 px**. Rồi vào mục Common và đổi thuộc tính Text thành **?** để hiển thị dấu hỏi. Cũng reset thuộc tính TextWrapping.

</template>
</Parallel>

<Parallel>
<template #en>

You have one TextBlock — that's a great start! But we need 16 TextBlocks to show all of the animals to match. Your job is to replicate that TextBlock so each of the top 16 cells in the grid contains an identical one. Remember that rows and columns are numbered starting with 0, which is also the default value. You can edit your UI in the designer, or copy and paste the XAML. Try both and see what works for you.

</template>
<template #vi>

Bạn đã có một TextBlock — đó là khởi đầu tốt! Nhưng chúng ta cần 16 TextBlock để hiển thị tất cả các con vật cần ghép. Nhiệm vụ của bạn là nhân bản TextBlock đó sao cho mỗi ô trong 16 ô đầu tiên của lưới đều chứa một TextBlock giống hệt. Nhớ rằng hàng và cột được đánh số bắt đầu từ 0, đó cũng là giá trị mặc định. Bạn có thể chỉnh sửa UI trong designer, hoặc sao chép và dán XAML. Hãy thử cả hai cách và xem cách nào phù hợp hơn với bạn.

</template>
</Parallel>
