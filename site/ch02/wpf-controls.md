---
title: "WPF Controls"
description: "Controls and mechanics, creating a WPF app, TextBox, Label, Sliders, RadioButton, ComboBox"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Vòng lặp và điều kiện</span><span class=\"nav-en\">Loops and Conditionals</span></span>"
  link: "/ch02/loops-conditionals"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phương thức và lớp</span><span class=\"nav-en\">Methods and Classes</span></span>"
  link: "/ch03/methods-classes"
---

<BiHeading :level="2" anchor="controls-mechanics" en="Controls drive the mechanics of your user interfaces" vi="Điều khiển quyết định cơ chế giao diện người dùng" />

<Parallel>
<template #en>

Controls are common user interface (UI) components — the building blocks of your app's UI. The choices you make about which controls to use change the mechanics of your app. If you are designing an app where the user must enter a number, several different controls let them do that, and the choice affects how the user experiences the app.

</template>
<template #vi>

Điều khiển (control) là các thành phần giao diện người dùng phổ biến — những khối xây dựng của UI ứng dụng. Lựa chọn của bạn về việc dùng control nào thay đổi cơ chế vận hành của ứng dụng. Nếu bạn đang thiết kế một ứng dụng mà người dùng phải nhập một con số, có nhiều control khác nhau cho phép họ làm điều đó, và sự lựa chọn đó ảnh hưởng đến trải nghiệm của người dùng với ứng dụng.

</template>
</Parallel>

<Parallel>
<template #en>

- A **text box** lets a user enter any text they want — but you need a way to make sure they only enter numbers.
- A **list box** gives users a way to choose from a list of items. If the list is long it shows a scroll bar.
- **Radio buttons** restrict the user's choice; you can lay them out however you like.
- A **slider** is used exclusively to choose a number within a range.
- A **combo box** combines the behavior of a list box and a text box; when the user clicks it, a drop-down list appears beneath it.

</template>
<template #vi>

- **Text box** (hộp văn bản) cho phép người dùng nhập bất kỳ văn bản nào họ muốn — nhưng bạn cần một cách để đảm bảo họ chỉ nhập số.
- **List box** (hộp danh sách) cho phép người dùng chọn từ một danh sách các mục. Nếu danh sách dài, nó hiển thị thanh cuộn.
- **Radio button** (nút chọn một) giới hạn lựa chọn của người dùng; bạn có thể sắp xếp chúng theo bất kỳ cách nào bạn muốn.
- **Slider** (thanh trượt) được dùng riêng để chọn một số trong một khoảng giá trị.
- **Combo box** kết hợp hành vi của list box và text box; khi người dùng nhấp vào nó, một danh sách thả xuống xuất hiện bên dưới.

</template>
</Parallel>

<BiHeading :level="2" anchor="create-wpf-app" en="Create a WPF app to experiment with controls" vi="Tạo ứng dụng WPF để thực nghiệm với các control" />

<Parallel>
<template #en>

Open Visual Studio 2019 and create a new **WPF App (.NET)** project named `ExperimentWithControls`. Modify the `Title` property of the `<Window>` tag to `Experiment With Controls`. Then add three rows and two columns to the grid: the first two rows should each be twice the height of the third row, and the two columns should be equal width.

</template>
<template #vi>

Mở Visual Studio 2019 và tạo dự án **WPF App (.NET)** mới tên `ExperimentWithControls`. Sửa thuộc tính `Title` của thẻ `<Window>` thành `Experiment With Controls`. Sau đó thêm ba hàng và hai cột vào lưới: hai hàng đầu mỗi hàng phải cao gấp đôi hàng thứ ba, và hai cột phải có chiều rộng bằng nhau.

</template>
</Parallel>

<BiHeading :level="2" anchor="textbox-label" en="Add a TextBox and Label control" vi="Thêm điều khiển TextBox và Label" />

<Parallel>
<template #en>

A `Label` control is like a `TextBlock` but is specifically used to label other controls. Drag a `Label` into the upper-left cell, set its font size to 18px and its content to `Enter a number`. Then add a `TextBlock` named `number` in the upper-right cell, set its text to `#` and font size to 24px, and center it.

</template>
<template #vi>

Điều khiển `Label` giống `TextBlock` nhưng được dùng riêng để gán nhãn cho các control khác. Kéo một `Label` vào ô trên cùng bên trái, đặt cỡ chữ là 18px và nội dung là `Enter a number`. Sau đó thêm một `TextBlock` tên `number` vào ô trên cùng bên phải, đặt text là `#` và cỡ chữ là 24px, và căn giữa nó.

</template>
</Parallel>

<Parallel>
<template #en>

Double-click the `TextBox` control in the designer to add a `TextChanged` event handler. Any time the user types in the box, this handler copies the text to the `TextBlock`:

</template>
<template #vi>

Nhấp đúp vào điều khiển `TextBox` trong designer để thêm event handler `TextChanged`. Bất cứ khi nào người dùng gõ vào hộp, handler này sao chép văn bản sang `TextBlock`:

</template>
</Parallel>

<CodeCaption en="TextChanged event handler" vi="Trình xử lý sự kiện TextChanged" />

```csharp
private void numberTextBox_TextChanged(object sender, TextChangedEventArgs e)
{
    number.Text = numberTextBox.Text;
}
```

<Parallel>
<template #en>

To make the `TextBox` accept only numeric input, switch the Properties window to the Events view, scroll to `PreviewTextInput`, and double-click to generate that handler. Add this code to reject non-numeric input:

</template>
<template #vi>

Để `TextBox` chỉ chấp nhận đầu vào là số, chuyển cửa sổ Properties sang chế độ Events, cuộn đến `PreviewTextInput`, và nhấp đúp để tạo handler đó. Thêm code này để từ chối đầu vào không phải số:

