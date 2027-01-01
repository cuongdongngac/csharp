---
title: "Kế thừa và lớp cơ sở"
description: "Beehive management system, MDA framework, feedback loops và DispatcherTimer"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Constructor và kiểm soát truy cập</span><span class=\"nav-en\">Constructors and Access Control</span></span>"
  link: "/ch05/constructors"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Override, abstract và interface</span><span class=\"nav-en\">Override, Abstract, and Interfaces</span></span>"
  link: "/ch05/override-abstract"
---

<BiHeading :level="1" anchor="inheritance" en="Inheritance and Base Classes" vi="Kế thừa và lớp cơ sở" />

<Parallel>
<template #en>

The Beehive Management System is a WPF app that puts inheritance to work in a realistic setting. The queen manages a hive of worker bees, each assigned to one of three jobs: collecting nectar, manufacturing honey, or caring for eggs. A static `HoneyVault` class tracks the honey and nectar that keep the hive running, and a `Bee` base class captures the behavior all bees share.

</template>
<template #vi>

Beehive Management System (Hệ thống quản lý tổ ong) là một ứng dụng WPF đưa kế thừa vào hoạt động trong một bối cảnh thực tế. Ong chúa quản lý một tổ ong thợ, mỗi con được giao một trong ba công việc: thu thập mật hoa, sản xuất mật ong, hoặc chăm sóc trứng. Một class tĩnh `HoneyVault` theo dõi lượng mật ong và mật hoa duy trì hoạt động của tổ, và một class cơ sở `Bee` gói gọn hành vi chung của mọi con ong.

</template>
</Parallel>

<BiHeading :level="2" anchor="honey-vault" en="The static HoneyVault class" vi="Class tĩnh HoneyVault" />

<Parallel>
<template #en>

`HoneyVault` has no dependencies on other classes — it only manages two resource values. Its `ConvertNectarToHoney` method subtracts nectar and adds honey using a `NECTAR_CONVERSION_RATIO` constant (0.19f). `ConsumeHoney` returns `true` only if enough honey is available. `CollectNectar` adds nectar. The `StatusReport` property returns a formatted string with current levels, plus a warning line if either resource falls below `LOW_LEVEL_WARNING` (10f).

```csharp
static class HoneyVault {
    public const float NECTAR_CONVERSION_RATIO = .19f;
    public const float LOW_LEVEL_WARNING = 10f;
    private static float honey = 25f;
    private static float nectar = 100f;
    // ...methods: CollectNectar, ConvertNectarToHoney, ConsumeHoney, StatusReport
}
```

</template>
<template #vi>

`HoneyVault` không phụ thuộc vào class nào khác — nó chỉ quản lý hai giá trị tài nguyên. Method `ConvertNectarToHoney` trừ mật hoa và cộng mật ong dùng hằng số `NECTAR_CONVERSION_RATIO` (0.19f). `ConsumeHoney` trả về `true` chỉ khi có đủ mật ong. `CollectNectar` cộng thêm mật hoa. Thuộc tính `StatusReport` trả về chuỗi định dạng với mức hiện tại, thêm dòng cảnh báo nếu tài nguyên nào đó giảm xuống dưới `LOW_LEVEL_WARNING` (10f).

```csharp
static class HoneyVault {
    public const float NECTAR_CONVERSION_RATIO = .19f;
    public const float LOW_LEVEL_WARNING = 10f;
    private static float honey = 25f;
    private static float nectar = 100f;
    // ...methods: CollectNectar, ConvertNectarToHoney, ConsumeHoney, StatusReport
}
```

</template>
</Parallel>

<BiHeading :level="2" anchor="bee-hierarchy" en="The Bee class hierarchy" vi="Phân cấp class Bee" />

<Parallel>
<template #en>

The `Bee` base class defines `WorkTheNextShift`: it tries to consume honey using the `CostPerShift` property (which each subclass overrides), and if there's enough honey, calls `DoJob` (which each subclass also overrides). The four subclasses each pass a job-name string to `base(job)` in their constructors:

- `NectarCollector` — calls `HoneyVault.CollectNectar(33.25f)` each shift, costs 1.95f honey
- `HoneyManufacturer` — calls `HoneyVault.ConvertNectarToHoney(33.15f)`, costs 1.7f honey
- `EggCare` — calls `queen.CareForEggs(0.15f)`, costs 1.35f honey
- `Queen` — adds 0.45 eggs per shift, calls every worker's `WorkTheNextShift`, costs 2.15f honey

</template>
<template #vi>

Class cơ sở `Bee` định nghĩa `WorkTheNextShift`: nó cố tiêu thụ mật ong bằng thuộc tính `CostPerShift` (mỗi lớp con ghi đè), và nếu có đủ mật ong, gọi `DoJob` (mỗi lớp con cũng ghi đè). Bốn lớp con mỗi cái đều truyền chuỗi tên công việc vào `base(job)` trong constructor:

