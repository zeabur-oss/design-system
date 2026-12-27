type Entry = {
  parts?: string[]
  why?: string
  en: [concept: string, use: string]
  "zh-TW": [concept: string, use: string]
  "zh-CN": [concept: string, use: string]
}

export const components: Record<string, Entry> = {
  AppFrame: {
    parts: ["FrameSidebar", "FramePanel", "PanelHeader"],
    en: ["A workspace with a sidebar", "Keep navigation in place while the page scrolls."],
    "zh-TW": ["有側邊欄的工作區", "捲動頁面時，導覽列留在原位。"],
    "zh-CN": ["有侧边栏的工作区", "滚动页面时，导航栏留在原位。"],
  },
  Sidebar: {
    parts: [
      "SidebarContent",
      "SidebarCopyPill",
      "SidebarFooter",
      "SidebarGroup",
      "SidebarHeader",
      "SidebarItem",
      "SidebarMenu",
      "SidebarPicker",
      "SidebarSearch",
      "SidebarSection",
      "SidebarSeparator",
      "SidebarToggleIcon",
    ],
    en: ["Where can I go from here?", "Group destinations and mark the current page."],
    "zh-TW": ["可以前往哪些頁面", "依用途整理連結，標出目前的頁面。"],
    "zh-CN": ["可以前往哪些页面", "按用途整理链接，标出当前页面。"],
  },
  ContextChip: {
    en: ["Which account am I using?", "Show the account, workspace and any extra access."],
    "zh-TW": ["我正用哪個帳號", "顯示帳號、工作區和額外權限。"],
    "zh-CN": ["我正在用哪个账号", "显示账号、工作区和额外权限。"],
  },
  PageHeader: {
    en: ["A page title and its actions", "Name the page and put its main action beside the title."],
    "zh-TW": ["頁面標題和主要操作", "在標題旁放影響整頁的操作。"],
    "zh-CN": ["页面标题和主要操作", "在标题旁放影响整个页面的操作。"],
  },
  PageColumn: {
    en: ["A page with several sections", "Keep sections aligned at a shared width."],
    "zh-TW": ["分成幾個區塊的頁面", "讓各區塊等寬對齊。"],
    "zh-CN": ["分成几个区块的页面", "让各区块等宽对齐。"],
  },
  SectionNav: {
    en: ["Jump to a part of this page", "Link to headings on a long page."],
    "zh-TW": ["跳到頁面某一段", "連到長頁面裡的各個標題。"],
    "zh-CN": ["跳到页面的某一段", "链接到长页面里的各个标题。"],
  },
  Tabs: {
    parts: ["TabsList", "TabsTrigger", "TabsContent"],
    en: ["Switch between parts of a page", "Show one panel at a time under its tab."],
    "zh-TW": ["切換頁面內容", "一次顯示一個頁籤的內容。"],
    "zh-CN": ["切换页面内容", "一次显示一个标签页的内容。"],
  },
  Dock: {
    parts: [
      "DockBar",
      "DockHeader",
      "DockPanel",
      "DockResizer",
      "DockTab",
      "DockTabList",
      "DockTabs",
    ],
    en: ["Keep a tool open while I work", "Put logs or a terminal below the page."],
    "zh-TW": ["工作時隨時查看工具", "把記錄或終端機放在頁面下方。"],
    "zh-CN": ["工作时随时查看工具", "把日志或终端放在页面下方。"],
  },
  Section: {
    en: ["A block with a title", "Name a group of cards, a list or a table."],
    "zh-TW": ["有標題的區塊", "替一組卡片、清單或表格加上標題。"],
    "zh-CN": ["有标题的区块", "为一组卡片、列表或表格加上标题。"],
  },
  Card: {
    parts: ["CardBody", "CardRow"],
    en: [
      "A setting and its control",
      "Put each setting in `CardRow`. Use `CardBody` for free text.",
    ],
    "zh-TW": ["一項設定和它的控制項", "每項設定用一個 `CardRow`，一般文字放在 `CardBody`。"],
    "zh-CN": ["一项设置和对应的控件", "每项设置用一个 `CardRow`，普通文字放在 `CardBody`。"],
  },
  Stack: {
    why: "Fields and text often belong together without a heading or a frame.",
    en: ["Items one below another", "Keep a title close to its note or separate groups of fields."],
    "zh-TW": ["由上往下排列的項目", "讓標題和說明靠近，或隔開幾組欄位。"],
    "zh-CN": ["从上到下排列的项目", "让标题和说明靠近，或隔开几组字段。"],
  },
  Inline: {
    why: "Actions need to wrap together and leave room before the last action.",
    en: ["Items side by side", "Keep actions together and wrap them when space runs out."],
    "zh-TW": ["並排的項目", "把操作放在一起，空間不足時換行。"],
    "zh-CN": ["并排的项目", "把操作放在一起，空间不足时换行。"],
  },
  ListRow: {
    en: [
      "A list whose rows open something",
      "Link each item to its details and keep extra actions separate.",
    ],
    "zh-TW": ["點開一列就能看詳情的清單", "每列連到詳細資料，其他操作放在連結外。"],
    "zh-CN": ["点击一行就能看详情的列表", "每行链接到详情，其他操作放在链接外。"],
  },
  Facts: {
    parts: ["Fact"],
    en: ["A label and its value", "Use one `Fact` per property of the same item."],
    "zh-TW": ["名稱和對應的值", "同一筆資料的每項屬性各用一個 `Fact`。"],
    "zh-CN": ["名称和对应的值", "同一条数据的每个属性各用一个 `Fact`。"],
  },
  Table: {
    parts: [
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableHead",
      "TableRow",
      "TableCell",
      "TableCaption",
    ],
    en: ["Compare items side by side", "Line up the same property in each column."],
    "zh-TW": ["逐欄比較多筆資料", "把相同的屬性排在同一欄。"],
    "zh-CN": ["逐列比较多条数据", "把相同的属性排在同一列。"],
  },
  Collapsible: {
    parts: ["CollapsibleTrigger", "CollapsibleContent"],
    en: ["Show more details", "Reveal optional information in place."],
    "zh-TW": ["展開更多資訊", "在原處顯示補充說明。"],
    "zh-CN": ["展开更多信息", "在原处显示补充说明。"],
  },
  Separator: {
    en: [
      "A line between groups",
      "Mark a boundary where the surrounding component has no divider.",
    ],
    "zh-TW": ["兩組內容之間的線", "外層元件沒有分隔線時，用來區分內容。"],
    "zh-CN": ["两组内容之间的线", "外层组件没有分隔线时，用它区分内容。"],
  },
  Button: {
    en: ["Do one thing", "Run an action such as Save."],
    "zh-TW": ["執行一個操作", "例如儲存變更。"],
    "zh-CN": ["执行一个操作", "例如保存更改。"],
  },
  SplitButton: {
    en: [
      "One usual action with alternatives",
      "Keep the usual action visible and put the rest in a menu.",
    ],
    "zh-TW": ["常用操作和其他選項", "直接顯示常用操作，其他選項放進選單。"],
    "zh-CN": ["常用操作和其他选项", "直接显示常用操作，其他选项放进菜单。"],
  },
  ActionTile: {
    en: ["A shortcut with a picture", "Pair an icon with the name of a common task."],
    "zh-TW": ["有圖示的捷徑", "在圖示下方標明常用操作。"],
    "zh-CN": ["有图标的快捷方式", "在图标下方标明常用操作。"],
  },
  Menu: {
    parts: [
      "MenuTrigger",
      "MenuContent",
      "MenuItem",
      "MenuCheckboxItem",
      "MenuSeparator",
      "MenuLabel",
      "PendingRoot",
      "PendingTrigger",
    ],
    en: ["More actions for this item", "Offer commands that apply to the selected item."],
    "zh-TW": ["這個項目的其他操作", "列出能對所選項目執行的指令。"],
    "zh-CN": ["这个项目的其他操作", "列出能对所选项目执行的命令。"],
  },
  Toggle: {
    en: ["Keep a mode on or off", "Show whether a tool is active."],
    "zh-TW": ["開關一種模式", "顯示工具是否啟用。"],
    "zh-CN": ["开关一种模式", "显示工具是否启用。"],
  },
  ToggleGroup: {
    parts: ["ToggleGroupItem"],
    en: ["Change how I see the same data", "Switch between views such as a list and a grid."],
    "zh-TW": ["切換同一份資料的顯示方式", "例如在清單和格狀檢視之間切換。"],
    "zh-CN": ["切换同一份数据的显示方式", "例如在列表和网格视图之间切换。"],
  },
  Select: {
    en: ["Choose one from a list", "Show the current choice until the list opens."],
    "zh-TW": ["從清單選一項", "收合時只顯示目前的選項。"],
    "zh-CN": ["从列表中选择一项", "收起时只显示当前选项。"],
  },
  Combobox: {
    parts: ["ComboboxInput", "ComboboxContent", "ComboboxList", "ComboboxItem", "ComboboxEmpty"],
    en: ["Type to find an option", "Narrow a long list as someone types."],
    "zh-TW": ["輸入文字找選項", "隨著輸入縮小搜尋範圍。"],
    "zh-CN": ["输入文字找选项", "随着输入缩小搜索范围。"],
  },
  RadioGroup: {
    parts: ["Radio", "RadioOption"],
    en: [
      "Pick one of a few visible options",
      "Show all choices and explain each one with `RadioOption`.",
    ],
    "zh-TW": ["從眼前幾個選項挑一個", "列出所有選項，用 `RadioOption` 逐一說明。"],
    "zh-CN": ["从眼前几个选项中选一个", "列出所有选项，用 `RadioOption` 逐一说明。"],
  },
  Checkbox: {
    en: ["Tick all that apply", "Let each choice stand on its own."],
    "zh-TW": ["勾選所有符合的項目", "每一項都能獨立勾選。"],
    "zh-CN": ["勾选所有符合的项目", "每一项都能单独勾选。"],
  },
  Switch: {
    en: ["Turn a setting on or off", "Apply a change as soon as the switch moves."],
    "zh-TW": ["開啟或關閉設定", "切換後立即生效。"],
    "zh-CN": ["打开或关闭设置", "切换后立即生效。"],
  },
  Field: {
    parts: ["FieldLabel", "FieldControl", "FieldDescription", "FieldError"],
    en: [
      "A question with a hint or error",
      "Connect the answer to its label, help and validation message.",
    ],
    "zh-TW": ["有提示或錯誤訊息的欄位", "讓欄位和名稱、提示及驗證訊息相互關聯。"],
    "zh-CN": ["有提示或错误信息的字段", "将字段与名称、提示和验证信息关联起来。"],
  },
  Label: {
    en: ["The name of a control", "Let people click the name to focus the control."],
    "zh-TW": ["控制項的名稱", "點選名稱就能聚焦控制項。"],
    "zh-CN": ["控件的名称", "点击名称就能聚焦控件。"],
  },
  Input: {
    en: ["Enter a short value", "Take a single line such as a project name."],
    "zh-TW": ["輸入簡短的值", "填寫專案名稱等單行文字。"],
    "zh-CN": ["输入简短的值", "填写项目名称等单行文字。"],
  },
  Textarea: {
    en: ["Write several lines", "Leave room for a description or the text of a file."],
    "zh-TW": ["輸入多行文字", "填寫說明或檔案內容。"],
    "zh-CN": ["输入多行文字", "填写说明或文件内容。"],
  },
  CopyInput: {
    en: ["Copy a value", "Keep a command or address read-only with a copy action."],
    "zh-TW": ["複製一段文字", "顯示唯讀的指令或網址，旁邊放複製按鈕。"],
    "zh-CN": ["复制一段文字", "显示只读的命令或网址，旁边放复制按钮。"],
  },
  DraftBar: {
    en: [
      "Review my unsaved changes",
      "Keep review and discard actions in reach as the page scrolls.",
    ],
    "zh-TW": ["檢查尚未儲存的變更", "捲動頁面時仍能檢查或捨棄變更。"],
    "zh-CN": ["检查尚未保存的更改", "滚动页面时仍能检查或放弃更改。"],
  },
  Drawer: {
    en: ["Edit one item beside the list", "Keep the original page visible while editing."],
    "zh-TW": ["在清單旁編輯一筆資料", "編輯時仍能看到原本的頁面。"],
    "zh-CN": ["在列表旁编辑一条数据", "编辑时仍能看到原来的页面。"],
  },
  Dialog: {
    parts: [
      "DialogContent",
      "CommandDialogContent",
      "DialogHeader",
      "DialogTitle",
      "DialogDescription",
      "DialogBody",
      "DialogFooter",
      "DialogClose",
      "DialogCloseButton",
      "DialogBackdrop",
    ],
    en: ["A short task before I continue", "Ask for a name or another brief answer."],
    "zh-TW": ["繼續前先完成一件小事", "請使用者填寫名稱或簡短回答。"],
    "zh-CN": ["继续前先完成一件小事", "请用户填写名称或简短回答。"],
  },
  ConfirmContent: {
    parts: [
      "ConfirmHeader",
      "ConfirmRow",
      "ConfirmChoices",
      "ConfirmChoice",
      "ConfirmName",
      "ConfirmFooter",
      "ConfirmChanges",
    ],
    en: ["Check what will change before I agree", "List the consequences inside a `Dialog`."],
    "zh-TW": ["確認前先看影響範圍", "在 `Dialog` 裡列出操作的後果。"],
    "zh-CN": ["确认前先看影响范围", "在 `Dialog` 里列出操作的后果。"],
  },
  Popover: {
    parts: ["PopoverTrigger", "PopoverContent"],
    en: ["See more without leaving the page", "Open details or controls beside their trigger."],
    "zh-TW": ["留在原頁面查看詳情", "在按鈕旁展開詳細資料或控制項。"],
    "zh-CN": ["留在原页面查看详情", "在按钮旁展开详细信息或控件。"],
  },
  Tooltip: {
    parts: ["TooltipProvider", "PendingTooltipTrigger"],
    en: ["What does this icon do?", "Explain an action on hover or focus."],
    "zh-TW": ["這個圖示有什麼用", "游標移入或取得焦點時說明操作。"],
    "zh-CN": ["这个图标有什么用", "鼠标悬停或获得焦点时说明操作。"],
  },
  SummaryCard: {
    parts: [
      "SummaryCardActions",
      "SummaryCardAside",
      "SummaryCardCount",
      "SummaryCardFact",
      "SummaryCardFacts",
      "SummaryCardMain",
      "SummaryCardSince",
      "SummaryCardStatus",
      "SummaryCardWord",
    ],
    en: ["How is this service doing?", "Bring status, key facts and actions together."],
    "zh-TW": ["服務目前狀況如何", "集中顯示狀態、重要資訊和操作。"],
    "zh-CN": ["服务目前状况如何", "集中显示状态、重要信息和操作。"],
  },
  Badge: {
    en: ["A short status next to a name", "Mark an item as running or stopped."],
    "zh-TW": ["名稱旁的簡短狀態", "標明項目正在執行或已停止。"],
    "zh-CN": ["名称旁的简短状态", "标明项目正在运行或已停止。"],
  },
  StatGroup: {
    parts: ["Stat"],
    en: ["Key numbers at a glance", "Use a `Stat` for each figure and its label."],
    "zh-TW": ["一眼看懂重要數字", "每個數字和名稱用一個 `Stat`。"],
    "zh-CN": ["一眼看懂重要数字", "每个数字和名称用一个 `Stat`。"],
  },
  Meter: {
    en: ["How much have I used?", "Show a share of a limit and mark a threshold."],
    "zh-TW": ["我用了多少額度", "顯示用量占比和警戒線。"],
    "zh-CN": ["我用了多少额度", "显示用量占比和警戒线。"],
  },
  MeterStack: {
    en: ["What makes up the total?", "Compare each part as a share of one bar."],
    "zh-TW": ["總量由哪些部分組成", "用同一條長條比較各部分的占比。"],
    "zh-CN": ["总量由哪些部分组成", "用同一条横条比较各部分的占比。"],
  },
  SegmentedBar: {
    en: ["How close am I to the limit?", "Show usage in small steps and flag high values."],
    "zh-TW": ["離上限還有多遠", "分格顯示用量，標出偏高的數值。"],
    "zh-CN": ["离上限还有多远", "分格显示用量，标出偏高的数值。"],
  },
  ChartContainer: {
    parts: [
      "ChartTooltip",
      "ChartTooltipContent",
      "ChartLegend",
      "ChartLegendContent",
      "ChartStyle",
    ],
    en: ["Compare trends", "Identify each series by colour and explain points on a chart."],
    "zh-TW": ["比較變化趨勢", "用顏色區分數列，標示圖表上的資料點。"],
    "zh-CN": ["比较变化趋势", "用颜色区分数据系列，标明图表上的数据点。"],
  },
  Timeline: {
    parts: ["TimelineItem"],
    en: ["What happened and when?", "Put the newest event first."],
    "zh-TW": ["何時發生了什麼事", "把最新的事件放在最前面。"],
    "zh-CN": ["何时发生了什么事", "把最新的事件放在最前面。"],
  },
  SwapText: {
    en: ["A number or word that changes", "Draw attention to a new value in place."],
    "zh-TW": ["會更新的數字或文字", "在原處提示數值或文字有變動。"],
    "zh-CN": ["会更新的数字或文字", "在原处提示数值或文字有变化。"],
  },
  Alert: {
    parts: ["AlertTitle", "AlertDescription"],
    en: [
      "Something needs my attention",
      "Keep a warning or instruction beside the affected content.",
    ],
    "zh-TW": ["有件事需要注意", "在相關內容旁保留警告或指示。"],
    "zh-CN": ["有件事需要注意", "在相关内容旁保留警告或说明。"],
  },
  Toaster: {
    en: ["Did my action work?", "Show a brief result without interrupting the next task."],
    "zh-TW": ["操作成功了嗎", "短暫顯示結果，讓使用者繼續操作。"],
    "zh-CN": ["操作成功了吗", "短暂显示结果，让用户继续操作。"],
  },
  Empty: {
    en: ["Nothing here yet", "Explain an empty page and offer the first step."],
    "zh-TW": ["頁面還沒有內容", "說明原因，提供第一步操作。"],
    "zh-CN": ["页面还没有内容", "说明原因，提供第一步操作。"],
  },
  EmptyLine: {
    en: ["No items in this section", "Keep the heading and give a short explanation below."],
    "zh-TW": ["這個區塊沒有項目", "保留標題，在下方簡短說明。"],
    "zh-CN": ["这个区块没有项目", "保留标题，在下方简短说明。"],
  },
  Illustration: {
    en: ["A picture for an empty page or error", "Give a state a visual cue beside its message."],
    "zh-TW": ["空白頁或錯誤訊息旁的插圖", "用圖案提示目前的狀態。"],
    "zh-CN": ["空白页或错误信息旁的插图", "用图案提示当前状态。"],
  },
  Skeleton: {
    en: ["A preview while the page loads", "Reserve the shape of the content to come."],
    "zh-TW": ["載入時的內容輪廓", "預留內容即將出現的位置。"],
    "zh-CN": ["加载时的内容轮廓", "预留内容即将出现的位置。"],
  },
  Spinner: {
    en: ["Is it still loading?", "Announce progress when there is no visible loading message."],
    "zh-TW": ["還在載入嗎", "沒有載入文字時，向輔助工具傳達狀態。"],
    "zh-CN": ["还在加载吗", "没有加载文字时，向辅助工具传达状态。"],
  },
  LoadingDots: {
    en: ["An action in progress", "Add movement beside text that already explains the wait."],
    "zh-TW": ["正在執行的操作", "在說明等待原因的文字旁加上動態提示。"],
    "zh-CN": ["正在执行的操作", "在说明等待原因的文字旁加上动态提示。"],
  },
  Avatar: {
    en: ["A profile picture", "Show initials when the image is missing."],
    "zh-TW": ["個人頭像", "沒有圖片時顯示姓名縮寫。"],
    "zh-CN": ["个人头像", "没有图片时显示姓名缩写。"],
  },
  IconBox: {
    en: ["A picture beside an item", "Make a service or task easy to recognise."],
    "zh-TW": ["項目旁的圖示", "讓服務或工作容易辨認。"],
    "zh-CN": ["项目旁的图标", "让服务或任务容易辨认。"],
  },
  Kbd: {
    parts: ["KbdGroup"],
    en: ["Which keys do I press?", "Show one key or group a shortcut with `KbdGroup`."],
    "zh-TW": ["要按哪些鍵", "顯示單鍵，或用 `KbdGroup` 組合快速鍵。"],
    "zh-CN": ["要按哪些键", "显示单键，或用 `KbdGroup` 组合快捷键。"],
  },
  Term: {
    parts: ["TermDetail"],
    en: ["What is the technical name?", "Put the exact identifier beside its plain name."],
    "zh-TW": ["正式技術名稱是什麼", "在通俗名稱旁列出完整識別字。"],
    "zh-CN": ["正式技术名称是什么", "在通俗名称旁列出完整标识符。"],
  },
  Logo: {
    en: ["The Zeabur name and symbol", "Identify Zeabur where the full name fits."],
    "zh-TW": ["Zeabur 名稱和圖案", "有足夠空間時顯示完整標誌。"],
    "zh-CN": ["Zeabur 名称和图案", "空间足够时显示完整标志。"],
  },
  Mark: {
    en: ["The Zeabur symbol alone", "Identify Zeabur in a small square."],
    "zh-TW": ["單獨的 Zeabur 圖案", "在小方框內顯示品牌圖案。"],
    "zh-CN": ["单独的 Zeabur 图案", "在小方框内显示品牌图案。"],
  },
}
