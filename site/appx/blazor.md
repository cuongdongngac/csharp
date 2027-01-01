---
title: "Appendix: ASP.NET Core Blazor"
description: "Blazor intro, Blazor projects, Razor components, animal matching game trong Blazor"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Exception filter và Unity Lab</span><span class=\"nav-en\">Exception Filters and Unity Lab</span></span>"
  link: "/ch10/exception-filters"
---

<BiHeading :level="1" anchor="appx" en="Appendix: ASP.NET Core Blazor" vi="<!-- vi-pending -->" />

<Parallel>
<template #en>

This appendix is written for Mac users who want to build visual, interactive applications using Visual Studio for Mac. Most chapters in the book use .NET Core console apps that run on both Windows and Mac. Some chapters also include Windows desktop app projects built with WPF — a technology that only runs on Windows. The Blazor projects here are the Mac-compatible equivalents of those Windows projects, producing the same learning outcomes using web technologies instead.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Windows readers who want to learn Blazor can follow along too. Install the "ASP.NET and web development" workload in the Visual Studio installer and all of the code in this appendix will work. The IDE screenshots will differ slightly, but every line of C# and HTML is identical.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading :level="2" anchor="why-blazor" en="Why Blazor?" vi="<!-- vi-pending -->" />

<Parallel>
<template #en>

Blazor is a technology that lets you build interactive web applications using C# instead of JavaScript. A Blazor WebAssembly app runs entirely in the browser — the .NET runtime is compiled to WebAssembly and downloaded alongside your app. When you combine C# with HTML and CSS you get a capable toolkit for web development. You do not need prior HTML or CSS knowledge to work through these projects; all the markup is provided.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading :level="2" anchor="create-blazor-project" en="Create a Blazor WebAssembly App project" vi="<!-- vi-pending -->" />

<Parallel>
<template #en>

In Visual Studio for Mac, choose File > New Solution, click App under "Web and Console," select Blazor WebAssembly App, and click Next. Leave all options at their default values and name the project `BlazorMatchGame`. Visual Studio creates the project and opens `Index.razor` — the home page of your app. Click Run to launch the app in your browser. You will see a default page with a navigation menu on the left and content on the right.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<BiHeading :level="2" anchor="razor-components" en="Razor components — mixing C# and HTML" vi="<!-- vi-pending -->" />

<Parallel>
<template #en>

Blazor pages are Razor components — files with a `.razor` extension that mix HTML markup with C# code. C# code lives in a `@code { }` block at the bottom of the file. Inside the HTML portion, you prefix C# expressions with `@` to embed them. A `@foreach` loop generates repeated HTML elements; `@variable` outputs a variable's value into the page. When the app runs, Blazor evaluates the C# expressions and produces the final HTML that the browser displays.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<CodeCaption en="Razor component mixing HTML and C# — animal matching game" vi="<!-- vi-pending -->" />

```html
<style>
    .container { width: 400px; }
    button { width: 100px; height: 100px; font-size: 50px; }
</style>

<div class="container">
    <div class="row">
        @foreach (var animal in shuffledAnimals) {
            <div class="col-3">
                <button type="button" class="btn btn-outline-dark">
                    <h1>@animal</h1>
                </button>
            </div>
        }
    </div>
</div>

@code {
    List<string> animalEmoji = new List<string>() {
        "🐶", "🐶", "🐺", "🐺", "🐮", "🐮", "🦊", "🦊",
        "🐱", "🐱", "🦁", "🦁", "🐯", "🐯", "🐹", "🐹",
    };

    List<string> shuffledAnimals = new List<string>();

    protected override void OnInitialized() {
        // shuffle logic added here
    }
}
```

<BiHeading :level="2" anchor="sloppy-joes-blazor" en="Each chapter project has a Blazor version" vi="<!-- vi-pending -->" />

<Parallel>
<template #en>

Throughout the book, chapters that include a WPF Windows project also have a Blazor equivalent in this appendix. The Blazor version teaches the same C# concepts — classes, interfaces, collections, LINQ, events — but delivers them through a web UI instead of a desktop window. The animal matching game from Chapter 1 is the first example: it uses a `List<string>` of emoji pairs, shuffles them in `OnInitialized`, and handles button clicks to detect matching pairs. Later projects build on this foundation.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

The Sloppy Joe's Menu Maker from Chapter 3 is another example. The WPF version uses a Window with controls; the Blazor version uses a Razor component page with the same C# logic behind it. Fields, properties, methods, and event handlers work identically in both environments — only the UI layer differs. That symmetry is intentional: the goal is to learn C#, and Blazor provides a visual, interactive vehicle for doing so on any platform.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>

<Parallel>
<template #en>

Because Blazor apps run in a browser, you stop and restart the server to see code changes. Edit your `.razor` file, stop the running app with the Stop button, then run it again. The browser will display your updated page. Visual Studio opens a new browser tab each time you run — get into the habit of closing the browser before stopping the app to avoid accumulating stale tabs.

</template>
<template #vi>

<!-- vi-pending -->

</template>
</Parallel>