- `NectarCollector` — gọi `HoneyVault.CollectNectar(33.25f)` mỗi ca, tốn 1.95f mật ong
- `HoneyManufacturer` — gọi `HoneyVault.ConvertNectarToHoney(33.15f)`, tốn 1.7f mật ong
- `EggCare` — gọi `queen.CareForEggs(0.15f)`, tốn 1.35f mật ong
- `Queen` — thêm 0.45 trứng mỗi ca, gọi `WorkTheNextShift` trên mỗi ong thợ, tốn 2.15f mật ong

</template>
</Parallel>

<BiHeading :level="2" anchor="queen-class" en="The Queen class" vi="Class Queen" />

<Parallel>
<template #en>

The `Queen` class maintains a `Bee[]` workers array, a private `eggs` float, and a private `unassignedWorkers` float. Her `AssignBee` method takes a job name and uses a `switch` statement to call `AddWorker(new NectarCollector())`, `AddWorker(new HoneyManufacturer())`, or `AddWorker(new EggCare(this))`. Her `DoJob` override adds `EGGS_PER_SHIFT` (0.45f) to eggs, calls `WorkTheNextShift` on each worker, then calls `HoneyVault.ConsumeHoney` for unassigned workers. After each operation she calls `UpdateStatusReport` to refresh the display. The `CareForEggs` method (called by `EggCare` bees) converts eggs to unassigned workers.

</template>
<template #vi>

Class `Queen` duy trì một mảng `Bee[]` workers, một float `eggs` riêng tư, và một float `unassignedWorkers` riêng tư. Method `AssignBee` nhận tên công việc và dùng câu lệnh `switch` để gọi `AddWorker(new NectarCollector())`, `AddWorker(new HoneyManufacturer())`, hoặc `AddWorker(new EggCare(this))`. Phiên bản ghi đè `DoJob` của cô ấy cộng `EGGS_PER_SHIFT` (0.45f) vào trứng, gọi `WorkTheNextShift` trên mỗi ong thợ, rồi gọi `HoneyVault.ConsumeHoney` cho các ong thợ chưa được phân công. Sau mỗi thao tác cô gọi `UpdateStatusReport` để cập nhật màn hình. Method `CareForEggs` (được các ong `EggCare` gọi) chuyển đổi trứng thành ong thợ chưa được phân công.

</template>
</Parallel>

<BiHeading :level="2" anchor="mda-framework" en="The MDA framework: Mechanics, Dynamics, and Aesthetics" vi="Framework MDA: Cơ chế, Động lực và Thẩm mỹ" />

<Parallel>
<template #en>

The Mechanics-Dynamics-Aesthetics (MDA) framework is a formal tool used by researchers to analyze games. It defines the relationship between three layers. **Mechanics** are the rules: bees collect nectar, convert it to honey, and turn eggs into workers. **Dynamics** emerge from how those mechanics interact: if you add too many honey manufacturers and not enough nectar collectors, nectar runs out and the whole hive stops. **Aesthetics** are what the player feels: stress as resources drop, satisfaction when a good assignment keeps the hive growing.

The MDA framework makes the point that players experience a game from aesthetics inward (they feel stress, then figure out why), while designers work from mechanics outward (they set constants, then observe what dynamics and aesthetics emerge). This perspective applies well beyond games: any system where objects interact in feedback loops — resource management tools, simulations, even dashboards — has mechanics, dynamics, and aesthetics.

</template>
<template #vi>

Framework Mechanics-Dynamics-Aesthetics (MDA) là công cụ chính thức được các nhà nghiên cứu dùng để phân tích game. Nó định nghĩa mối quan hệ giữa ba tầng. **Cơ chế** (Mechanics) là các quy tắc: ong thu thập mật hoa, chuyển đổi thành mật ong, và biến trứng thành ong thợ. **Động lực** (Dynamics) xuất hiện từ cách các cơ chế đó tương tác: nếu bạn thêm quá nhiều ong sản xuất mật ong mà không đủ ong thu thập mật hoa, mật hoa cạn kiệt và toàn bộ tổ dừng lại. **Thẩm mỹ** (Aesthetics) là những gì người chơi cảm nhận: căng thẳng khi tài nguyên giảm, thỏa mãn khi phân công tốt giúp tổ ong phát triển.

Framework MDA chỉ ra rằng người chơi trải nghiệm game từ thẩm mỹ vào trong (họ cảm thấy căng thẳng, rồi mới tìm hiểu tại sao), trong khi nhà thiết kế làm việc từ cơ chế ra ngoài (họ đặt các hằng số, rồi quan sát xem động lực và thẩm mỹ nào xuất hiện). Góc nhìn này áp dụng rộng rãi hơn game: bất kỳ hệ thống nào có các đối tượng tương tác theo vòng phản hồi — công cụ quản lý tài nguyên, mô phỏng, thậm chí dashboard — đều có cơ chế, động lực và thẩm mỹ.

