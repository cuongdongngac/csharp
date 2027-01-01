---
title: "Chuyển đổi kiểu và ép kiểu"
description: "Convert class, bits/bytes, casting, overflow và chuyển đổi tự động trong C#"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Kiểu dữ liệu và chuỗi</span><span class=\"nav-en\">Types and Strings</span></span>"
  link: "/ch04/types-strings"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Biến tham chiếu và đối tượng</span><span class=\"nav-en\">Reference Variables and Objects</span></span>"
  link: "/ch04/references"
---

<BiHeading :level="1" anchor="casting" en="Conversion and Casting" vi="Chuyển đổi kiểu và ép kiểu" />

<Parallel>
<template #en>

All of your data takes up space in memory. That's one of the reasons you use variables — they let you set aside enough space in memory to store your data. Think of a variable like a cup that you keep your data in. C# uses a bunch of different kinds of cups to hold different kinds of data. Just like the different sizes of cups at a coffee shop, there are different sizes of variables too.

</template>
<template #vi>

Tất cả dữ liệu của bạn đều chiếm không gian trong bộ nhớ. Đó là một trong những lý do bạn dùng biến — chúng cho phép bạn đặt chỗ đủ chỗ trong bộ nhớ để lưu dữ liệu. Hãy nghĩ biến như một chiếc cốc để bạn đựng dữ liệu. C# dùng nhiều loại cốc khác nhau để chứa các loại dữ liệu khác nhau. Giống như các cỡ cốc khác nhau ở quán cà phê, các biến cũng có kích thước khác nhau.

</template>
</Parallel>

<BiHeading :level="2" anchor="convert-class" en="Use the Convert class to explore bits and bytes" vi="Dùng lớp Convert để khám phá bit và byte" />

<Parallel>
<template #en>

You've always heard that programming is about 1s and 0s. .NET has a static `Convert` class that converts between different numeric data types. A **bit** is a single 1 or 0. A **byte** is 8 bits, so a byte variable holds an 8-bit number. Bytes can hold numbers between 0 and 255 because they use 8 bits of memory — an 8-bit number is a binary number between 0 and 11111111 binary (or 0 and 255 decimal).

```csharp
Convert.ToByte("10111", 2)   // returns 23
Convert.ToByte("11111111", 2) // returns 255
```

A `short` is a 16-bit value; an `int` is a 32-bit value. The different floating-point types also take up different amounts of memory: `float` is smallest, `double` is in the middle, and `decimal` is largest.

</template>
<template #vi>

Bạn luôn nghe nói rằng lập trình là về 1 và 0. .NET có một class tĩnh `Convert` chuyển đổi giữa các kiểu dữ liệu số khác nhau. Một **bit** là một số 1 hoặc 0 đơn lẻ. Một **byte** là 8 bit, nên một biến byte chứa số 8-bit. Byte có thể chứa số từ 0 đến 255 vì chúng dùng 8 bit bộ nhớ — số 8-bit là số nhị phân từ 0 đến 11111111 nhị phân (hay 0 đến 255 thập phân).

```csharp
Convert.ToByte("10111", 2)   // trả về 23
Convert.ToByte("11111111", 2) // trả về 255
```

`short` là giá trị 16-bit; `int` là giá trị 32-bit. Các kiểu dấu phẩy động khác nhau cũng chiếm lượng bộ nhớ khác nhau: `float` nhỏ nhất, `double` ở giữa, và `decimal` lớn nhất.

</template>
</Parallel>

<BiHeading :level="2" anchor="ten-pounds" en="10 pounds of data in a 5-pound bag" vi="10 kg dữ liệu nhét vào túi 5 kg" />

<Parallel>
<template #en>

When you declare your variable as one type, the C# compiler allocates all of the memory it would need to store the maximum value of that type. The compiler sees the cup it's in, not the number inside. So this won't work:

```csharp
int leaguesUnderTheSea = 20000;
short smallerLeagues = leaguesUnderTheSea; // compiler error!
```

20,000 would fit into a `short`, no problem. But because `leaguesUnderTheSea` is declared as an `int`, C# considers it too big to put in a `short` container. You need to make sure you're using the right type for the data you're working with.

</template>
<template #vi>

Khi bạn khai báo biến với một kiểu nào đó, trình biên dịch C# cấp phát toàn bộ bộ nhớ cần thiết để lưu giá trị tối đa của kiểu đó. Trình biên dịch nhìn vào cái cốc chứa nó, không phải con số bên trong. Vì vậy, điều này sẽ không hoạt động:

```csharp
int leaguesUnderTheSea = 20000;
short smallerLeagues = leaguesUnderTheSea; // lỗi biên dịch!
```