</template>
</Parallel>

<CodeCaption en="PreviewTextInput handler — numbers only" vi="Chỉ cho phép nhập số" />

```csharp
private void numberTextBox_PreviewTextInput(object sender, TextCompositionEventArgs e)
{
    e.Handled = !int.TryParse(e.Text, out int result);
}
```

<BiHeading :level="2" anchor="sliders" en="Add sliders to the bottom row" vi="Thêm thanh trượt vào hàng dưới cùng" />

<Parallel>
<template #en>

Drag a `Slider` from the Toolbox into the lower-right cell. In the Properties window set `AutoToolTipPlacement` to `TopLeft`, `Maximum` to `5`, `Minimum` to `1`, and name it `smallSlider`. Double-click the slider to add a `ValueChanged` event handler that updates the `TextBlock`:

</template>
<template #vi>

Kéo một `Slider` từ Toolbox vào ô dưới cùng bên phải. Trong cửa sổ Properties đặt `AutoToolTipPlacement` là `TopLeft`, `Maximum` là `5`, `Minimum` là `1`, và đặt tên là `smallSlider`. Nhấp đúp vào slider để thêm event handler `ValueChanged` cập nhật `TextBlock`:

</template>
</Parallel>

<CodeCaption en="Slider ValueChanged handler" vi="Trình xử lý sự kiện ValueChanged của Slider" />

```csharp
private void smallSlider_ValueChanged(
    object sender, RoutedPropertyChangedEventArgs<double> e)
{
    number.Text = smallSlider.Value.ToString("0");
}
```

<Parallel>
<template #en>

You can also add a second slider that spans both columns and covers the full range of US phone numbers (1,111,111,111 to 9,999,999,999). This is a deliberately silly example — it demonstrates that while a slider is technically capable of choosing any number, it is a terrible choice for phone numbers. The control you choose should match the kind of data the user is selecting.

</template>
<template #vi>

Bạn cũng có thể thêm một thanh trượt thứ hai trải dài qua cả hai cột và bao phủ toàn bộ dải số điện thoại của Mỹ (từ 1.111.111.111 đến 9.999.999.999). Đây là ví dụ cố tình ngớ ngẩn — nó chứng minh rằng dù thanh trượt về mặt kỹ thuật có thể chọn bất kỳ con số nào, nhưng đó là lựa chọn tệ hại cho số điện thoại. Control bạn chọn phải phù hợp với loại dữ liệu người dùng đang chọn.

</template>
</Parallel>

<BiHeading :level="2" anchor="radiobuttons-listbox-combobox" en="RadioButtons, ListBox, and ComboBox" vi="RadioButton, ListBox và ComboBox" />

<Parallel>
<template #en>

Double-click the first `RadioButton` to generate a `Checked` event handler, then copy the `Checked="RadioButton_Checked"` property to every other `RadioButton` tag so they all share the same handler:

</template>
<template #vi>

Nhấp đúp vào `RadioButton` đầu tiên để tạo event handler `Checked`, rồi sao chép thuộc tính `Checked="RadioButton_Checked"` vào mọi thẻ `RadioButton` khác để chúng đều dùng chung cùng một handler:

</template>
</Parallel>

<CodeCaption en="Shared RadioButton Checked handler" vi="Trình xử lý Checked dùng chung cho RadioButton" />

```csharp
private void RadioButton_Checked(object sender, RoutedEventArgs e)
{
    if (sender is RadioButton radioButton)
    {
        number.Text = radioButton.Content.ToString();
    }
}
```

<Parallel>
<template #en>

For the `ListBox` (named `myListBox`), double-click the empty space below the items to generate a `SelectionChanged` handler. For the read-only `ComboBox`, double-click it to get the same event. For an editable `ComboBox`, reuse the existing `PreviewTextInput` event handler to restrict input to numbers — type `PreviewTextInput` in its XAML tag and the IDE will offer to connect it to your existing handler.

</template>
<template #vi>

Với `ListBox` (tên `myListBox`), nhấp đúp vào vùng trống bên dưới các mục để tạo handler `SelectionChanged`. Với `ComboBox` chỉ đọc, nhấp đúp vào nó để có cùng sự kiện đó. Với `ComboBox` có thể chỉnh sửa, tái sử dụng event handler `PreviewTextInput` hiện có để giới hạn đầu vào chỉ là số — gõ `PreviewTextInput` vào thẻ XAML của nó và IDE sẽ đề nghị kết nối với handler hiện có của bạn.

</template>
</Parallel>

<CodeCaption en="ListBox SelectionChanged handler" vi="Trình xử lý SelectionChanged của ListBox" />

```csharp
private void myListBox_SelectionChanged(object sender, SelectionChangedEventArgs e)
{
    if (myListBox.SelectedItem is ListBoxItem listBoxItem)
    {
        number.Text = listBoxItem.Content.ToString();
    }
}
```

<Parallel>
<template #en>

Each control in the app does the same thing: it updates the `TextBlock` in the upper-right cell with a number. By building this app you've experienced firsthand how different controls can represent the same data in completely different ways — and how that choice shapes the user's experience.

</template>
<template #vi>

Mỗi control trong ứng dụng làm cùng một việc: cập nhật `TextBlock` ở ô trên cùng bên phải bằng một con số. Bằng cách xây dựng ứng dụng này, bạn đã trực tiếp trải nghiệm cách các control khác nhau có thể đại diện cho cùng một dữ liệu theo những cách hoàn toàn khác nhau — và cách lựa chọn đó định hình trải nghiệm của người dùng.

</template>
</Parallel>