</template>
</Parallel>

<BiHeading :level="2" anchor="feedback-loops" en="Feedback loops and emergent behavior" vi="Vòng phản hồi và hành vi nổi lên" />

<Parallel>
<template #en>

The Beehive Management System is driven by **feedback loops**: small cycles where parts of the game interact. Honey manufacturers add honey to the vault — which is then consumed by honey manufacturers doing their jobs. Egg care bees convert eggs to workers — who consume more honey each shift. Nothing in the code explicitly creates a "difficulty setting." The challenge emerges from how the constants and interactions balance (or fail to balance).

**Emergent behavior** occurs when objects interact with each other beyond the logic directly coded into them. When you designed this project, you set constants to initial values and adjusted them until the system was just slightly out of equilibrium — requiring the player to keep making decisions. That's all driven by the feedback loops between eggs, workers, nectar, honey, and queen.

</template>
<template #vi>

Beehive Management System được thúc đẩy bởi **vòng phản hồi** (feedback loop): các chu kỳ nhỏ trong đó các phần của game tương tác với nhau. Ong sản xuất mật ong thêm mật vào kho — và chính mật ong đó bị tiêu thụ bởi ong sản xuất mật ong khi làm việc. Ong chăm sóc trứng biến trứng thành ong thợ — những ong thợ này tiêu thụ thêm mật ong mỗi ca. Không có gì trong code tường minh tạo ra "mức độ khó". Thách thức xuất hiện từ cách các hằng số và tương tác cân bằng (hoặc mất cân bằng).

**Hành vi nổi lên** (emergent behavior) xảy ra khi các đối tượng tương tác với nhau vượt ra ngoài logic được code trực tiếp vào chúng. Khi bạn thiết kế dự án này, bạn đặt các hằng số về giá trị ban đầu và điều chỉnh chúng cho đến khi hệ thống hơi mất cân bằng — buộc người chơi phải liên tục đưa ra quyết định. Tất cả điều đó được thúc đẩy bởi các vòng phản hồi giữa trứng, ong thợ, mật hoa, mật ong và ong chúa.

</template>
</Parallel>

<BiHeading :level="2" anchor="dispatcher-timer" en="Converting to real-time with a DispatcherTimer" vi="Chuyển sang thời gian thực bằng DispatcherTimer" />

<Parallel>
<template #en>

The Beehive game starts as a turn-based simulation: the next shift only starts when the user clicks a button. You can convert it to a real-time game with just a few lines of code by adding a `DispatcherTimer` that fires every 1.5 seconds and automatically triggers the next shift. Add a `using System.Windows.Threading;` line, then in the constructor:

```csharp
private DispatcherTimer timer = new DispatcherTimer();

public MainWindow() {
    InitializeComponent();
    statusReport.Text = queen.StatusReport;
    timer.Tick += Timer_Tick;
    timer.Interval = TimeSpan.FromSeconds(1.5);
    timer.Start();
}

private void Timer_Tick(object sender, EventArgs e) {
    WorkShift_Click(this, new RoutedEventArgs());
}
```

This is a small change in mechanics, but it dramatically changes the dynamics: players now face time pressure and must make decisions before the timer forces the next shift. The aesthetics shift too — some players find it more exciting, others find it stressful. That difference in player experience emerged entirely from half a dozen lines of code.

</template>
<template #vi>

Game Beehive ban đầu là mô phỏng theo lượt: ca tiếp theo chỉ bắt đầu khi người dùng nhấn nút. Bạn có thể chuyển nó sang game thời gian thực chỉ với vài dòng code bằng cách thêm `DispatcherTimer` kích hoạt mỗi 1.5 giây và tự động bắt đầu ca tiếp theo. Thêm dòng `using System.Windows.Threading;`, rồi trong constructor:

```csharp
private DispatcherTimer timer = new DispatcherTimer();

public MainWindow() {
    InitializeComponent();
    statusReport.Text = queen.StatusReport;
    timer.Tick += Timer_Tick;
    timer.Interval = TimeSpan.FromSeconds(1.5);
    timer.Start();
}

private void Timer_Tick(object sender, EventArgs e) {
    WorkShift_Click(this, new RoutedEventArgs());
}
```

Đây là thay đổi nhỏ về cơ chế, nhưng nó làm thay đổi đáng kể động lực: người chơi giờ đây phải đối mặt với áp lực thời gian và phải đưa ra quyết định trước khi timer ép sang ca tiếp theo. Thẩm mỹ cũng thay đổi — một số người chơi thấy nó hứng khởi hơn, số khác thấy căng thẳng hơn. Sự khác biệt trong trải nghiệm người chơi đó xuất hiện hoàn toàn từ chưa đến chục dòng code.

</template>
</Parallel>
