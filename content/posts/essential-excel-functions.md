---
title: "25 Essential Excel Functions Every User Should Know"
description: "A beginner's Excel functions list: 25 functions for totals, decisions, text, dates and lookups, with tested examples and a free practice workbook."
date: "2026-12-25"
category: "Excel"
---

Excel has hundreds of functions, and the full list is no help when you only want to know who earned a bonus or what an item costs. Most office work uses the same small group again and again.

This Excel functions list has the 25 I'd learn first. I've worked with Excel for about 20 years, and these cover totals, decisions, text, dates and lookups. Each one has an example with its result, so you can check your own answer against mine.

To follow along, download the [free practice workbook](/downloads/essential-excel-functions.xlsx). It holds the small lists used below and a reference sheet you can print. All the names and prices in it are invented. If cell addresses such as `C2:C8` are new to you, read [Excel basics](/blog/excel-basics-workbooks-worksheets-cells-ranges/) first.

**In this article**

1. [How functions work: syntax and arguments](#how-functions-work-syntax-and-arguments)
2. [Math and statistics functions](#math-and-statistics-functions)
3. [Logical functions](#logical-functions)
4. [Text functions](#text-functions)
5. [Date functions](#date-functions)
6. [Lookup functions](#lookup-functions)
7. [Quick reference table of all 25](#quick-reference-table-of-all-25)
8. [Excel functions list: FAQ](#excel-functions-list-faq)

## How functions work: syntax and arguments

Every formula starts with an equals sign. After that comes the function name, then its **arguments** in brackets, separated by commas:

```
=ROUND(12.3456,2)
```

`ROUND` is the function. The number to round is the first argument, and how many decimals to keep is the second. The answer is 12.35.

An argument can be a number, a cell (`C2`), a range (`C2:C8`), another function, or text. Text always goes inside double quotes, as in `"Bonus"`. If you forget the quotes, Excel usually shows `#NAME?`.

You don't have to remember the order of the arguments. Type `=IF(` and Excel shows a small tooltip that lists them.

![Function tooltip showing arguments while typing](/images/blog/essential-excel-functions-01.webp)

The argument in bold is the one you're typing now. Anything in square brackets is optional. Clicking an argument name in the tooltip selects that part of your formula, which helps when you're trying to find a mistake in a long one.

Two shortcuts are worth learning early:

- `Alt+=` is **AutoSum**. Select the cell under a column of numbers, press it, and Excel writes the `SUM` for you. Check the range before you press Enter, because AutoSum usually stops at the first empty cell.
- `Shift+F3` opens **Insert Function**. Type what you want to do, choose a function, and Excel gives you a separate box for each argument.

One regional difference catches people out. If your computer uses a comma as the decimal sign, Excel probably expects semicolons between arguments: `=ROUND(12,3456;2)`.

## Math and statistics functions

These examples use a small sales sheet. One amount is still the word "Pending" and another is empty, because real lists look like that.

![Small sales sheet with the results of each function](/images/blog/essential-excel-functions-02.webp)

`SUM`, `AVERAGE`, `MIN` and `MAX` all take a range:

```
=SUM(C2:C8)       5,398.50
=AVERAGE(C2:C8)   1,079.70
=MIN(C2:C8)         640.25
=MAX(C2:C8)       1,425.00
```

All four skip text and empty cells. `AVERAGE` divides by 5 here, since only five people have a number. If you typed 0 in the empty cell, it would divide by 6 and the average would fall to 899.75. So leave a cell empty when the figure isn't known, and enter 0 only when it really is zero.

The counting functions show how complete a column is:

- `=COUNT(C2:C8)` returns 5. It counts numbers only.
- `=COUNTA(C2:C8)` returns 6. It counts every cell with something in it, including "Pending".
- `=COUNTBLANK(C2:C8)` returns 1, the empty cell.

If `COUNT` is lower than `COUNTA` in a column that should be all numbers, some of the values are text. The [data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text) explains how to fix them.

`ROUND` changes the value itself. James White earns 3.5% commission on 640.25, which is 22.40875:

```
=ROUND(C6*3.5%,2)       22.41
=ROUNDUP(C6*3.5%,2)     22.41
=ROUNDDOWN(C6*3.5%,2)   22.40
```

This isn't the same as showing two decimals with a number format. A format leaves 22.40875 in the cell, so a column of such amounts can add up to slightly more or less than the figures people see. For money you're going to pay or invoice, use `ROUND`.

The second argument can be negative too. `=ROUND(AVERAGE(C2:C8),-2)` rounds the average to the nearest hundred, 1,100.

## Logical functions

`IF` asks a question and gives one answer for yes and another for no:

```
=IF(C2>=1000,"Bonus","No bonus")
```

John Smith sold 1,250.50, so he gets "Bonus". Copy the formula down and Mary Jones, with 980.00, gets "No bonus".

Now look at row 5. Linda Green's amount is the word "Pending", and the formula gives her a bonus as well. When Excel compares text with a number, the text always counts as larger. To avoid that, check that the cell holds a number first:

```
=IF(AND(ISNUMBER(C5),C5>=1000),"Bonus","No bonus")
```

Now she gets "No bonus".

`AND` is TRUE only when every test is true. `OR` is TRUE when at least one is. You'll mostly use them inside `IF`. My [Excel IF function guide](/blog/excel-if-function-guide/) covers longer tests, grades and overdue dates. Suppose employees take a training test in two parts, with the theory score in column B and the practical score in column C, and must get 60 in both:

```
=IF(AND(B2>=60,C2>=60),"Pass","Fail")
=IF(OR(B2<60,C2<60),"Retake","Done")
```

| Employee | Theory | Practical | Result | Next step |
|---|---|---|---|---|
| John Smith | 72 | 65 | Pass | Done |
| Mary Jones | 81 | 55 | Fail | Retake |
| Peter Brown | 48 | 70 | Fail | Retake |

`NOT` turns TRUE into FALSE and the other way round. In the sales sheet, this returns "Ship" because Mary is in Austin:

```
=IF(NOT(B3="Boston"),"Ship","Collect")
```

You could write `B3<>"Boston"` and get the same answer, which is why `NOT` isn't among my 25.

`IFERROR` replaces an error with something readable. To get the average order size, divide the amount by the number of orders:

```
=IFERROR(C2/D2,"No sales")
```

John's result is 125.05. Susan Clark has no amount and no orders, so the plain division would show `#DIV/0!`. With `IFERROR` the cell says "No sales".

Be careful with it, though. `IFERROR` hides every kind of error. Linda has 7 orders and an amount of "Pending", and she gets "No sales" too, which is wrong. Write the formula without `IFERROR` first, look at the errors, and add it only when you know what causes them.

## Text functions

Text functions take values apart, tidy them and join them. Product codes make good practice because the parts are always in the same place. Take `CHR-BLK-0142` in cell A2:

```
=LEFT(A2,3)     CHR
=MID(A2,5,3)    BLK
=RIGHT(A2,4)    0142
=LEN(A2)        12
```

`LEFT` and `RIGHT` need to know how many characters to take. `MID` also needs a starting position, which is 5 here because the hyphen is character 4.

![Text functions applied to a product code](/images/blog/essential-excel-functions-03.webp)

The code in row 5 ends with a space nobody can see. `LEN` gives it away: 13 characters where there should be 12. It also spoils `RIGHT`, which returns "205" and a space. `=RIGHT(TRIM(A5),4)` returns the correct 0205.

On a long list, `=IF(LEN(A5)=12,"OK","Check")` finds every code with the wrong length.

`RIGHT` always returns text, so 0142 keeps its zero. If you need a number to calculate with, wrap it in `VALUE`, and `=VALUE(RIGHT(A2,4))` gives 142.

`TRIM` removes spaces from both ends and leaves single spaces between words. `PROPER` puts a capital at the start of each word. Cell B2 has two spaces at the start, three in the middle and one at the end:

```
B2 as typed          "  office   CHAIR "
=TRIM(B2)            office CHAIR
=PROPER(TRIM(B2))    Office Chair
```

`UPPER` and `LOWER` work the same way: `=UPPER("tx")` gives TX, and `LOWER` is the one to use for email addresses.

To join text, use `CONCAT` or the `&` sign:

```
=CONCAT(LEFT(A2,3),"-",RIGHT(A2,4))          CHR-0142
=PROPER(TRIM(B2))&" ("&LEFT(A2,3)&")"        Office Chair (CHR)
```

`CONCAT` needs Excel 2019 or later. In older versions use `CONCATENATE`, or simply `&`, which works everywhere. Neither adds spaces for you, so put them in quotes where you want them.

## Date functions

Excel stores each date as a number that counts days, so you can add and subtract dates like any other value. In these examples B2 holds an invoice date, 11/18/2026.

`TODAY` returns the current date and has no arguments, but it still needs its brackets: `=TODAY()`. If payment is due 30 days after the invoice, the number of days it's late is:

```
=TODAY()-(B2+30)
```

The due date is 12/18/2026, so on December 28 this shows 10. Before the due date the result is negative. If Excel shows a date where you expect a number of days, change the cell's format to General.

`TODAY` changes every day. When you want a date that stays put, such as the day you received a payment, press `Ctrl+;` instead. `NOW` is the same as `TODAY` with the time added.

`YEAR`, `MONTH` and `DAY` take a date apart, and `DATE` puts one together:

```
=YEAR(B2)            2026
=MONTH(B2)           11
=DAY(B2)             18
=DATE(2026,11,18)    11/18/2026
```

You can combine them. `=DATE(YEAR(B2),MONTH(B2)+1,DAY(B2))` gives the same day one month later, 12/18/2026, and it moves into the next year correctly after December. Watch the end of the month, though. `=DATE(2026,2,31)` doesn't give an error. It rolls over to 03/03/2026.

`EOMONTH` is safer for month ends. Its second argument is how many months to move:

```
=EOMONTH(B2,0)       11/30/2026    end of this month
=EOMONTH(B2,1)       12/31/2026    end of next month
=EOMONTH(B2,-1)+1    11/01/2026    first day of this month
```

If you see 46356 instead of 11/30/2026, the answer is right and only the format is missing. Press `Ctrl+1` and choose **Date**. My guide to [Excel dates and times](/blog/excel-dates-and-times/) covers working days, ages and text dates.

## Lookup functions

A lookup finds a value in one list and brings back something from the same row. Say you have a price list with codes in column A, products in B and prices in C. Someone orders `LMP-WHT-0310`, and you want its price.

```
=XLOOKUP(E2,A2:A6,C2:C6,"Not found")
```

The arguments are what to find, where to look, what to return, and what to show if there's no match. The result is 42.75. With 6 in the quantity column, `=F2*G2` makes the order total 256.50.

![XLOOKUP pulling a price from a product table](/images/blog/essential-excel-functions-04.webp)

`XLOOKUP` works in Excel 2021, Excel 2024 and Microsoft 365. For anything older, use `VLOOKUP`:

```
=VLOOKUP(E2,A2:C6,3,FALSE)
```

This looks for E2 in the first column of `A2:C6` and returns the value from the third. Two things go wrong with it more than anything else:

- **The last argument.** `FALSE` asks for an exact match. If you leave it out, Excel uses an approximate match, which expects a sorted list and can return the wrong price without any warning.
- **The column number.** The 3 is typed in, so it doesn't change when someone inserts a column in the price list. `XLOOKUP` points at the price column itself, so it adjusts.

`VLOOKUP` also can't return a column to the left of the one it searches. `XLOOKUP` can, and exact match is its default. I compare them, along with `INDEX` and `MATCH`, in [VLOOKUP vs XLOOKUP vs INDEX MATCH](/blog/vlookup-vs-xlookup-vs-index-match/).

If you're going to copy either formula down, lock the ranges so they don't move: `=XLOOKUP(E2,$A$2:$A$6,$C$2:$C$6,"Not found")`. Select the range inside the formula and press `F4` to add the [dollar signs](/blog/excel-cell-references-relative-absolute-mixed/).

When a lookup can't find a code you can see in the list, look for an extra space. `LEN` and `TRIM` from the text section will find it and fix it.

## Quick reference table of all 25

The examples come from the practice workbook, so `C2` means a different cell depending on the sheet. Numbers 1 to 8 and 11 use the Sales sheet, 9 and 10 use Training, 12 to 18 use Codes, 19 to 23 use Dates, and the last two use Prices.

| No. | Function | What it does | Example | Result |
|---|---|---|---|---|
| 1 | `SUM` | Adds numbers | `=SUM(C2:C8)` | 5,398.50 |
| 2 | `AVERAGE` | Finds the mean | `=AVERAGE(C2:C8)` | 1,079.70 |
| 3 | `MIN` | Smallest number | `=MIN(C2:C8)` | 640.25 |
| 4 | `MAX` | Largest number | `=MAX(C2:C8)` | 1,425.00 |
| 5 | `ROUND` | Rounds to set decimals | `=ROUND(C6*3.5%,2)` | 22.41 |
| 6 | `COUNT` | Counts numbers | `=COUNT(C2:C8)` | 5 |
| 7 | `COUNTA` | Counts filled cells | `=COUNTA(C2:C8)` | 6 |
| 8 | `IF` | Chooses between two results | `=IF(C2>=1000,"Bonus","No bonus")` | Bonus |
| 9 | `AND` | TRUE if every test is true | `=AND(B2>=60,C2>=60)` | TRUE |
| 10 | `OR` | TRUE if any test is true | `=OR(B3<60,C3<60)` | TRUE |
| 11 | `IFERROR` | Replaces an error | `=IFERROR(C7/D7,"No sales")` | No sales |
| 12 | `LEFT` | Characters from the start | `=LEFT(A2,3)` | CHR |
| 13 | `RIGHT` | Characters from the end | `=RIGHT(A2,4)` | 0142 |
| 14 | `MID` | Characters from the middle | `=MID(A2,5,3)` | BLK |
| 15 | `LEN` | Counts characters | `=LEN(A2)` | 12 |
| 16 | `TRIM` | Removes extra spaces | `=TRIM(B2)` | office CHAIR |
| 17 | `PROPER` | Capitalises each word | `=PROPER(TRIM(B2))` | Office Chair |
| 18 | `CONCAT` | Joins text | `=CONCAT(LEFT(A2,3),"-",RIGHT(A2,4))` | CHR-0142 |
| 19 | `TODAY` | Today's date | `=TODAY()` | Today's date |
| 20 | `DATE` | Builds a date | `=DATE(2026,11,18)` | 11/18/2026 |
| 21 | `YEAR` | Year of a date | `=YEAR(B2)` | 2026 |
| 22 | `MONTH` | Month number of a date | `=MONTH(B2)` | 11 |
| 23 | `EOMONTH` | Last day of a month | `=EOMONTH(B2,0)` | 11/30/2026 |
| 24 | `VLOOKUP` | Looks up by column no. | `=VLOOKUP(E2,A2:C6,3,FALSE)` | 42.75 |
| 25 | `XLOOKUP` | Looks up in any column | `=XLOOKUP(E2,A2:A6,C2:C6)` | 42.75 |

I left out close relatives such as `COUNTBLANK`, `ROUNDUP`, `NOT`, `UPPER`, `DAY` and `NOW`. Once you know the functions in the table, those take a minute each.

You can save the same table as a picture, or print the Reference sheet from the [practice workbook](/downloads/essential-excel-functions.xlsx).

![Excel functions list: printable quick-reference table of the 25 functions](/images/blog/essential-excel-functions-05.webp)

## Excel functions list: FAQ

### What is the difference between a formula and a function?

A formula is anything that starts with an equals sign, such as `=C2*D2`. A function is a ready-made calculation you use inside a formula, such as `SUM`.

### Which Excel functions should I learn first?

Start with `SUM`, `AVERAGE`, `COUNTA` and `IF`. Add `TRIM` and a lookup next. After those six, learn the others when a job needs them.

### Why does Excel show #NAME? in my formula?

Usually the function name is misspelled or some text is missing its quotes. It also appears when your version doesn't have the function, for example `XLOOKUP` in Excel 2016.

### Why does my cell show the formula instead of the result?

The cell was formatted as Text when you typed the formula. Change the format to General, press `F2` and then Enter. If every formula on the sheet is showing, press `` Ctrl+` `` to switch that view off.

### Do these functions work in Google Sheets?

Yes, Google Sheets has functions with all 25 of these names. A few details differ: `CONCAT` there joins only two values, so use `&` or `CONCATENATE` for more.

## Start with five

Open the [practice workbook](/downloads/essential-excel-functions.xlsx), change a few amounts and watch the results move. Then choose five functions that fit your own work and use them this week on a copy of a real file. For more ideas about where they help, see [Excel in office work](/blog/excel-in-office-work/).

If you need a formula you can't get right, or a whole sheet of them, send it to me. See my [Excel formulas service](/services/#formulas), or [send me a message](/contact/) with a sample file and the result you expect.