20.000 hoàn toàn vừa với kiểu `short`. Nhưng vì `leaguesUnderTheSea` được khai báo là `int`, C# coi nó quá lớn để đặt vào container `short`. Bạn cần đảm bảo đang dùng đúng kiểu cho dữ liệu mình đang làm việc.

</template>
</Parallel>

<BiHeading :level="2" anchor="casting-explained" en="Casting lets you copy values that C# can't automatically convert" vi="Ép kiểu cho phép bạn sao chép giá trị mà C# không tự chuyển đổi được" />

<Parallel>
<template #en>

The C# compiler won't let you assign a value to a variable if it's the wrong type — even if that variable can hold the value just fine. When you use **casting**, you're essentially telling the compiler that you know the types are different, and promising that in this particular instance it's OK. You cast by adding the target type in parentheses in front of the value:

```csharp
float myFloatValue = 10;
int myIntValue = (int)myFloatValue;
```

When you cast a floating-point value to an `int`, C# rounds the value **down** to the nearest integer. So `(int)19.7431D` gives you `19`.

</template>
<template #vi>

Trình biên dịch C# sẽ không cho phép bạn gán giá trị vào biến nếu nó là kiểu sai — ngay cả khi biến đó hoàn toàn có thể chứa giá trị đó. Khi bạn dùng **ép kiểu** (casting), về cơ bản bạn đang nói với trình biên dịch rằng bạn biết các kiểu khác nhau, và hứa rằng trong trường hợp cụ thể này điều đó ổn. Bạn ép kiểu bằng cách thêm kiểu đích trong dấu ngoặc tròn trước giá trị:

```csharp
float myFloatValue = 10;
int myIntValue = (int)myFloatValue;
```

Khi bạn ép kiểu một giá trị dấu phẩy động sang `int`, C# làm tròn giá trị **xuống** số nguyên gần nhất. Vì vậy `(int)19.7431D` cho bạn `19`.

</template>
</Parallel>

<BiHeading :level="2" anchor="overflow" en="When you cast a value that's too big, C# adjusts it" vi="Khi ép kiểu giá trị quá lớn, C# tự điều chỉnh" />

<Parallel>
<template #en>

If you cast a value that's too large for its target type, C# doesn't throw an exception — it wraps around (overflows). For example, casting the value 365 to a `byte` gives you 109, because 365 − 256 = 109. This is a common source of bugs: the compiler won't warn you, but you get unexpected results. Always make sure the value you're casting actually fits in the target type.

</template>
<template #vi>

Nếu bạn ép kiểu một giá trị quá lớn cho kiểu đích, C# không ném exception — nó quay vòng (tràn số). Ví dụ, ép kiểu giá trị 365 sang `byte` cho bạn 109, vì 365 − 256 = 109. Đây là nguồn gốc phổ biến của bug: trình biên dịch sẽ không cảnh báo bạn, nhưng bạn nhận được kết quả không như mong đợi. Luôn đảm bảo giá trị bạn đang ép kiểu thực sự vừa với kiểu đích.

</template>
</Parallel>

<BiHeading :level="2" anchor="automatic-conversion" en="C# can sometimes convert types automatically" vi="C# đôi khi có thể tự động chuyển đổi kiểu" />

<Parallel>
<template #en>

Sometimes C# can do the conversion automatically — this is called an **implicit conversion**. It knows how to convert an integer to a floating-point type, and it knows how to convert a smaller type to a larger type. So it can convert an `int` to a `long` or a `float` to a `double`, but it can't convert a `long` to an `int` or a `double` to a `float` without a cast.

All methods will give you compiler errors if you try to pass a variable whose type doesn't match the parameter — not just `Random.Next`. A **parameter** is what you define in your method; an **argument** is what you pass to it. You can pass a `byte` argument to a method with an `int` parameter because `byte` is smaller.

</template>
<template #vi>

Đôi khi C# có thể tự động thực hiện chuyển đổi — đây được gọi là **chuyển đổi ngầm định** (implicit conversion). Nó biết cách chuyển đổi số nguyên sang kiểu dấu phẩy động, và biết cách chuyển đổi kiểu nhỏ hơn sang kiểu lớn hơn. Vì vậy nó có thể chuyển đổi `int` sang `long` hoặc `float` sang `double`, nhưng không thể chuyển đổi `long` sang `int` hoặc `double` sang `float` mà không cần ép kiểu.

Tất cả các method sẽ báo lỗi biên dịch nếu bạn cố truyền biến có kiểu không khớp với tham số — không chỉ `Random.Next`. **Tham số** (parameter) là thứ bạn định nghĩa trong method; **đối số** (argument) là thứ bạn truyền vào. Bạn có thể truyền đối số kiểu `byte` vào method có tham số kiểu `int` vì `byte` nhỏ hơn.

