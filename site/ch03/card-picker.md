---
title: "Building the Card Picker App"
description: "Ana's game prototypes, StackPanel, CardPicker WPF app, Grid layout, Button/ListBox, Ana's objects problem"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Phương thức và lớp</span><span class=\"nav-en\">Methods and Classes</span></span>"
  link: "/ch03/methods-classes"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạo và dùng đối tượng</span><span class=\"nav-en\">Creating and Using Objects</span></span>"
  link: "/ch03/objects-instances"
---

<BiHeading :level="2" anchor="prototypes" en="Prototypes" vi="Prototype" />

<Parallel>
<template #en>

A **prototype** is an early, playable version of a game or program that you can test, learn from, and improve. Prototypes are valuable because they let you experiment rapidly before making permanent decisions. The first prototype is often a **paper prototype**: lay out the core elements on paper — sticky notes for characters, a large sheet for the play area — and simulate the gameplay by hand. This feels a little weird at first, but it reveals a lot about how the game works before you write a single line of code.

</template>
<template #vi>

**Prototype** là phiên bản sớm, có thể chơi được của một game hoặc chương trình mà bạn có thể thử nghiệm, học hỏi và cải thiện. Prototype có giá trị vì chúng cho phép bạn thí nghiệm nhanh chóng trước khi đưa ra quyết định cố định. Prototype đầu tiên thường là **prototype giấy**: trải bày các yếu tố cốt lõi trên giấy — dùng sticky note cho nhân vật, một tờ giấy lớn cho khu vực chơi — và giả lập gameplay bằng tay. Điều này có vẻ hơi kỳ lạ lúc đầu, nhưng nó tiết lộ nhiều điều về cách game hoạt động trước khi bạn viết một dòng code nào.

</template>
</Parallel>

<Parallel>
<template #en>

Most games go through many prototypes. Getting working software into the hands of players as early as possible is how you learn the most. If something doesn't go well, treat it as an experiment, not a mistake. Prototyping applies to any kind of program, not just games — whenever you need to build something new, building a prototype first is often the best way to start.

</template>
<template #vi>

Hầu hết các game đều trải qua nhiều prototype. Đưa phần mềm đang chạy được vào tay người chơi càng sớm càng tốt là cách học hỏi nhiều nhất. Nếu có gì không ổn, hãy coi đó là một thí nghiệm, không phải lỗi lầm. Prototype áp dụng cho mọi loại chương trình, không chỉ game — bất cứ khi nào cần xây dựng thứ gì đó mới, việc làm prototype trước thường là cách tốt nhất để bắt đầu.

</template>
</Parallel>

<BiHeading :level="2" anchor="stackpanel" en="A StackPanel stacks controls vertically or horizontally" vi="StackPanel xếp chồng các điều khiển theo chiều dọc hoặc ngang" />

<Parallel>
<template #en>

The card picker WPF app uses a `Grid` for the overall layout, but places a `Label` and a `Slider` in the upper-left cell. If you put both controls directly in the same cell they overlap. A `StackPanel` solves this: it is a container control — like a `Grid` — but instead of arranging controls in rows and columns it stacks them either horizontally or vertically. Place the `Label` and `Slider` inside the `StackPanel` and set the panel's alignment and margin:

</template>
<template #vi>

Ứng dụng WPF chọn bài dùng `Grid` cho bố cục tổng thể, nhưng đặt cả `Label` và `Slider` vào ô trên cùng bên trái. Nếu bạn đặt cả hai điều khiển trực tiếp vào cùng một ô, chúng sẽ chồng lên nhau. `StackPanel` giải quyết vấn đề này: đây là một container control — giống `Grid` — nhưng thay vì sắp xếp các điều khiển theo hàng và cột, nó xếp chúng theo chiều ngang hoặc dọc. Đặt `Label` và `Slider` vào bên trong `StackPanel` rồi thiết lập căn chỉnh và margin cho panel:

</template>
</Parallel>

<CodeCaption en="StackPanel containing a Label and Slider" vi="StackPanel chứa Label và Slider" />

```xml
<StackPanel HorizontalAlignment="Center" VerticalAlignment="Center" Margin="20">
    <Label Content="How many cards should I pick?" FontSize="20"/>
    <Slider Minimum="1" Maximum="15" Foreground="Black"
            IsSnapToTickEnabled="True" TickPlacement="BottomRight"/>
</StackPanel>
```

<BiHeading :level="2" anchor="pickacard-wpf" en="Reuse CardPicker in a new WPF app" vi="Tái sử dụng CardPicker trong ứng dụng WPF mới" />

<Parallel>
<template #en>

Create a new **WPF App (.NET)** project called `PickACardUI`. One of the big advantages of classes is that they make code reusable. Right-click the project name in Solution Explorer, choose **Add >> Existing Item…**, and navigate to `CardPicker.cs` from your console app. After adding the file, open it and change the namespace to `PickACardUI` to match the new project.

</template>
<template #vi>

Tạo dự án **WPF App (.NET)** mới tên `PickACardUI`. Một trong những lợi thế lớn của class là làm cho code có thể tái sử dụng. Nhấp chuột phải vào tên dự án trong Solution Explorer, chọn **Add >> Existing Item…**, và điều hướng đến `CardPicker.cs` từ ứng dụng console của bạn. Sau khi thêm file, mở nó và đổi namespace thành `PickACardUI` để khớp với dự án mới.

</template>
</Parallel>

<BiHeading :level="2" anchor="layout" en="Lay out the main window" vi="Thiết kế bố cục cửa sổ chính" />

