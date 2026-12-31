---
title: "Sorting and Filtering in Excel: Custom Sort, Advanced Filter and the FILTER Function"
description: "How to sort by several columns, filter in Excel by text, number or date, use Advanced Filter, and build live lists with FILTER. Includes a free practice workbook."
date: "2026-12-31"
category: "Excel"
---

Your manager wants the East region's open orders, biggest first. You have a list of every order from every region. Scrolling and copying rows would work, but you'd miss one sooner or later, and you'd have to start again when the list changes.

There are several ways to sort and filter in Excel, and they suit different jobs. The filter buttons are fine for a quick look. Advanced Filter handles conditions the buttons can't. The `FILTER` function gives you a list that keeps itself up to date.

The examples use twelve orders from the [free practice workbook](/downloads/excel-sorting-filtering.xlsx). They add up to 14,021.25, and all the names are invented.

**In this article**

1. [Multi-level sorting](#multi-level-sorting)
2. [Custom lists and sorting by colour](#custom-lists-and-sorting-by-colour)
3. [AutoFilter](#autofilter)
4. [Advanced Filter](#advanced-filter)
5. [FILTER, SORT and SORTBY functions](#filter-sort-and-sortby-functions)
6. [Totals of visible rows only](#totals-of-visible-rows-only)
7. [Sort and filter in Excel: FAQ](#sort-and-filter-in-excel-faq)

## Multi-level sorting

The **A to Z** button sorts by one column. To keep each region together and put its largest orders first, you need two levels.

1. Click any cell in the list and choose **Data > Sort**.
2. Check that **My data has headers** is ticked.
3. In the first row, choose Region, Cell Values, **A to Z**.
4. Click **Add Level** and choose Amount, Cell Values, **Largest to Smallest**.
5. Click **OK**.

![Sort dialog with two levels](/images/blog/excel-sorting-filtering-01.webp)

East now comes first, starting with ORD-2009 at 2,450.00. The top level wins, and the second one only decides the order inside each region. Swap them and you get a list sorted by amount, because no two amounts are the same and the region never gets a say.

Before you sort, look for three things:

- **Blank rows and columns.** Excel guesses where the list ends, and a completely empty column can leave half of each record behind. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/#remove-blank-rows-and-columns-safely) shows how to remove them.
- **A sort warning.** If you select one column and Excel asks, choose **Expand the selection**. If you continue with only that column, amounts end up next to the wrong customers.
- **Hidden rows.** Excel [doesn't move hidden rows or columns](https://support.microsoft.com/en-us/excel/sort-data-in-a-range-or-table-in-excel) when it sorts, so unhide them first.

If you may need the original order again, add a column numbered 1, 2, 3 before you start. `Ctrl+Z` won't help after you've closed the file.

### Sort left to right

Sometimes the columns are in the wrong order. On the Months sheet they run Mar, Jan, Apr, Feb.

Select `B1:E4`, leaving out the region names in column A. Open **Data > Sort**, click **Options** and choose **Sort left to right**. Then sort by **Row 1**, and under **Order** pick **Custom List** and the list that starts Jan, Feb, Mar. The amounts move with their months, so January for East is still 2,170.50.

This doesn't work in an Excel table. Convert the table to a range first, or move the columns by hand.

## Custom lists and sorting by colour

Sort the Priority column from A to Z and you get High, Low, Medium. That's correct alphabetically and no use to anyone. Month names have the same problem, with April first.

Excel already knows the days and months, both short (Jan) and full (January). For your own order, add a list:

1. Open **Data > Sort** and choose Priority as the column.
2. Under **Order**, choose **Custom List**.
3. With **NEW LIST** selected, type High, Medium and Low on separate lines.
4. Click **Add**, then **OK**.
5. Add a second level for Amount, largest to smallest, and click **OK**.

The five High orders come first, from 2,450.00 down to 990.00, and ORD-2006, a Low order for 310.75, is last. Excel keeps the list on your computer, so you can use it in other workbooks. You can edit it later in **File > Options > Advanced > Edit Custom Lists**.

A custom list has to match the cells. "Med" isn't in it, so those rows go to the bottom, after Low.

### Sort by colour

Two amounts in the workbook are yellow, for orders somebody wanted to check. To bring them to the top, open **Data > Sort**, choose Amount, change **Sort On** to **Cell Color**, pick yellow and leave **On Top** selected. Each colour needs its own level, because Excel has no default order for colours.

Colours from [conditional formatting](/blog/excel-conditional-formatting/) work too. For colours that people add by hand, I'd rather have a column called Check with "Yes" in it. You can count that, and everyone knows what it means.

## AutoFilter

Click in the list and press `Ctrl+Shift+L`. An arrow appears in every header. The same shortcut removes the arrows and shows all the rows again. If your list is an [Excel table](/blog/excel-tables-guide/), it already has them.

Click the arrow on Region, clear **(Select All)**, tick East and click **OK**. Five orders remain. The others are hidden, not deleted, and the row numbers turn blue to remind you. Now filter Status to Open and you have three orders. Each filter works on what the others have left.

The arrow also has a menu that depends on what's in the column:

| Column | Menu | Example | Result |
|---|---|---|---|
| Text | Text Filters | Customer **begins with** J | 3 orders |
| Numbers | Number Filters | Amount **greater than** 1000 | 6 orders |
| Numbers | Number Filters | Amount **above average** | 5 orders |
| Dates | Date Filters | **Between** 02/01/2026 and 03/31/2026 | 7 orders |

![Filter in Excel: drop-down with date filters](/images/blog/excel-sorting-filtering-02.webp)

In the tick list, dates are grouped by year and month, so you can tick March without finding each day. If a date sits on its own at the bottom of the list, outside the years, it's probably text. My guide to [Excel dates and times](/blog/excel-dates-and-times/) explains how to fix that.

If the dates also have times, **Between** with 03/31/2026 leaves out anything after midnight on that day. Use **before** 04/01/2026 for the end.

### The search box

Type `john` in the search box on Customer and only John Smith is listed. Click **OK** to see his two orders. To add another customer, open the arrow again, search for `linda`, and tick **Add current selection to filter** before you click **OK**. Without that tick, the second search replaces the first.

The tick list stops at 10,000 different values. On a very long column, use the search box or a text filter instead of looking for the name in the list.

### Clear or refresh a filter

To clear one column, open its arrow and choose **Clear Filter From**. **Data > Clear** clears them all and keeps the arrows.

A filter doesn't refresh itself. If you change an order from Open to Shipped, it stays on the screen until you choose **Data > Reapply** or press `Ctrl+Alt+L`.

## Advanced Filter

The filter buttons can't do "East orders over 1,000, or any High priority order from South". Each column has its own filter, and a row has to pass all of them. Advanced Filter reads the conditions from cells, so it can do both. It's in every version of Excel.

On the Advanced sheet, the headers are repeated in row 1, the conditions are in rows 2 and 3, and the list starts in row 5:

| | Region | Priority | Amount |
|---|---|---|---|
| Row 2 | East | | >1000 |
| Row 3 | South | High | |

Conditions in the same row must all be true. A new row means "or".

1. Click in the list and choose **Data > Advanced**.
2. Choose **Copy to another location**.
3. Set the list range to `$A$5:$G$17` and the criteria range to `$A$1:$G$3`.
4. Set **Copy to** to `$I$5:$K$5` and click **OK**.

![Advanced Filter dialog and criteria range](/images/blog/excel-sorting-filtering-03.webp)

You get four orders with a total of 6,920.00. Only three columns are copied, because I5:K5 already holds the headers Order, Customer and Amount. Type the headers you want, in any order, and Excel fills in those.

A few rules catch people out:

- **Don't include an empty row in the criteria range.** An empty row has no conditions, so every order passes.
- **Leave a blank row** between the criteria and the list.
- **Text means "begins with".** `East` would also find "East Coast". For an exact match, type `="=East"`.
- **For a range of values, use the header twice.** Two Amount columns with `>=500` and `<=1000` in the same row find four orders.

You can also use a formula. Put it under a heading that isn't one of your column names, such as "Above average", and point it at the first row of data:

```
=G6>AVERAGE($G$6:$G$17)
```

G6 has no `$` signs, so Excel can test each row. The average range is fixed. Set the criteria range to only this heading and its formula, and five orders pass.

### Unique records

Tick **Unique records only** to leave out repeats. With `$D$5:$D$17` as the list range and an empty criteria box, it copies East, West and South once each. To delete repeats instead, see [how to remove duplicates in Excel](/blog/remove-duplicates-in-excel/).

To send the result to another sheet, start from *that* sheet and then select the list. The copy doesn't change when the orders do, so run the filter again each time.

## FILTER, SORT and SORTBY functions

These three need Excel 2021, Excel 2024 or Microsoft 365. You write one formula, and the result fills as many cells as it needs. When an order changes, so does the list.

On the Live Lists sheet, B1 holds a region and A5 holds this:

```
=FILTER(Orders!A2:G13,Orders!D2:D13=B1,"No orders")
```

![FILTER spilling matching rows](/images/blog/excel-sorting-filtering-04.webp)

The first part is what to return, the second is the test, and the third is what to show if nothing passes. Leave out the third part and an empty result gives `#CALC!`. If something is already in the cells below, you get `#SPILL!`. Dates may show as numbers until you format the column.

### More than one condition

Put each test in brackets. Multiply them for "and", add them for "or":

```
East and Open, 3 orders:
=FILTER(Orders!A2:G13,(Orders!D2:D13="East")*(Orders!F2:F13="Open"),"No orders")

East, or any order over 2,000, 6 orders:
=FILTER(Orders!A2:G13,(Orders!D2:D13="East")+(Orders!G2:G13>2000),"No orders")
```

`AND` and `OR` don't work here. They give one answer for the whole column, and `FILTER` needs one for each row.

### Put the result in order

Wrap the formula in `SORT`. This answers the question from the start of the article, open East orders with the biggest first. The 7 is the seventh column and -1 means descending:

```
=SORT(FILTER(Orders!A2:G13,(Orders!D2:D13="East")*(Orders!F2:F13="Open"),"None"),7,-1)
```

It returns ORD-2009, ORD-2012 and ORD-2003. For two levels, give `SORT` two columns and two directions. This matches the Sort window from the first section:

```
=SORT(Orders!A2:G13,{4,7},{1,-1})
```

`SORTBY` sorts by a range or a calculation. Here `MATCH` turns High, Medium and Low into 1, 2 and 3, so you don't need a custom list:

```
=SORTBY(Orders!A2:G13,MATCH(Orders!E2:E13,{"High","Medium","Low"},0),1,Orders!G2:G13,-1)
```

If your list is a table, use names like `Orders[Region]` so that new orders are included.

### In Excel 2010 to 2019

You can get the same list with an ordinary formula, which is on the Older Versions sheet. With the region in B1, put this in A5, copy it across to G, then down as many rows as you might need:

```
=IFERROR(INDEX(Orders!A$2:A$13,AGGREGATE(15,6,(ROW(Orders!$D$2:$D$13)-1)/(Orders!$D$2:$D$13=$B$1),ROWS(A$5:A5))),"")
```

It divides each row's position by TRUE or FALSE. Rows that don't match become errors, `AGGREGATE` skips those, and `INDEX` returns the rest one by one. It's slow on thousands of rows. For those I'd use Advanced Filter.

## Totals of visible rows only

Filter the Orders sheet to East and `=SUM(G2:G13)` still says 14,021.25, because `SUM` includes hidden rows. `SUBTOTAL` leaves out the rows a filter hides:

| Formula | All orders | East only |
|---|---|---|
| `=SUM(G2:G13)` | 14,021.25 | 14,021.25 |
| `=SUBTOTAL(109,G2:G13)` | 14,021.25 | 6,051.25 |
| `=SUBTOTAL(103,A2:A13)` | 12 | 5 |
| `=SUBTOTAL(101,G2:G13)` | 1,168.44 | 1,210.25 |

109 is a sum, 103 a count and 101 an average. You'll also see 9, 3 and 1. Those leave out filtered rows too, but include rows you hid by hand.

Put these formulas above the list or on another sheet. Beside the list, a filter can hide them.

### When the column has errors

One `#DIV/0!` is enough to break `SUBTOTAL`. On the Errors sheet, an order has no units, so its price per unit is an error. `AGGREGATE` can skip it:

```
=AGGREGATE(1,7,E2:E7)
```

The 1 means average, and the 7 means ignore hidden rows and errors. The result is 121.23, or 106.22 with the filter on East. Use 5 to ignore only hidden rows and 6 to ignore only errors.

`AGGREGATE` came with Excel 2010, and it can also find the largest visible values. This gives the second largest, 2,100.00 for all orders and 1,250.00 for East:

```
=AGGREGATE(14,5,Orders!G2:G13,2)
```

Find out why there's an error before you skip it. Here somebody forgot to enter the units, and that should be fixed. For totals by region that don't depend on a filter, use [SUMIFS](/blog/sumifs-countifs-averageifs-excel/).

## Sort and filter in Excel: FAQ

### Why does my filter miss some rows?

There's usually a blank row in the list, and Excel stopped there. Remove the filter, select the whole list yourself, and press `Ctrl+Shift+L` again.

### How do I copy only the filtered rows?

Copying a filtered list normally takes only the visible rows. If you hid rows by hand, select the cells and press `Alt+;` first. That selects only what you can see.

### Why are my numbers sorted 1, 10, 2?

They're stored as text. Convert them to numbers first, as I show in the [data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

### Can I have two filters on one sheet?

Only if the lists are tables. Each table has its own filter, but a filter hides whole rows, so don't put the tables side by side.

### Should I use Advanced Filter or FILTER?

Use `FILTER` if everyone who opens the file has Excel 2021 or later and the list should stay current. Use Advanced Filter for older versions, or for a copy that shouldn't change.

## Try it on your own list

Work on a copy. Press `Ctrl+Shift+L`, filter one column, and put a `SUBTOTAL` above the list. Then write the same question as a `FILTER` formula and compare the two totals. The [practice workbook](/downloads/excel-sorting-filtering.xlsx) has the orders, the criteria range and the live lists ready to try.

On bigger jobs, deciding what to filter on takes longer than filtering. For [a real estate lead list](/projects/real-estate-lead-list-segmented-by-specialty-state-and-city/) with 9,524 contacts, I used the industry, title, company name and keywords to find 283 agents who work only in commercial property.

If you have a long list and need answers from it, see my [Excel data analysis service](/services/#data-analysis), or [send me a message](/contact/) with a sample and the question you want answered.