</template>
</Parallel>

<BiHeading :level="2" anchor="owen-ability-scores" en="Owen's ability score calculator" vi="Máy tính chỉ số năng lực của Owen" />

<Parallel>
<template #en>

Owen has been experimenting with ways to tweak the ability score calculation for his RPG campaign. He wants to test different values for the formula: a starting 4d6 roll, a divide-by value, an add amount, and a minimum. The app reads each of these four inputs, calculates the score, and loops back to ask for new values — using the previous inputs as defaults. The key method `CalculateAbilityScore` divides the roll result by `DivideBy`, adds `AddAmount`, rounds down by casting to `int`, and uses `Minimum` if the result is too small.

```csharp
class AbilityScoreCalculator {
    public int RollResult = 14;
    public double DivideBy = 1.75;
    public int AddAmount = 2;
    public int Minimum = 3;
    public int Score;

    public void CalculateAbilityScore() {
        double divided = RollResult / DivideBy;
        int added = AddAmount + (int)divided;
        Score = (added < Minimum) ? Minimum : added;
    }
}
```

</template>
<template #vi>

Owen đã thử nghiệm các cách điều chỉnh công thức tính chỉ số năng lực cho chiến dịch RPG của mình. Anh muốn kiểm tra các giá trị khác nhau cho công thức: lượt tung xúc xắc 4d6 ban đầu, một giá trị chia, một lượng cộng thêm, và một giá trị tối thiểu. Ứng dụng đọc từng đầu vào trong bốn đầu vào này, tính điểm, và lặp lại để hỏi giá trị mới — dùng đầu vào trước đó làm mặc định. Method chính `CalculateAbilityScore` chia kết quả tung xúc xắc cho `DivideBy`, cộng `AddAmount`, làm tròn xuống bằng cách ép kiểu sang `int`, và dùng `Minimum` nếu kết quả quá nhỏ.

```csharp
class AbilityScoreCalculator {
    public int RollResult = 14;
    public double DivideBy = 1.75;
    public int AddAmount = 2;
    public int Minimum = 3;
    public int Score;

    public void CalculateAbilityScore() {
        double divided = RollResult / DivideBy;
        int added = AddAmount + (int)divided;
        Score = (added < Minimum) ? Minimum : added;
    }
}
```

</template>
</Parallel>

<BiHeading :level="2" anchor="owen-bug" en="Sleuthing out the bug: += versus +" vi="Điều tra bug: += và +" />

<Parallel>
<template #en>

A subtle bug appeared in the original `CalculateAbilityScore` method. The line `int added = AddAmount += (int)divided;` uses `+=` instead of `+`. The `+=` operator is a **compound assignment**: `x += y` is the same as `x = x + y`. That means it both updates `AddAmount` and stores the result in `added`. Every time the method ran, `AddAmount` grew by the calculated value, corrupting the next iteration.

The fix is to change `+=` to `+`:

```csharp
int added = AddAmount + (int)divided;
```

This reads the value of `AddAmount` without modifying it, then stores the sum in `added`. When you're debugging, watch for `+=` versus `+` — it's an easy mistake to make.

</template>
<template #vi>

Một bug tinh vi xuất hiện trong method `CalculateAbilityScore` ban đầu. Dòng `int added = AddAmount += (int)divided;` dùng `+=` thay vì `+`. Toán tử `+=` là **phép gán kết hợp** (compound assignment): `x += y` tương đương `x = x + y`. Điều đó có nghĩa là nó vừa cập nhật `AddAmount` vừa lưu kết quả vào `added`. Mỗi lần method chạy, `AddAmount` tăng thêm giá trị được tính, làm hỏng lần lặp tiếp theo.

Cách sửa là đổi `+=` thành `+`:

```csharp
int added = AddAmount + (int)divided;
```

Dòng này đọc giá trị của `AddAmount` mà không sửa đổi nó, rồi lưu tổng vào `added`. Khi debug, hãy chú ý phân biệt `+=` với `+` — đây là lỗi rất dễ mắc.

</template>
</Parallel>

<CalloutBox type="note">

**Q: What's the difference between `+` and `+=`?**

The `+=` operator (and similar ones like `-=`, `*=`, `/=`, `%=`) are called **compound assignment operators**. Writing `a += c` is shorthand for `a = a + c` — it updates the variable `a` in place. The assignment operator `=` itself also returns the value being set, so `int added = AddAmount += divided` first updates `AddAmount` and then copies that updated value into `added`. That's why the bug was so sneaky: `added` got the correct sum, but `AddAmount` was modified as a side effect.

</CalloutBox>
