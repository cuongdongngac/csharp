import { defineConfig } from 'vitepress';

function bi(vi: string, en: string): string {
  return `<span class="nav-bi"><span class="nav-vi">${vi}</span><span class="nav-en">${en}</span></span>`;
}

export default defineConfig({
  lang: 'vi-VN',
  title: 'Head First C#',
  description: 'Hướng dẫn thực tiễn lập trình C# và .NET Core · A Learner\'s Guide to Real-World Programming',
  cleanUrls: true,
  lastUpdated: false,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'manifest', href: '/manifest.webmanifest' }],
    ['meta', { name: 'theme-color', content: '#1a6fb5' }],
    ['meta', { name: 'mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'default' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'HF C#' }],
    ['link', { rel: 'apple-touch-icon', href: '/icons/apple-touch-icon.png' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icons/icon.svg' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/icon-32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icons/icon-192.png' }],
    [
      'script',
      {},
      `(function(){try{var m=localStorage.getItem('bilingual-book-mode');if(m!=='vi'&&m!=='en'&&m!=='both')m='vi';document.documentElement.dataset.bilingualMode=m;document.documentElement.classList.add('bilingual-mode-'+m);}catch(e){document.documentElement.dataset.bilingualMode='vi';document.documentElement.classList.add('bilingual-mode-vi');}window.__pwaDeferredPrompt=null;window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();window.__pwaDeferredPrompt=e;window.dispatchEvent(new Event('pwa-prompt-ready'));});window.addEventListener('appinstalled',function(){window.__pwaDeferredPrompt=null;window.dispatchEvent(new Event('pwa-app-installed'));});})();`,
    ],
  ],

  markdown: {
    math: false,
  },

  transformHtml(code) {
    return code.replace(
      /<meta name="viewport" content="width=device-width,initial-scale=1">/,
      '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
    );
  },

  themeConfig: {
    siteTitle: 'Head First C#',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Tìm kiếm', buttonAriaLabel: 'Tìm kiếm nội dung sách' },
          modal: {
            noResultsText: 'Không tìm thấy kết quả cho',
            resetButtonTitle: 'Xóa từ khóa',
            footer: { selectText: 'Chọn', navigateText: 'Di chuyển', closeText: 'Đóng' },
          },
        },
      },
    },

    outline: { level: [2, 3], label: 'Trong trang này' },
    docFooter: {
      prev: bi('Mục trước', 'Previous'),
      next: bi('Mục tiếp theo', 'Next'),
    },
    sidebarMenuLabel: 'Mục lục chương',
    returnToTopLabel: 'Lên đầu trang',
    darkModeSwitchLabel: 'Giao diện',
    lightModeSwitchTitle: 'Chuyển sang giao diện sáng',
    darkModeSwitchTitle: 'Chuyển sang giao diện tối',

    sidebar: {
      '/ch00/': [
        {
          text: bi('Giới thiệu', 'Introduction'),
          items: [
            { text: bi('Cách dùng sách này', 'How to Use This Book'), link: '/ch00/how-to-use' },
            { text: bi('Học thế nào cho hiệu quả', 'How to Learn'), link: '/ch00/how-to-learn' },
          ],
        },
      ],
      '/ch01/': [
        {
          text: bi('Chương 1 · Bắt đầu xây dựng với C#', 'Chapter 1 · Start Building with C#'),
          items: [
            { text: bi('Visual Studio và dự án đầu tiên', 'Visual Studio and Your First Project'), link: '/ch01/visual-studio' },
            { text: bi('Xây dựng game ghép hình', 'Building the Matching Game'), link: '/ch01/build-the-game' },
            { text: bi('Thiết kế giao diện với XAML', 'Designing UI with XAML'), link: '/ch01/xaml-ui' },
            { text: bi('Hoàn thiện game và debug', 'Finishing the Game and Debugging'), link: '/ch01/finish-debug' },
          ],
        },
      ],
      '/ch02/': [
        {
          text: bi('Chương 2 · Khám phá C#', 'Chapter 2 · Dive into C#'),
          items: [
            { text: bi('Câu lệnh, lớp và mã nguồn', 'Statements, Classes, and Code'), link: '/ch02/statements-classes' },
            { text: bi('Biến, kiểu dữ liệu và toán tử', 'Variables, Types, and Operators'), link: '/ch02/variables-operators' },
            { text: bi('Vòng lặp và điều kiện', 'Loops and Conditionals'), link: '/ch02/loops-conditionals' },
            { text: bi('Điều khiển giao diện WPF', 'WPF Controls'), link: '/ch02/wpf-controls' },
          ],
        },
      ],
      '/ch03/': [
        {
          text: bi('Chương 3 · Đối tượng hướng đối tượng', 'Chapter 3 · Objects: Get Oriented!'),
          items: [
            { text: bi('Phương thức và lớp', 'Methods and Classes'), link: '/ch03/methods-classes' },
            { text: bi('Xây dựng ứng dụng chọn bài', 'Building the Card Picker App'), link: '/ch03/card-picker' },
            { text: bi('Tạo và dùng đối tượng', 'Creating and Using Objects'), link: '/ch03/objects-instances' },
            { text: bi('Bộ nhớ, field và refactoring', 'Memory, Fields, and Refactoring'), link: '/ch03/memory-fields' },
          ],
        },
      ],
      '/ch04/': [
        {
          text: bi('Chương 4 · Kiểu dữ liệu và tham chiếu', 'Chapter 4 · Types and References'),
          items: [
            { text: bi('Kiểu dữ liệu số và chuỗi', 'Numeric Types and Strings'), link: '/ch04/types-strings' },
            { text: bi('Chuyển đổi kiểu và ép kiểu', 'Conversion and Casting'), link: '/ch04/casting' },
            { text: bi('Biến tham chiếu và đối tượng', 'Reference Variables and Objects'), link: '/ch04/references' },
            { text: bi('Mảng và null', 'Arrays and Null'), link: '/ch04/arrays-null' },
          ],
        },
      ],
      '/ch05/': [
        {
          text: bi('Chương 5 · Đóng gói', 'Chapter 5 · Encapsulation'),
          items: [
            { text: bi('Private, public và property', 'Private, Public, and Properties'), link: '/ch05/access-modifiers' },
            { text: bi('Constructor và kiểm soát truy cập', 'Constructors and Access Control'), link: '/ch05/constructors' },
            { text: bi('Kế thừa và lớp cơ sở', 'Inheritance and Base Classes'), link: '/ch05/inheritance' },
            { text: bi('Override, abstract và interface', 'Override, Abstract, and Interfaces'), link: '/ch05/override-abstract' },
          ],
        },
      ],
      '/ch06/': [
        {
          text: bi('Chương 6 · Interface, ép kiểu và "is"', 'Chapter 6 · Interfaces, Casting, and "is"'),
          items: [
            { text: bi('Interface là gì và dùng như thế nào', 'What Interfaces Are and How to Use Them'), link: '/ch06/interfaces' },
            { text: bi('Upcasting, downcasting và "is"', 'Upcasting, Downcasting, and "is"'), link: '/ch06/casting-is' },
            { text: bi('Interface nâng cao và data binding', 'Advanced Interfaces and Data Binding'), link: '/ch06/advanced-interfaces' },
          ],
        },
      ],
      '/ch07/': [
        {
          text: bi('Chương 7 · Enum và Collection', 'Chapter 7 · Enums and Collections'),
          items: [
            { text: bi('Enum và List', 'Enums and Lists'), link: '/ch07/enums-lists' },
            { text: bi('Sắp xếp, IComparer và Dictionary', 'Sorting, IComparer, and Dictionary'), link: '/ch07/sorting-dictionary' },
            { text: bi('Queue, Stack và IEnumerable', 'Queue, Stack, and IEnumerable'), link: '/ch07/queue-stack' },
          ],
        },
      ],
      '/ch09/': [
        {
          text: bi('Chương 9 · LINQ và Lambda', 'Chapter 9 · LINQ and Lambdas'),
          items: [
            { text: bi('LINQ cơ bản', 'LINQ Basics'), link: '/ch09/linq-basics' },
            { text: bi('LINQ nâng cao và unit test', 'Advanced LINQ and Unit Tests'), link: '/ch09/linq-advanced' },
            { text: bi('Lambda expression', 'Lambda Expressions'), link: '/ch09/lambdas' },
            { text: bi('Đọc và ghi file', 'Reading and Writing Files'), link: '/ch09/files' },
          ],
        },
      ],
      '/ch10/': [
        {
          text: bi('Chương 10 · Xử lý ngoại lệ', 'Chapter 10 · Exception Handling'),
          items: [
            { text: bi('Exception và try/catch', 'Exceptions and try/catch'), link: '/ch10/exceptions' },
            { text: bi('Exception filter và Unity Lab', 'Exception Filters and Unity Lab'), link: '/ch10/exception-filters' },
          ],
        },
      ],
      '/appx/': [
        {
          text: bi('Phụ lục', 'Appendix'),
          items: [
            { text: bi('ASP.NET Core Blazor', 'ASP.NET Core Blazor'), link: '/appx/blazor' },
          ],
        },
      ],
    },
  },
});