<Parallel>
<template #en>

Add two rows and two columns to the grid. In the upper-left cell, add a `StackPanel` (center-aligned, margin 20) containing a `Label` and a `Slider` named `numberOfCards` with minimum 1, maximum 15, `IsSnapToTickEnabled="True"`, and `TickPlacement="BottomRight"`. In the lower-left cell, add a `Button` with content `Pick some cards` at font size 20px. In the right column, add a `ListBox` named `listOfCards` at font size 20px with its `RowSpan` set to 2 so it fills both rows.

</template>
<template #vi>

Thêm hai hàng và hai cột vào lưới. Ở ô trên cùng bên trái, thêm một `StackPanel` (căn giữa, margin 20) chứa một `Label` và một `Slider` tên `numberOfCards` với giá trị tối thiểu 1, tối đa 15, `IsSnapToTickEnabled="True"`, và `TickPlacement="BottomRight"`. Ở ô dưới cùng bên trái, thêm một `Button` với nội dung `Pick some cards` ở cỡ chữ 20px. Ở cột bên phải, thêm một `ListBox` tên `listOfCards` ở cỡ chữ 20px với `RowSpan` là 2 để nó lấp đầy cả hai hàng.

</template>
</Parallel>

<CodeCaption en="Key XAML for the window layout" vi="XAML chính cho bố cục cửa sổ" />

```xml
<ListBox x:Name="listOfCards" Grid.Column="1" Grid.RowSpan="2"
         FontSize="20" Margin="20"/>
<Button Grid.Row="1" Content="Pick some cards" FontSize="20"
        HorizontalAlignment="Center" VerticalAlignment="Center"/>
```

<BiHeading :level="2" anchor="button-click" en="Add a Click event handler to the Button" vi="Thêm event handler Click cho Button" />

<Parallel>
<template #en>

Double-click the button in the designer to generate a `Button_Click` event handler. The handler casts the slider's `double` value to `int`, calls `CardPicker.PickSomeCards`, clears the list, and adds each card string to `listOfCards.Items`:

</template>
<template #vi>

Nhấp đúp vào nút trong designer để tạo event handler `Button_Click`. Handler chuyển đổi giá trị `double` của slider sang `int`, gọi `CardPicker.PickSomeCards`, xóa danh sách, và thêm từng chuỗi bài vào `listOfCards.Items`:

</template>
</Parallel>

<CodeCaption en="Button_Click event handler" vi="Trình xử lý sự kiện Button_Click" />

```csharp
private void Button_Click(object sender, RoutedEventArgs e)
{
    string[] pickedCards = CardPicker.PickSomeCards((int)numberOfCards.Value);
    listOfCards.Items.Clear();
    foreach (string card in pickedCards)
    {
        listOfCards.Items.Add(card);
    }
}
```

<BiHeading :level="2" anchor="ana-objects-problem" en="Ana needs more than one enemy" vi="Ana cần nhiều hơn một kẻ thù" />

<Parallel>
<template #en>

Ana's prototypes work great with a single enemy, but her game needs multiple enemies at once. She could copy the `Enemy` class into two more files, but that leaves duplicate code all over the project. A bug fix in one copy would have to be applied manually to every other copy. The right solution is **objects**: Ana writes the `Enemy` class once and creates as many independent instances as she needs.

</template>
<template #vi>

Các prototype của Ana hoạt động tốt với một kẻ thù duy nhất, nhưng game của cô cần nhiều kẻ thù cùng lúc. Cô có thể sao chép class `Enemy` vào thêm hai file nữa, nhưng điều đó để lại code trùng lặp khắp dự án. Một bản sửa lỗi ở một bản sao sẽ phải áp dụng thủ công cho mọi bản sao khác. Giải pháp đúng đắn là **đối tượng**: Ana viết class `Enemy` một lần và tạo ra bao nhiêu thực thể độc lập tùy ý.

</template>
</Parallel>

<Parallel>
<template #en>

A **class** is like a blueprint. Just as one architectural blueprint can be used to build five identical houses, one class can be used to create any number of objects. Each object created from the class is called an **instance**. You create an instance with the `new` keyword:

</template>
<template #vi>

Một **class** giống như một bản thiết kế. Cũng như một bản vẽ kiến trúc có thể dùng để xây năm ngôi nhà giống hệt nhau, một class có thể dùng để tạo ra bất kỳ số lượng đối tượng nào. Mỗi đối tượng được tạo từ class gọi là một **thực thể** (instance). Bạn tạo thực thể bằng từ khóa `new`:

</template>
</Parallel>

<CodeCaption en="Creating instances of a class" vi="Tạo các đối tượng từ một lớp" />

```csharp
Enemy enemy1 = new Enemy();
Enemy enemy2 = new Enemy();
Enemy enemy3 = new Enemy();
```

<Parallel>
<template #en>

Each instance gets its own copies of the class's fields and can call any of the class's methods independently. When Ana's game calls `enemy2.StopSearching()`, only that one enemy stops — `enemy1` and `enemy3` keep searching. You have already been using this pattern: `new Random()` creates an instance of the `Random` class.

</template>
<template #vi>

Mỗi thực thể có bản sao riêng của các field trong class và có thể gọi bất kỳ method nào của class một cách độc lập. Khi game của Ana gọi `enemy2.StopSearching()`, chỉ một kẻ thù đó dừng lại — `enemy1` và `enemy3` vẫn tiếp tục tìm kiếm. Bạn đã dùng mẫu này rồi: `new Random()` tạo một thực thể của class `Random`.

</template>
</Parallel>
