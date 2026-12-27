---
title: "Excel Basics: Workbooks, Worksheets, Cells and Ranges Explained"
description: "A plain guide to the Excel window, sheets, cells, ranges, data types and file formats, with 15 shortcuts to learn first."
date: "2026-12-24"
category: "Excel"
---

Plenty of people use Excel for years without anyone explaining the basics. They get by, but they scroll where a shortcut would jump, retype what Excel could fill in, and wonder why a column of numbers won't add up.

This guide to Excel basics for beginners covers what I'd want anyone to know before they touch a formula: what the parts of the window do, how sheets and cells work, how Excel decides what you've typed, and which file type to save. Open a blank workbook and try each step as you read. The steps are for Excel on Windows, and most are the same on a Mac.

**In this article**

1. [The Excel window at a glance](#the-excel-window-at-a-glance)
2. [Workbooks vs worksheets](#workbooks-vs-worksheets)
3. [Cells, ranges and the A1 address system](#cells-ranges-and-the-a1-address-system)
4. [Entering and editing data](#entering-and-editing-data)
5. [Text, numbers, dates and TRUE/FALSE](#text-numbers-dates-and-true-false)
6. [Saving and file types](#saving-and-file-types)
7. [15 shortcuts to learn first](#15-shortcuts-to-learn-first)
8. [Excel basics FAQ](#excel-basics-faq)

## The Excel window at a glance

![Annotated Excel window with each part labelled](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-01.webp)

The numbers in the picture match this list:

1. **Quick Access Toolbar.** A small row of buttons that is always visible. Right-click any command and choose **Add to Quick Access Toolbar** to put it there.
2. **Ribbon.** The tabs and buttons across the top. Each tab holds related commands, so sorting is under Data and charts are under Insert. `Ctrl+F1` hides or shows it.
3. **Name Box.** Shows the address of the selected cell. You can also type in it: enter `D500`, press Enter, and Excel takes you there.
4. **Formula bar.** Shows what the cell really contains. A cell may display 1,250.50 while the formula bar shows 1250.5, or a formula.
5. **Sheet tabs.** One tab for each worksheet in the file.
6. **Status bar.** Select a few numbers and look here for their average, count and sum. Right-click the bar to add the minimum and maximum.
7. **Zoom.** Hold `Ctrl` and turn the mouse wheel to do the same thing faster.

People often overlook the status bar. If you only want to know what five numbers add up to, select them and read the answer. You don't need a formula.

## Workbooks vs worksheets

A **workbook** is the Excel file. A **worksheet**, or sheet, is one page inside it. A sales workbook might have one sheet for each month and another for the summary.

To add a sheet, click the **+** next to the tabs or press `Shift+F11`. For almost everything else, right-click a tab.

![Right-click menu on a sheet tab](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-02.webp)

- **Rename:** double-clicking the tab is quicker. Names can have up to 31 characters and can't include `/ \ ? * : [ ]`.
- **Move:** drag the tab left or right. Hold `Ctrl` while you drag to make a copy.
- **Move or Copy:** use this to send a sheet to another open workbook. Tick **Create a copy**, or the sheet leaves the original file.
- **Tab Color:** useful when a file has many sheets, for example one colour for data and another for reports.
- **Delete:** save the file first. Don't count on Undo to bring a deleted sheet back.

You can also select several sheets at once by holding `Ctrl` and clicking their tabs. This is called grouping, and whatever you type goes into the same cell on every selected sheet. It's handy for adding one heading to 12 monthly sheets. It's also an easy way to overwrite 11 sheets by accident, so when you finish, right-click a tab and choose **Ungroup Sheets**.

## Cells, ranges and the A1 address system

Columns have letters and rows have numbers. Put them together and you have a cell's address: `C2` is the cell in column C, row 2. A worksheet has 1,048,576 rows and 16,384 columns, and the last column is XFD.

A **range** is a group of cells, written as the first and last cell with a colon between them:

| Address | What it means |
|---|---|
| `A1:D10` | The block from A1 to D10, which is 40 cells |
| `B:B` | All of column B |
| `3:3` | All of row 3 |
| `A1:A5,C1:C5` | Two separate blocks |

You'll use these addresses in every formula. `=SUM(C2:C4)` adds the cells from C2 to C4, and the total changes when any of them does.

Dragging the mouse is fine for a small range. On a list with thousands of rows, use the keyboard:

1. Click the first cell, usually A1.
2. Press `Ctrl+Shift+→` to select to the last filled column.
3. Press `Ctrl+Shift+↓` to select to the last filled row.

![Selecting a whole data block with Ctrl+Shift+Arrow](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-03.webp)

The selection stops at the first empty cell, so a gap in the data will cut it short. `Ctrl+A` is another option. With the cursor inside a list it selects the whole block, and pressing it again selects the entire sheet.

To pick cells that aren't next to each other, select the first group, hold `Ctrl`, and select the next.

`Ctrl+End` jumps to the last cell Excel thinks you have used. If that's far below your data, there is probably something left over down there, such as old formatting or a stray value.

## Entering and editing data

Type into a cell, then press **Enter** to move down or **Tab** to move right. When you fill in a row with Tab and press Enter at the end, Excel returns to the column where you started, ready for the next record.

If you click a filled cell and start typing, you replace everything in it. To change only part of it, press `F2` or double-click the cell. Press `Esc` if you change your mind.

A few more keys save time here:

- `Alt+Enter` starts a new line inside the same cell, for example in an address.
- `Ctrl+Z` undoes the last action, and `Ctrl+Y` puts it back.
- `Ctrl+;` enters today's date.
- `Ctrl+D` copies the top cell of a selection into the cells below it.

The **fill handle** is the small square at the bottom right corner of the selected cell. Type January, drag the handle down, and Excel writes the months that follow.

![Fill handle dragging a series of months](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-04.webp)

It works with weekdays and dates too. For numbers, give Excel a pattern first: type 10 and 20 in two cells, select both, and drag to get 30, 40 and 50. If you drag a single number, Excel repeats it. When there is already data in the next column, double-click the handle and it fills down to the end of that data.

## Text, numbers, dates and TRUE/FALSE

Every time you press Enter, Excel decides what kind of value you typed. Unless someone has changed the alignment, you can see its decision by looking at the cell:

| Type | Example | Default position |
|---|---|---|
| Text | Boston | Left |
| Number | 1250.50 | Right |
| Date | 01/05/2026 | Right |
| Logical | TRUE | Centre |

Dates sit on the right because Excel stores them as numbers. It counts days, with January 1, 1900 as day 1. That's how it can subtract one date from another and tell you how many days are between them. If you type a date and see something like 46380, the cell is only formatted as a number. Press `Ctrl+1` and choose **Date**. My guide to [professional Excel formatting](/blog/professional-excel-formatting/) explains the other formats.

A number on the left is a warning. Excel is probably treating it as text, often because it came from another system, and `SUM` will ignore it. Many of these cells also have a small green triangle in the corner.

![Same values typed as text and as numbers, showing alignment](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-05.webp)

To fix them, select the cells, click the yellow warning icon and choose **Convert to Number**. My [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text) has other methods, including one for dates.

Sometimes you want text. ZIP code 02108 becomes 2108 if Excel reads it as a number. Type an apostrophe first (`'02108`), or format the column as Text before you enter anything.

## Saving and file types

`Ctrl+S` saves the file. `F12` opens **Save As**, where you can choose a different name, folder or file type. On some laptops you need to hold the `Fn` key as well.

![Save As dialog with the file-type list open](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-06.webp)

| File type | Use it for | Watch out for |
|---|---|---|
| `.xlsx` | Almost everything | Can't store macros |
| `.xlsm` | Workbooks with macros | Some email systems block it |
| `.xlsb` | Very large workbooks | Some other programs can't open it |
| `.csv` | Moving data between systems | Keeps only the values on one sheet |

Be careful with CSV. It's a plain text file, so it saves only the sheet you're looking at. Formulas turn into their results, and your colours, column widths and other sheets are gone when you open it again. Save the workbook as `.xlsx` first and make the CSV as a separate copy.

**AutoSave**, the switch at the top left, works when you use Microsoft 365 and the file is stored in OneDrive or SharePoint. You can then go back to an earlier copy with **File > Info > Version History**. If your files are on your own computer, keep pressing `Ctrl+S`, and save a copy with a new name before any big change.

## 15 shortcuts to learn first

Don't try to memorise all of these today. Pick three that match what you do most, use them for a week, and then add three more.

![Mini cheat-sheet graphic of the 15 shortcuts](/images/blog/excel-basics-workbooks-worksheets-cells-ranges-07.webp)

| Shortcut | What it does |
|---|---|
| `Ctrl+Arrow` | Jumps to the edge of the data |
| `Ctrl+Home` | Goes back to cell A1 |
| `Ctrl+End` | Goes to the last used cell |
| `Ctrl+F` | Finds a word or number |
| `Ctrl+Shift+Arrow` | Selects to the edge of the data |
| `Ctrl+A` | Selects the whole data block |
| `Ctrl+Space` | Selects the column |
| `Shift+Space` | Selects the row |
| `F2` | Edits the cell without replacing it |
| `Alt+Enter` | Starts a new line in the cell |
| `Ctrl+D` | Fills down from the cell above |
| `Ctrl+Z` | Undoes the last action |
| `Ctrl+1` | Opens Format Cells |
| `Ctrl+T` | Turns a list into a table |
| `Ctrl+S` | Saves the file |

If I had to choose one, it would be `Ctrl+Arrow`. Once you stop scrolling through long lists, everything else gets quicker.

## Excel basics FAQ

### What is the difference between a workbook and a worksheet?

The workbook is the whole file. A worksheet is one page inside it, shown as a tab at the bottom of the window.

### What is the difference between a cell and a range?

A cell is a single box, such as `B4`. A range is a group of cells, such as `B4:B20`.

### How many sheets can one workbook have?

Excel sets no fixed number. The limit is your computer's memory, but a file with dozens of sheets is hard to use long before you reach it.

### Why does my cell show #####?

The column is too narrow for the number or date. Double-click the line between the column letters and Excel adjusts the width.

### What should I learn after the basics?

Start with sorting, filtering and tables, then a few [essential Excel functions](/blog/essential-excel-functions/) such as `SUM`, `IF` and `XLOOKUP`. My article on [Excel in office work](/blog/excel-in-office-work/) lists the features I'd learn first.

## Practise on a real list

Take a list you already use, such as your expenses or a customer list, and work on a copy of it. Rename the sheet, jump around with `Ctrl+Arrow`, check which way the numbers are aligned, and save it as `.xlsx`. You'll remember more from ten minutes of that than from reading this twice.

If you'd like someone to show you, I teach Excel one to one by video call, using your own files if you like. See [Excel tutoring](/services/#excel-tutoring) or [send me a message](/contact/) and tell me what you want to learn.
