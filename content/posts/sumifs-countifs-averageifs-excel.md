---
title: "SUMIFS, COUNTIFS and AVERAGEIFS: Conditional Totals in Excel"
description: "How to total, count and average only the rows you want in Excel, by region, date or several conditions at once, with a free practice workbook."
date: "2026-12-28"
category: "Excel"
---

You have a long list of orders, and someone asks for the East region's sales in January. You could filter the list and read the total from the status bar. Then they ask for February, and for West, and you start again.

`SUMIFS` in Excel answers that kind of question with one formula: add up this column, but only the rows that meet these conditions. `COUNTIFS` counts the rows and `AVERAGEIFS` averages them. Once you can write one, the others are easy.

All the examples use the same list of 16 orders, which is in the [free practice workbook](/downloads/sumifs-countifs-averageifs-excel.xlsx) with the formulas in place. The names, orders and prices are invented.

**In this article**

1. [SUMIF vs SUMIFS](#sumif-vs-sumifs)
2. [Multiple criteria](#multiple-criteria)
3. [Criteria operators and wildcards](#criteria-operators-and-wildcards)
4. [Totals between two dates](#totals-between-two-dates)
5. [COUNTIFS for checks and duplicates](#countifs-for-checks-and-duplicates)
6. [AVERAGEIFS, MAXIFS and MINIFS](#averageifs-maxifs-and-minifs)
7. [OR logic with SUMPRODUCT](#or-logic-with-sumproduct)
8. [Build a summary report](#build-a-summary-report)
9. [SUMIFS in Excel: FAQ](#sumifs-in-excel-faq)

## SUMIF vs SUMIFS

Excel has two functions for this. `SUMIF` is the older one and takes a single condition. `SUMIFS`, available since Excel 2007, takes up to 127. In the order list, regions are in column C and amounts in column G. Both of these return the East total, 4,672.00:

```
=SUMIF(C2:C17,"East",G2:G17)
=SUMIFS(G2:G17,C2:C17,"East")
```

Look at the order of the arguments. `SUMIF` puts the column to add at the end. `SUMIFS` puts it first, because the list of conditions after it can be any length.

To get a total for every region, type the region names in I13:I15 and point the condition at the cell:

```
=SUMIFS($G$2:$G$17,$C$2:$C$17,I13)
```

![SUMIFS Excel example: sales table with a SUMIFS total by region](/images/blog/sumifs-countifs-averageifs-excel-01.webp)

The dollar signs keep the two ranges still when you copy the formula down. If they're new to you, see [relative and absolute references](/blog/excel-cell-references-relative-absolute-mixed/).

I'd use `SUMIFS` every time, even for one condition. You only have to remember one argument order, and you can add a second condition later without rewriting anything.

It's also stricter, which is a good thing. Here the last range starts one row too high:

```
=SUMIF(C2:C17,"East",G1:G16)     4,457.00
```

That total is wrong, and Excel doesn't tell you. `SUMIF` pairs each region with the amount one row above it. If you make `SUMIFS` ranges different sizes, you get `#VALUE!` and know you have to fix something. Ranges of the same size that start on different rows still get past it, so check the row numbers in both functions.

## Multiple criteria

After the sum range, conditions come in pairs: a column, then what to look for in it. A row must meet all of them to be included. This adds John Smith's office chair sales in the East:

```
=SUMIFS(G2:G17,C2:C17,"East",D2:D17,"Office Chair",E2:E17,"John Smith")
```

Two orders match, 1001 and 1008, so the result is 1,134 + 567 = 1,701.00.

Typing the conditions into the formula is fine for a quick answer. For anything you'll use again, put them in cells. With the region in J2, the product in J3 and the salesperson in J4:

```
=SUMIFS($G$2:$G$17,$C$2:$C$17,$J$2,$D$2:$D$17,$J$3,$E$2:$E$17,$J$4)
```

Now anyone can change the question without opening the formula.

There's one problem. If you clear J4, hoping to see all salespeople, the total drops to 0. An empty criteria cell is treated as the number 0, and no salesperson is called 0. Swap the empty cell for an asterisk, which matches any text:

```
=SUMIFS(G2:G17,C2:C17,J2,D2:D17,J3,E2:E17,IF(J4="","*",J4))
```

With J4 empty this returns 2,646.00, the East's chair sales for everyone. The asterisk only matches cells that contain text, though. Order 1009 has no salesperson, so this formula will never include it.

## Criteria operators and wildcards

A condition doesn't have to be an exact match. You can put a comparison sign in front of the value, or use wildcards for part of a word.

![Cheat table of criteria examples](/images/blog/sumifs-countifs-averageifs-excel-02.webp)

The sign and the value go inside the same quotes: `">1000"`. When the value is in a cell, only the sign stays in quotes and `&` joins the two:

```
=COUNTIFS(G2:G17,">="&J9)     9
=COUNTIFS(G2:G17,">=J9")      0
```

J9 holds 500, and nine orders are at least that big. The second formula compares each cell with the letters "J9", not with 500. It finds nothing, and it gives you 0 instead of an error. If a formula like this returns 0 when it shouldn't, check the quotes first.

For a range of values, use the same column twice:

```
=SUMIFS(G2:G17,G2:G17,">=500",G2:G17,"<=1000")     4,387.00
```

There are two wildcards. `*` stands for any number of characters, including none, and `?` stands for exactly one. So `"Desk*"` finds the four desk lamp orders, and `"*desk*"` finds the standing desks too. `"Desk Lamp ?"` finds sizes S and L but not XL, which has one letter too many.

They work with a cell as well. With the word `lamp` in J10, this adds every lamp sale:

```
=SUMIFS(G2:G17,D2:D17,"*"&J10&"*")     1,618.00
```

To find a real asterisk or question mark, type a tilde before it: `"~*"`. Wildcards work on text only, so `"10*"` won't find order numbers stored as numbers.

Upper and lower case make no difference, but extra spaces do. `East` with a space at the end isn't `East`, and its sales go missing from the total. If a result looks low, clean the column with `TRIM` first, as shown in my guide to [Excel text functions](/blog/excel-text-functions-clean-data/).

## Totals between two dates

To sum between dates, give the date column two conditions, one for the start and one for the end. The start date is in J6 (01/01/2026) and the end date in J7 (01/31/2026). The obvious formula is this:

```
=SUMIFS(G2:G17,B2:B17,">="&J6,B2:B17,"<="&J7)       3,563.00
```

It looks right, but January sales are really 4,508.00. Order 1006 was exported with a time, 01/31/2026 15:20. Excel stores a time as part of a day, so that order is later than 01/31/2026, which means midnight at the start of the day. The date format hides the time, so you may not see it.

Ask for everything before the next day instead:

```
=SUMIFS(G2:G17,B2:B17,">="&J6,B2:B17,"<"&J7+1)      4,508.00
```

This works with or without times, so use it for every date total.

![Date range total using start and end cells](/images/blog/sumifs-countifs-averageifs-excel-03.webp)

You can also let Excel work out the dates. `EOMONTH` returns the last day of a month, so `EOMONTH(J8,-1)+1` is the first day of the month in J8. With 02/17/2026 in J8, these give the month to date, the whole month and the year to date:

```
=SUMIFS(G2:G17,B2:B17,">="&EOMONTH(J8,-1)+1,B2:B17,"<"&J8+1)               2,536.00
=SUMIFS(G2:G17,B2:B17,">="&EOMONTH(J8,-1)+1,B2:B17,"<"&EOMONTH(J8,0)+1)    3,266.00
=SUMIFS(G2:G17,B2:B17,">="&DATE(YEAR(J8),1,1),B2:B17,"<"&J8+1)             7,044.00
```

Put `=TODAY()` in J8 and the figures stay current.

If a date total comes back as 0, the dates may be text. `=ISNUMBER(B2)` returns FALSE for a text date, and the [data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text) shows how to convert them.

## COUNTIFS for checks and duplicates

`COUNTIFS` takes the same pairs, without a sum range:

```
=COUNTIFS(C2:C17,"East")                      7
=COUNTIFS(C2:C17,"East",G2:G17,">500")        5
```

It's also a quick way to check a list before you trust the totals. Two empty quotes count the blanks, and the same condition in `SUMIFS` shows how much money is attached to them:

```
=COUNTIFS(E2:E17,"")           1
=SUMIFS(G2:G17,E2:E17,"")      1,275.00
```

So a report by salesperson would be 1,275.00 short, and now you know why.

To find repeated order numbers, count how often each one appears. Put this in H2 and copy it down:

```
=COUNTIFS($A$2:$A$17,A2)>1
```

It shows TRUE for both rows with order 1012. They have different dates, regions and products, so this looks like a typing mistake in the number, not a repeated order. Deleting one would lose a real sale. To test for a true repeat, add a pair for each column that has to match:

```
=COUNTIFS($A$2:$A$17,A2,$B$2:$B$17,B2,$G$2:$G$17,G2)>1
```

This returns FALSE for every row in the list. My guide to [removing duplicates](/blog/remove-duplicates-in-excel/#method-3-flag-duplicates-with-countifs) covers how to mark only the second copy, and what goes wrong with very long numbers.

## AVERAGEIFS, MAXIFS and MINIFS

These follow the same pattern as `SUMIFS`: the column to work on first, then the pairs. For the East:

```
=AVERAGEIFS(G2:G17,C2:C17,"East")     667.43
=MAXIFS(G2:G17,C2:C17,"East")       1,134.00
=MINIFS(G2:G17,C2:C17,"East")         272.00
```

Here are all three regions side by side:

| Region | Average order | Largest | Smallest |
|---|---|---|---|
| East | 667.43 | 1,134.00 | 272.00 |
| North | 583.25 | 756.00 | 422.00 |
| West | 797.60 | 1,512.00 | 378.00 |

East has the highest total sales, but its average order is smaller than West's.

`MAXIFS` works on dates too. `=MAXIFS(B2:B17,E2:E17,"John Smith")` returns 03/30/2026, the date of his latest order. If you see a number such as 46111, format the cell as a date.

`AVERAGEIFS` has been in Excel since 2007, but `MAXIFS` and `MINIFS` need Excel 2019 or later. In older versions, use `MAX` with `IF` and press `Ctrl+Shift+Enter` instead of Enter:

```
=MAX(IF(C2:C17="East",G2:G17))     1,134.00
=MIN(IF(C2:C17="East",G2:G17))       272.00
```

They also behave differently when nothing matches. `AVERAGEIFS` gives `#DIV/0!`, which you can replace with a message:

```
=IFERROR(AVERAGEIFS(G2:G17,C2:C17,"South"),"No orders")
```

`MAXIFS` and `MINIFS` return 0, and that's easy to mistake for a real result.

## OR logic with SUMPRODUCT

The conditions in `SUMIFS` are always joined by "and". For "East or West", you can add two formulas together, or list the values in curly braces:

```
=SUM(SUMIFS(G2:G17,C2:C17,{"East","West"}))     8,660.00
```

`SUMIFS` works out one total for each name and `SUM` adds them. That's fine when both values are in the same column, because an order can't be in two regions.

It goes wrong when the conditions are in different columns. Say you want orders that are from the East or for an office chair:

```
=SUMIFS(G2:G17,C2:C17,"East")+SUMIFS(G2:G17,D2:D17,"Office Chair")     9,964.00
```

The three office chair orders from the East are counted twice. `SUMPRODUCT` can test both conditions on each row and count the row once:

```
=SUMPRODUCT(--((C2:C17="East")+(D2:D17="Office Chair")>0),G2:G17)      7,318.00
```

For each row, the plus sign adds the two tests, so the answer is 0, 1 or 2. `>0` turns that into yes or no, and the two minus signs turn yes or no into 1 or 0. Excel then multiplies by the amount and adds up. The difference between the two results is 2,646.00, exactly the East's chair orders.

For "and", multiply the tests instead of adding them.

`SUMPRODUCT` is also the way to get a weighted average. Suppose you buy the same item from three suppliers:

| | A | B | C |
|---|---|---|---|
| 1 | Supplier | Units | Unit price |
| 2 | Harbor Supply | 100 | 4.20 |
| 3 | Northline Paper | 500 | 3.80 |
| 4 | Oak & Pine Co | 50 | 5.10 |

```
=AVERAGE(C2:C4)                           4.37
=SUMPRODUCT(B2:B4,C2:C4)/SUM(B2:B4)       3.96
```

You paid 3.96 per unit on average, because most of the units came from the cheapest supplier.

Keep `SUMPRODUCT` ranges to the rows you need. It works through every cell you give it, so whole columns such as `C:C` can make a file slow. `SUMIFS` handles whole columns well.

## Build a summary report

Now put it together: a report with months down the side and regions across the top, on its own sheet.

![Finished summary report built from conditional formulas](/images/blog/sumifs-countifs-averageifs-excel-04.webp)

1. Type the first day of the first month, 01/01/2026, in B1.
2. In A4 enter `=B1`. In A5 enter `=EOMONTH(A4,0)+1` and copy it to A6. Format all three as `mmm yyyy`.
3. Type East, North and West in B3:D3, spelled as they are in the data.
4. Enter this in B4, then copy it across to D4 and down to row 6:

```
=SUMIFS(Sales!$G$2:$G$17,Sales!$C$2:$C$17,B$3,
 Sales!$B$2:$B$17,">="&$A4,Sales!$B$2:$B$17,"<"&EOMONTH($A4,0)+1)
```

`B$3` always reads the region from row 3, and `$A4` always reads the month from column A. That's why one formula fills the whole block.

5. In F4, count the orders for the month:

```
=COUNTIFS(Sales!$B$2:$B$17,">="&$A4,Sales!$B$2:$B$17,"<"&EOMONTH($A4,0)+1)
```

6. Add the totals with `SUM`. For the average order, use `=IF(F4=0,"",E4/F4)`, which stays empty in a month with no orders.

Then add a check. Compare the report total with the sum of the whole list:

```
=ROUND(SUM(Sales!$G$2:$G$17)-E7,2)
```

It should be 0.00. If someone adds a South region, or types "Esat", those sales won't be in any column and the check shows how much is missing. It also stops being zero when the list has orders outside your three months, so read it with the dates in mind.

For the next quarter, change B1. If you'll keep adding orders, select the list and press `Ctrl+T` to make it an [Excel table](/blog/excel-tables-guide/) before you write the formulas, so the ranges grow with it.

I built the monthly page of a [health performance dashboard](/projects/health-performance-dashboard-with-monthly-kpis-and-charts/) this way. `AVERAGEIFS`, `COUNTIFS` and `SUMIFS` read the client's daily tracker, and each month fills in when there are entries for it.

A [pivot table](/blog/pivot-tables-for-beginners/) gives you the same numbers faster. Formulas are better when the layout has to stay the same every month, or when the figures feed other cells.

## SUMIFS in Excel: FAQ

### Why does my SUMIFS return 0?

Usually nothing matched. Look for extra spaces, dates or amounts stored as text, and a cell address inside the quotes, such as `">J9"`. To find the cause, remove the conditions one pair at a time until a total appears.

### Why does SUMIFS return #VALUE!?

Either the ranges are different sizes or the formula reads a workbook that is closed. Microsoft lists both causes on its [SUMIFS error page](https://support.microsoft.com/en-us/excel/how-to-correct-a-value-error-in-the-sumif-sumifs-function). Open the other file, or copy its data into yours.

### Can SUMIFS add up several columns at once?

No. The sum range and the criteria ranges must have the same shape. Add one `SUMIFS` for each column, or use `=SUMPRODUCT((C2:C17="East")*F2:G17)`, which accepts a block of columns if every cell in it is a number.

### What is the difference between COUNTIF and COUNTIFS?

`COUNTIF` takes one condition and `COUNTIFS` takes several. With one condition they give the same answer.

### Should I use SUMIFS or a lookup?

Use `SUMIFS` when several rows may match and you want their total. Use a lookup to bring back one value, or any text. I compare the options in [VLOOKUP vs XLOOKUP vs INDEX MATCH](/blog/vlookup-vs-xlookup-vs-index-match/).

## Try it on your own list

Pick a report you make by filtering and copying totals. Work on a copy, put the conditions in cells and write one `SUMIFS`. Before you use it, compare the answer with the filtered total you already trust. If you need to brush up on the basic functions first, start with [25 essential Excel functions](/blog/essential-excel-functions/).

If you have a large list and need the summary built for you, see my [Excel data analysis service](/services/#data-analysis), or [send me a message](/contact/) with a sample file and the questions you want it to answer.
