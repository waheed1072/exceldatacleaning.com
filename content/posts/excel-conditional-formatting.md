---
title: "Conditional Formatting in Excel: Highlight What Matters"
description: "How to colour cells and whole rows by rule in Excel, use data bars and icons that tell the truth, and keep the rules tidy, with a free practice workbook."
date: "2026-12-30"
category: "Excel"
---

You open a list of 300 tasks to find the late ones. The dates are all there, but you have to read every row. Next week you'll read them all again.

Conditional formatting in Excel does the looking for you. You write a rule once, such as "red if the due date has passed", and the colours change when the data does. The ready-made rules take a few clicks. The ones you write yourself are more useful, and they're also where most people get stuck, so I spend the most time on those.

You can try everything in the [free practice workbook](/downloads/excel-conditional-formatting.xlsx). The names and figures are invented.

**In this article**

1. [Highlight Cells rules](#highlight-cells-rules)
2. [Top/Bottom rules](#top-bottom-rules)
3. [Data bars, color scales and icon sets](#data-bars-color-scales-and-icon-sets)
4. [Formula-based rules](#formula-based-rules)
5. [Finding duplicates and blanks](#finding-duplicates-and-blanks)
6. [Managing rules](#managing-rules)
7. [Keep it fast and readable](#keep-it-fast-and-readable)
8. [Excel conditional formatting FAQ](#excel-conditional-formatting-faq)

## Highlight Cells rules

These are the quickest rules to set up. Select the cells first, then go to **Home > Conditional Formatting > Highlight Cells Rules**.

![Excel Conditional Formatting menu](/images/blog/excel-conditional-formatting-01.webp)

Say column D holds the sales of ten people and you want to see who sold more than 45,000:

1. Select `D2:D11`, without the header.
2. Choose **Greater Than**.
3. Type 45000, pick a colour and click **OK**.

Four people are highlighted. Susan Clark sold exactly 45,000 and isn't one of them, because **Greater Than** leaves out the limit itself. **Between** includes both limits: with 40,000 and 50,000 it marks John, Susan and Emma.

You can click a cell instead of typing the number. If the limit is in K1, the box shows `=$K$1`, and changing K1 changes the colours. That's better than a number hidden inside a rule.

**Text that Contains** looks for a word anywhere in the cell, so "east" marks both Northeast and Southeast. It ignores upper and lower case.

**A Date Occurring** has a fixed list, including Yesterday, Today, In the last 7 days, This week and Next month. It moves with the calendar. It has no "overdue" option, though, and for that you need a formula.

## Top/Bottom rules

**Top/Bottom Rules** compare each value with the rest of the selection. You don't need to know the limit in advance.

Select `D2:D11` again, choose **Top 10 Items** and change the 10 to 3. Mary (61,750), Karen (57,100) and Linda (52,300) are coloured. The 10 in the menu is only a starting value. If two people tie for third place, both are marked.

**Top 10%** counts items, too. In a list of ten people it marks one person, the top tenth of the list. It has nothing to do with 10% of the total sales.

**Above Average** works out the average for you. Here it's 42,835, and six people are above it. An average can mislead when one value is much bigger than the others, so look at the numbers before you praise or blame anyone by colour.

These rules read the whole selection as one group. If you select sales and targets together, Excel ranks them all in one list. Apply the rule to one column at a time.

## Data bars, color scales and icon sets

The rules so far say yes or no. These three show how big a value is compared with the others.

![Data bars and icon sets on a sales table](/images/blog/excel-conditional-formatting-02.webp)

### Data bars

Select the numbers and choose **Data Bars**. The largest value gets the longest bar.

A bar chart is only fair if the bars start at zero, and the same goes here. To be sure, open **Conditional Formatting > Manage Rules**, select the rule and click **Edit Rule**. Set **Minimum** to **Number** and 0. You can set the maximum as well, which helps when two tables should use the same scale.

In the same window, **Show Bar Only** hides the numbers. I'd keep the numbers in one column and put the bars in the next. Enter `=D2` in F2, copy it down, and apply the bars to column F with that box ticked.

### Color scales

A color scale shades each cell between two or three colours. It's good for a grid, such as sales by month and region, where you want to spot the busy and quiet areas. For a single column, data bars are easier to compare.

### Icon sets

Icons need a careful look, because the default limits may not mean what you think. Column E holds sales divided by target. If you apply the three traffic lights and stop there, Susan gets yellow at 100%, although she met her target. James gets yellow too, at 83.6%.

By default Excel splits the range from the lowest to the highest value at 33 and 67 percent. In this list, that puts the green limit at about 103%. To use your own limits:

1. Go to **Manage Rules > Edit Rule**.
2. Change **Type** from Percent to **Number** for both icons.
3. Enter 1 for green and 0.9 for yellow, both with `>=`.

Now green means the target was met, yellow means 90% or more, and red means less. Enter 0.9 and not 90, because 90% is stored as 0.9.

## Formula-based rules

A built-in rule colours the cell it tests. With a formula, one cell can decide the colour of a whole row.

The task list has the task in A, the owner in B, the due date in C and the status in D. Today's date is in G2. It's typed as 12/30/2026 in the workbook so your results match mine. In your own file, enter `=TODAY()`.

![Whole-row highlight with a formula rule](/images/blog/excel-conditional-formatting-03.webp)

### Highlight the whole row

To turn overdue tasks red:

1. Select `A2:D9`, starting from A2.
2. Choose **Conditional Formatting > New Rule > Use a formula to determine which cells to format**.
3. Enter the formula below.
4. Click **Format**, choose a fill and click **OK** twice.

```
=AND($C2<>"",$C2<$G$2,$D2<>"Done")
```

It turns rows 3 and 4 red. The formula has to give TRUE or FALSE, so you don't need `IF`. You write it for the first row of the selection, and Excel adjusts it for the others, as if you had copied it down.

The three tests all matter. Without `$D2<>"Done"`, the price list that has already gone out would turn red. Without `$C2<>""`, so would the trade show, because an empty date counts as 0, which is earlier than today.

### Where to put the $ signs

This is what usually goes wrong. Here are three ways to write a rule for finished tasks, all applied to `A2:D9`:

| Formula | What gets coloured |
|---|---|
| `=$D2="Done"` | All of row 2, which is right |
| `=D2="Done"` | Only cell A2 |
| `=$D$2="Done"` | The whole list |

With `$D2`, the column is locked and the row moves, so every cell in a row looks at its own status. With plain `D2`, cell B2 looks at E2, C2 looks at F2, and so on. With `$D$2`, every cell looks at the same one. My guide to [mixed references](/blog/excel-cell-references-relative-absolute-mixed/#mixed-references) goes through this step by step.

If the colours appear one row too high or too low, the formula was written for a different row from the one where your selection starts. Edit the rule and check its first row against **Applies to**.

One small annoyance: when you press an arrow key in the formula box, Excel inserts a cell address. Press `F2` first and the arrows move the cursor instead.

### Due in the next 7 days

This one gets an amber fill:

```
=AND($C2>=$G$2,$C2<=$G$2+7,$D2<>"Done")
```

It marks the stock count, due today, and the budget, due on 01/04/2027. To give yourself two weeks, change the 7 to 14.

### Weekends

`WEEKDAY` with 2 as its second argument numbers the days from Monday (1) to Sunday (7). Select only `C2:C9` for this rule:

```
=AND($C2<>"",WEEKDAY($C2,2)>5)
```

It finds 01/09/2027, a Saturday, and 01/17/2027, a Sunday. The blank test is needed here as well. Without it, the empty date in row 8 is coloured, because Excel treats day 0 as a Saturday.

I used row colours like these in a [loan tracker template](/projects/loan-tracker-template-with-automatic-interest-due-dates-and-penalties/). A row turns green when the loan was paid on time, amber when it was paid late, and red while it's unpaid.

## Finding duplicates and blanks

The Invoices sheet in the workbook has a repeated invoice number, two missing customers and an amount that shows an error.

### Duplicates

**Highlight Cells Rules > Duplicate Values** colours every copy, including the first. To mark only the second and later copies, use a formula on `A2:A7`:

```
=COUNTIF($A$2:$A2,$A2)>1
```

INV-702 in row 5 is coloured and the original in row 3 isn't. The range starts at a locked `$A$2` and grows row by row. For rows that match in several columns, and for deleting them safely, see my guide to [removing duplicates in Excel](/blog/remove-duplicates-in-excel/#method-2-highlight-duplicates-with-conditional-formatting).

### Blanks

Two customers are missing, in B4 and B6. B4 is empty, and B6 has a space in it. These two rules don't give the same result:

| Rule for B2:B7 | B4 (empty) | B6 (a space) |
|---|---|---|
| `=ISBLANK(B2)` | Coloured | Missed |
| `=LEN(TRIM(B2))=0` | Coloured | Coloured |

`ISBLANK` also misses a cell whose formula returns `""`. I'd use the second one for checking a list, since a space is as useless as an empty cell.

### Errors

To find errors in the Amount column, select `E2:E7` and enter:

```
=ISERROR(E2)
```

It marks the `#VALUE!` in row 7, where someone typed "n/a" as the quantity. Use `ISNA` if you only want `#N/A`, which is handy for lookups that found nothing.

## Managing rules

After a while a sheet collects rules, and some of them disagree. **Home > Conditional Formatting > Manage Rules** shows them all. It opens with only the rules for the cells you've selected, so change the box at the top to **This Worksheet**.

![Conditional Formatting Rules Manager in Excel](/images/blog/excel-conditional-formatting-04.webp)

### Order

Excel reads the list from top to bottom. When two rules want to set the same thing, such as the fill, the higher one wins. When they set different things, both apply, so a cell can get a red fill from one rule and bold text from another. New rules go to the top. Use the arrows to move them.

### Stop If True

The Rule Order sheet uses this to keep the formulas short:

1. `=$D2="Done"` gives grey text, with **Stop If True** ticked.
2. `=AND($C2<>"",$C2<$G$2)` gives a red fill.
3. `=AND($C2<>"",$C2<=$G$2+7)` gives an amber fill.

Rules 2 and 3 no longer mention "Done". A finished task matches rule 1, and Excel doesn't look any further. If you remove the tick, the price list gets grey text on a red fill.

Overdue tasks also match rule 3, but red is higher in the list, so red wins.

You can't tick **Stop If True** for data bars, color scales or icon sets. You can put another rule above them, though. To hide the green lights and leave only yellow and red, add a "greater than or equal to 1" rule with no format, move it above the icon set and tick **Stop If True**.

### Applies to

This is the range each rule covers. You can edit it here, so there's no need to delete a rule and start again when the list grows.

Look at it whenever a sheet starts behaving strangely. Copying and pasting cells brings their rules along, and [Microsoft notes](https://support.microsoft.com/en-us/excel/use-conditional-formatting-to-highlight-information-in-excel) that pasting creates a new rule for the destination cells. After a few months you may find the same rule many times, each for a few rows. Delete the copies, keep one, and give it the full range. To avoid the problem, paste with **Paste Special > Values**.

If your list is an [Excel table](/blog/excel-tables-guide/), a rule that covers the whole column normally grows with it when you add rows.

## Keep it fast and readable

Every conditional formatting formula on the screen is worked out again [each time Excel calculates](https://learn.microsoft.com/en-us/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions) and when the display refreshes. A few rules won't be noticed. Thousands of `COUNTIF` formulas on a long list will, and scrolling starts to feel heavy.

- Apply rules to the rows you use, or to a table, and avoid whole columns such as `$A:$D`. A rule like `=$C1<$G$2` on whole columns also colours the empty rows.
- Put `=TODAY()` in one cell and refer to it.
- For a slow test, use a helper column. Work out "Overdue" once per row, then let the rule check that word.

I needed a helper column in a [stock price sheet](/projects/closing-stock-price-analysis-with-moving-averages-and-colour-signals/), for a different reason. The client's rule said a price couldn't turn green if the previous day was red. A formula can't read a colour made by a rule, so a column marks each day as "Red" or "Not Red" and the green rule reads that.

For the reader, fewer colours work better. Red, amber and green are widely understood, but some people can't tell red from green, and a black-and-white printout has neither. Keep a word next to the colour, such as a Status column, and add a short key if the meaning isn't obvious.

I'd also leave the normal rows plain. If everything is coloured, nothing stands out.

## Excel conditional formatting FAQ

### Why is my conditional formatting not working?

Check four things: the numbers or dates may be stored as text, the `$` signs may be in the wrong place, the formula may start on a different row from the selection, or a higher rule may be winning. Copy the formula into spare cells beside the data. You'll see TRUE or FALSE for each row.

### Can a rule use a cell on another sheet?

Yes, in Excel 2010 and later. For example, `=$C2<Settings!$B$1` works. It can't refer to another workbook.

### Can I filter or count cells by their colour?

You can filter and sort by colour, including colours that come from a rule. Ordinary functions can't count them, so count the condition instead. This gives 2 overdue tasks:

```
=COUNTIFS(C2:C9,"<"&G2,D2:D9,"<>Done")
```

### How do I copy conditional formatting to other cells?

Use Format Painter, or **Paste Special > Formats**. Both copy the ordinary formatting too. If the new cells are part of the same list, it's tidier to extend **Applies to**.

### How do I remove conditional formatting?

Choose **Conditional Formatting > Clear Rules**, then the selected cells or the entire sheet. Clearing the whole sheet removes every rule on it, so check the Rules Manager first.

## Start with one question

Pick one thing you look for by eye every week, such as late payments or missing phone numbers, and write a single rule for it. Test the formula in spare cells before you turn it into a rule. The [practice workbook](/downloads/excel-conditional-formatting.xlsx) lists every rule from this article on its last sheet, ready to copy.

If you'd like a report that shows what needs attention as soon as you open it, I can build one for you. See my [Excel dashboard service](/services/#dashboards), or [send me a message](/contact/) with a sample file and tell me what you check by hand.
