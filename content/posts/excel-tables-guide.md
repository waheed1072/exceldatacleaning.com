---
title: "Excel Tables (Ctrl+T): Why Every Data List Should Be a Table"
description: "What Excel tables do that a plain list can't: ranges that grow, readable formulas, a total row and slicers, with a free practice workbook."
date: "2026-12-29"
category: "Excel"
---

You add tomorrow's orders to the bottom of a list, and the total at the top doesn't change. The formula still stops at the old last row. So you fix the range, then the chart, then the pivot table, and next week you do it all again.

Excel tables solve this. Press `Ctrl+T` once and Excel treats the list as one named object that grows when you add to it, and most of the things that read it grow too. Tables have been in Excel since 2007, and I still see plenty of lists that would be easier to look after as one.

The examples use a list of eight orders from the [free practice workbook](/downloads/excel-tables-guide.xlsx). The names, orders and prices are invented.

**In this article**

1. [Range vs table](#range-vs-table)
2. [Creating and naming a table](#creating-and-naming-a-table)
3. [Structured references](#structured-references)
4. [Total row](#total-row)
5. [Tables feed charts, pivots and Power Query](#tables-feed-charts-pivots-and-power-query)
6. [Slicers on tables](#slicers-on-tables)
7. [When not to use a table](#when-not-to-use-a-table)
8. [Excel tables: FAQ](#excel-tables-faq)

## Range vs table

A range is just a block of cells. You know that A1:G9 is an order list, but Excel doesn't. A table has a name, a header row and a clear edge.

In the practice list, the orders are in rows 2 to 9 and the order totals are in column G. They add up to 4,151.00. Now type a new order in row 10: Paul Adams, one desk, 320.00.

![Excel tables compared: plain range vs the same data as a table](/images/blog/excel-tables-guide-01.webp)

`=SUM(G2:G9)` still says 4,151.00. The table formula says 4,471.00, because row 10 became part of the table as soon as something was typed there.

That's the main benefit, but you also get these:

- **Filter buttons** on every column, without a trip to the Data tab. My guide to [sorting and filtering](/blog/excel-sorting-filtering/) shows what they can do.
- **Banded rows** that stay in order when you sort, filter or delete.
- **Headers that stay visible.** When you scroll down with a cell in the table selected, the column names replace the letters A, B, C.
- **Formulas that fill themselves down**, including into new rows.

## Creating and naming a table

First check the list. It needs one header row, a different name for each column, and no completely blank rows or columns, because Excel uses the gaps to guess where the list ends. If yours needs work, start with my [data cleaning checklist](/blog/excel-data-cleaning-checklist/).

1. Click any cell in the list and press `Ctrl+T`. **Home > Format as Table** does the same thing, but asks for a colour style first.
2. In the **Create Table** box, check the range. For the practice list it should be `$A$1:$G$9`.
3. Tick **My table has headers**. If you leave it off, Excel adds a row above your data with the names Column1, Column2 and so on.
4. Click **OK**.

Excel calls the new table Table1. Change that straight away. On the **Table Design** tab, click the **Table Name** box at the far left, type `Orders` and press Enter. In Excel 2019 and earlier the tab is called **Design**, under Table Tools.

![Table Design tab with the table name box](/images/blog/excel-tables-guide-02.webp)

A name must start with a letter, an underscore or a backslash. It can't contain spaces, look like a cell address such as `Q1`, or repeat a name already used in the workbook. I'd pick a word that says what one row is: Orders, Customers, Payments. `=SUM(Table7[Total])` tells you nothing six months later.

If you don't want the colours, open the Table Styles gallery and choose **Clear**. The table still works. You can then format it your own way, as in my guide to [professional Excel formatting](/blog/professional-excel-formatting/).

## Structured references

Inside a table, formulas can use column names in place of cell addresses. Microsoft calls these [structured references](https://support.microsoft.com/en-us/excel/using-structured-references-with-excel-tables).

To work out each order's total, click G2, type `=`, click the Units cell, type `*`, click the Price cell and press Enter. Excel writes:

```
=[@Units]*[@Price]
```

The `@` means "this row". Excel then copies the formula to every other row, and the column becomes a calculated column. When you add an order in row 10, its total is already there.

![Structured reference formula in a calculated column of an Excel table](/images/blog/excel-tables-guide-03.webp)

These are the forms you'll use most:

| Reference | What it means |
|---|---|
| `Orders[Total]` | All the data in the Total column, without the header |
| `[@Total]` | The Total value in the same row |
| `[@[Order Date]]` | The same, for a column name with a space |
| `Orders[#Headers]` | The header row |
| `Orders` | All the data rows |

Outside the table, and on other sheets, start with the table name:

```
=SUM(Orders[Total])                                4,151.00
=AVERAGE(Orders[Total])                            518.88
=SUMIFS(Orders[Total],Orders[Region],"East")       1,596.00
```

You don't need to type all of that. Type `=SUM(Ord`, choose Orders from the list and press Tab, then type `[` to see the columns.

If you rename a column, the formulas in the workbook change with it. The last formula works the same way as any other `SUMIFS`, which I explain in [SUMIFS, COUNTIFS and AVERAGEIFS](/blog/sumifs-countifs-averageifs-excel/).

There's one trap. Structured references have no `$` sign. If you drag a formula to the right, `Orders[Units]` becomes `Orders[Price]`. If you copy and paste it, nothing moves. To lock a column so that dragging is safe, write it as a range of one column:

```
=SUM(Orders[[Units]:[Units]])
```

For ordinary addresses the rules are different, and I cover them in [relative and absolute references](/blog/excel-cell-references-relative-absolute-mixed/).

## Total row

Click in the table and press `Ctrl+Shift+T`, or tick **Total Row** on the Table Design tab. A row appears at the bottom with a total for the last column. Click any other cell in that row and a small arrow opens a list with Sum, Average, Count, Max, Min and a few more.

Look at the formula behind the total:

```
=SUBTOTAL(109,[Total])
```

`SUBTOTAL` counts only the rows you can see. Filter Region to East and the total row changes from 4,151.00 to 1,596.00. An ordinary `=SUM(Orders[Total])` would stay at 4,151.00, whatever you filter.

The first number picks the calculation:

| Calculation | Ignores filtered rows | Also ignores rows you hide by hand |
|---|---|---|
| Average | 1 | 101 |
| Count (filled cells) | 3 | 103 |
| Sum | 9 | 109 |

With the total row on, typing underneath it doesn't extend the table. Click the last cell of the last order and press **Tab** to get a new row above the total. When you have many orders to paste in, switch the total row off, paste, and switch it back on. Excel remembers which totals you chose.

## Tables feed charts, pivots and Power Query

Anything you build from a table can follow it as it grows, but not everything updates by itself:

| Built from the table | After you add rows |
|---|---|
| Formulas such as `SUM(Orders[Total])` | Update at once |
| Chart | Updates at once |
| Pivot table | Refresh it |
| Power Query | Refresh it |

Say you make a column chart from the Customer and Total columns. Add Paul Adams in row 10 and a ninth column appears.

For a pivot table, click in the table and choose **Insert > PivotTable**. The source box should show `Orders`, not an address like `$A$1:$G$9`. A source with a fixed address leaves out row 10 even after a refresh. With the table name, **Data > Refresh All** picks up the new order.

Power Query works in a similar way. **Data > From Table/Range** reads the table by its name, and if your list isn't a table yet, Excel offers to make it one. Choose the name before you build the query, because renaming the table later breaks it. This is also the starting point for [fuzzy matching duplicates](/blog/remove-duplicates-in-excel/#near-duplicates-and-fuzzy-matching).

## Slicers on tables

A slicer is a panel of buttons that filters the table. It does the same job as the filter arrow, but everyone can see what is switched on, so it suits a file that other people will use. You need Excel 2013 or later for slicers on tables.

1. If the list starts at the top of the sheet, insert about seven empty rows above it.
2. Click in the table and choose **Table Design > Insert Slicer**.
3. Tick **Region** and click **OK**.
4. Drag the slicer into the empty rows. On the **Slicer** tab, set **Columns** to 3 so the buttons sit side by side.
5. Click **East**.

![Slicer filtering a table in Excel](/images/blog/excel-tables-guide-04.webp)

Three orders are left, and the total row shows 13 units and 1,596.00. Hold `Ctrl` and click West to see both regions. The button with the red cross, at the top right of the slicer, clears the filter.

I'd keep slicers above the table. A filter hides whole rows of the sheet, so a slicer placed beside the table can move or change size. If it has to go there, right-click it, choose **Size and Properties**, and under Properties select **Don't move or size with cells**.

Slicers are best for columns with a few values, such as region or product. For dates, use the filter arrow. The Timeline tool works only with pivot tables.

## When not to use a table

Most lists should be tables. These are the cases where I'd stop and think:

- **You need Data > Subtotal.** The command is [greyed out inside a table](https://support.microsoft.com/en-us/office/why-can-t-i-add-subtotals-in-an-excel-table-6e8c9abd-35ca-43b4-b282-029f9710ed3c). A pivot table is usually a better way to get group totals anyway.
- **You use formulas that spill.** `FILTER`, `UNIQUE` and `SORT` return `#SPILL!` when they need more than one cell inside a table. Put them outside it and point them at the table.
- **The sheet is protected.** A table won't grow on a protected sheet, even if the cells below it are unlocked.
- **The file is an old-style shared workbook.** [That feature doesn't allow new tables](https://support.microsoft.com/en-us/office/about-the-shared-workbook-feature-49b833c0-873b-48d8-8bf2-c1c59a628534). Co-authoring in Microsoft 365 has replaced it and works with tables.
- **An older macro writes to the sheet.** Code that looks for the last filled row will find the total row and write below it. Test the macro on a copy first.
- **The layout isn't a list.** Forms, invoices and reports with merged cells or two header rows should stay as ordinary cells.

To turn a table back into a range, choose **Table Design > Convert to Range** and click **Yes**. The data and the colours stay. The name and the filter buttons go, and your formulas change to ordinary cell addresses, so they still work but no longer grow.

## Excel tables: FAQ

### What is the shortcut to create a table in Excel?

`Ctrl+T`. `Ctrl+L`, from older versions, opens the same box. On a Mac, use **Insert > Table** if the shortcut doesn't work.

### Why does my table not expand when I add a row?

Check three things: the total row is switched on, the sheet is protected, or the setting is off. The setting is in **File > Options > Proofing > AutoCorrect Options > AutoFormat As You Type**. Tick **Include new rows and columns in table**. You can also drag the small handle at the bottom right corner of the table.

### Is Format as Table only for colours?

No. It creates the same table as `Ctrl+T`. If you want only the colours, make the table and then convert it to a range.

### Can I have more than one table on a sheet?

Yes, but a filter on one hides whole rows, and that includes rows of a table beside it. Give each table its own sheet, or leave one below the other with empty rows between them.

### Can I use table references to another workbook?

Yes, while that workbook is open. If it's closed, the formulas can return `#REF!` when they recalculate. For links between files, Power Query is safer.

## Turn one list into a table today

Pick a list you add to every week and work on a copy. Press `Ctrl+T`, name it, and change one total to use the column name. Add a row and see whether the total moves. In the [practice workbook](/downloads/excel-tables-guide.xlsx), the Summary sheet shows both kinds of formula side by side, so you can type the same order in both lists and compare.

If you have a workbook full of ranges that need fixing every month, I can rebuild it on tables and set up the reports that read them. See my [Excel data analysis service](/services/#data-analysis), or [send me a message](/contact/) with a sample file and tell me what you update by hand.
