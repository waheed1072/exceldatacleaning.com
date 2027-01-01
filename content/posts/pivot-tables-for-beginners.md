---
title: "Pivot Tables for Beginners: Summarise Thousands of Rows in Seconds"
description: "How to create a pivot table in Excel, group dates, show percentages and running totals, and refresh it when the data changes. Includes a free practice workbook."
date: "2027-01-01"
category: "Excel"
---

You have two years of orders in one long list, and somebody asks for sales by region. Then they want it by product. Then by quarter, with last year next to it. You could write a set of formulas for each question, or you could make one pivot table in Excel and drag a few fields around.

A pivot table reads your list and adds it up by whatever you choose. It doesn't change the list itself, so you can move things, get it wrong and try again.

The examples use the [free practice workbook](/downloads/pivot-tables-for-beginners.xlsx), which has 1,200 invented orders from 2025 and 2026. I left finished pivot tables out of it so that you can make them yourself. The Answers sheet has the same totals worked out with formulas, so you can check each one.

**In this article**

1. [Prepare the source data](#prepare-the-source-data)
2. [Create your first pivot table](#create-your-first-pivot-table)
3. [Rows, Columns, Values and Filters](#rows-columns-values-and-filters)
4. [Summarise and Show Values As](#summarise-and-show-values-as)
5. [Group dates and numbers](#group-dates-and-numbers)
6. [Sort, filter and top 10](#sort-filter-and-top-10)
7. [Refresh and change the source](#refresh-and-change-the-source)
8. [Layout and design](#layout-and-design)
9. [Pivot table in Excel: FAQ](#pivot-table-in-excel-faq)

## Prepare the source data

Most pivot table problems start in the list. It needs one header row, a name above every column, and one record in each row.

![Clean source table ready for a pivot](/images/blog/pivot-tables-for-beginners-01.webp)

The Messy sheet in the workbook shows what goes wrong. It has six orders, and these are the things to fix:

- **A column with no header.** Excel refuses to make the pivot table and says the field name isn't valid.
- **Merged cells.** East is merged over three rows, but only the first of them really contains the word. The pivot table would give East 154.00 and West 109.50, and put the other 969.75 under (blank).
- **A blank row.** Excel may take the gap as the end of the list.
- **A Total row.** It would be counted as one more order, and the grand total would double.
- **A title right above the headers.** Excel can take it for the header row. Leave an empty row between them, or put the title on another sheet.

To fix the merged regions, select them and click **Home > Merge & Center** to unmerge. With the cells still selected, choose **Find & Select > Go To Special > Blanks**, type `=`, press the up arrow and then `Ctrl+Enter`. Each blank takes the region above it. Copy the column and paste it back as values. Delete the blank row first, or it gets a region too.

Also check that amounts are real numbers and dates are real dates. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text) covers that.

Then click in the list and press `Ctrl+T`. On the **Table Design** tab, give the table a short name such as `Orders`. You'll see why when new orders arrive. If tables are new to you, read my [guide to Excel tables](/blog/excel-tables-guide/).

## Create your first pivot table

1. Click any cell in the Orders table.
2. Choose **Insert > PivotTable**. If you click the arrow under the button, pick **From Table/Range**.
3. Check that the **Table/Range** box says `Orders`.
4. Leave **New Worksheet** selected and click **OK**.

![Create PivotTable dialog](/images/blog/pivot-tables-for-beginners-02.webp)

In older versions the window is called Create PivotTable, but the choices are the same.

You get a new sheet with an empty box on the left and the **PivotTable Fields** list on the right. Tick Region, then tick Amount. That's your first pivot table:

| Row Labels | Sum of Amount |
|---|---|
| East | 153036.5 |
| North | 50300.75 |
| South | 92448.25 |
| West | 100771 |
| **Grand Total** | **396556.5** |

The numbers have no commas because a pivot table doesn't copy the format from your list. Right-click any amount, choose **Number Format** (not Format Cells), pick Number with two decimals and the comma separator, and click **OK**. This formats the whole field, and it stays when the pivot table changes shape.

A new sheet is the safe choice. Use **Existing Worksheet** when you want two or three pivot tables together, and leave plenty of space between them. They grow, and Excel won't let one overlap another.

If the field list disappears, you've clicked outside the pivot table. Click back in it. If it's still missing, right-click the pivot table and choose **Show Field List**.

## Rows, Columns, Values and Filters

Below the field names are four boxes. Where you drop a field decides what it does:

| Area | What it does | In the picture |
|---|---|---|
| Filters | Limits the whole pivot table to what you pick | Customer |
| Rows | One row for each different value | Product |
| Columns | One column for each different value | Region |
| Values | The numbers to add, count or average | Sum of Amount |

![Field list with fields in the four areas](/images/blog/pivot-tables-for-beginners-03.webp)

To build this one, drag Region from Rows to Columns. Drag Product to Rows and Customer to Filters. Excel writes "Row Labels" and "Column Labels" where the picture has Product and Region. You can type over those two cells, or change the layout as I show [further down](#layout-and-design).

Office chairs bring in the most, 116,667.00, and the East region buys more of them than anyone else. To see one customer, open the arrow next to (All) at the top and choose a name. Kingsley Bank has bought 44,698.25, all of it in the East column.

When you tick a field instead of dragging it, Excel chooses the box. Numbers go to Values and nearly everything else goes to Rows. To take a field out, clear its tick or drag it off the list.

You can put two fields in Rows. With Region above Product, you get each region with its five products under it. Swap them and you get each product with its four regions. Keep Columns for fields with only a few values, or you'll be scrolling sideways.

To see what's behind a number, double-click it. Excel opens a new sheet with the orders that make up that total. Delete the sheet when you've finished with it.

## Summarise and Show Values As

There are two separate choices for every number: how to calculate it, and how to show it.

For the first, right-click an amount and choose **Summarize Values By**. You can have more than one at a time. Drag Amount into Values three times, then set the second copy to Count and the third to Average:

| Region | Sum | Count | Average |
|---|---|---|---|
| East | 153,036.50 | 447 | 342.36 |
| North | 50,300.75 | 143 | 351.75 |
| South | 92,448.25 | 308 | 300.16 |
| West | 100,771.00 | 302 | 333.68 |

North has the lowest total and the highest average order. It doesn't have small orders, only few of them. You wouldn't see that from the sum alone.

If Excel gives you **Count of Amount** when you expected a sum, look for text in the column. One "N/A" or one amount stored as text is enough, and in older versions a single empty cell does it too. Changing Count to Sum hides the problem, because text is then added as zero. Fix the list first.

### Percentages, running totals and differences

The second choice is **Show Values As** on the same right-click menu. Only the display changes. These are the ones I'd learn first:

- **% of Grand Total.** East is 38.59% of all sales, West 25.41%, South 23.31% and North 12.68%.
- **Running Total In.** Put months in Rows and years in Columns, and choose the month field as the base. At the end of June, 2026 had reached 96,313.50 against 75,424.25 the year before. By December the gap was down to 3,958.50.
- **Difference From.** With Region in Rows and years in Columns, choose the year field as the base and **(previous)** as the item. East went up by 3,365.00 and North went down by 883.25. The 2025 column is empty, since there's no earlier year to compare with.

A running total starts again each January if you put years and months together in Rows. That's right for year-to-date figures. It's a surprise if you wanted one line that keeps growing.

The normal amount is useful next to a percentage. Add Amount to Values twice and change only the second copy. Microsoft has [a full list of these options](https://support.microsoft.com/en-us/excel/show-different-calculations-in-pivottable-value-fields) with a description of each.

## Group dates and numbers

Nobody wants a report with one row for each day. In Excel 2016 and later, when you drag Order Date to Rows, Excel groups it for you, usually into years, quarters and months. Click the small + signs to open each level.

To choose the levels yourself, or to group dates in an older version:

1. Right-click any date in the pivot table and choose **Group**.
2. In the **By** list, click the periods you want. Each click turns one on or off.
3. Click **OK**.

![Grouping dialog for dates](/images/blog/pivot-tables-for-beginners-04.webp)

Here I've chosen Quarters and Years. The third quarter fell from 64,761.25 in 2025 to 45,850.75 in 2026, while the other three went up. Each level becomes its own field, so you can drag Years to Columns and put the two years side by side. Newer versions call it Years (Order Date).

If your dates cover more than one year, always include Years. With only Months selected, January 2025 and January 2026 are added together as one January of 26,154.00, and nothing on the sheet tells you.

For weeks, choose only **Days** and set **Number of days** to 7. Change **Starting at** to a Monday, such as 12/30/2024, or your weeks will begin on whatever day the first order came in.

When Excel says **Cannot group that selection**, at least one date is probably text. My article on [Excel dates and times](/blog/excel-dates-and-times/) shows how to find and fix those. Refresh the pivot table afterwards and try again. **Ungroup** is on the same right-click menu.

### Group numbers into bands

This works for amounts too. Start a new pivot table, put Amount in Rows, and put it in Values twice, as a count and a sum. Right-click one of the amounts in the first column, choose **Group**, and enter 0, 2500 and 500 for the start, the end and the step:

| Amount | Orders | Sum |
|---|---|---|
| 0-500 | 971 | 192,652.00 |
| 500-1000 | 168 | 117,138.50 |
| 1000-1500 | 39 | 48,648.00 |
| 1500-2000 | 21 | 35,850.00 |
| 2000-2500 | 1 | 2,268.00 |

About 81% of the orders are under 500, but they bring in less than half of the money. An order of exactly 500.00 would go in the 500-1000 band.

## Sort, filter and top 10

Regions and products come out in A to Z order. To put the biggest first, right-click a number in the column you care about and choose **Sort > Sort Largest to Smallest**. With Customer in Rows, Cedar Point Office comes first with 44,990.00 and Lakeside Dental last with 7,702.25. The order stays correct after a refresh.

The arrow on Row Labels has two filter menus:

- **Label Filters** look at the names. Product **begins with** O leaves only Office Chair.
- **Value Filters** look at the totals. Customers with Sum of Amount **greater than** 20000 gives you 10 of the 15.

The value filter tests the customer's total, not each order.

**Top 10** is at the bottom of the Value Filters menu, and it doesn't have to be ten. Choose Top, 5, Items, and you get the five largest customers, with a total of 202,244.25. That's 51% of all sales.

Be careful when you combine this with percentages. The grand total now covers only the five customers you can see, so **% of Grand Total** shows Cedar Point Office at 22.25%. Its share of all sales is 11.35%. If you need the real share, clear the filter, sort the list and read the first five rows.

A label filter and a value filter on the same field replace each other. To keep both, right-click the pivot table, open **PivotTable Options > Totals & Filters** and tick **Allow multiple filters per field**. My article on [sorting and filtering](/blog/excel-sorting-filtering/) covers the same tools for ordinary lists.

## Refresh and change the source

A pivot table works from a saved copy of your data. If you correct an amount in the list, the pivot table keeps showing the old one until you refresh it.

Try it in the workbook. Under the last order, add ORD-2201, 12/31/2026, Harbor Hotel, South, Office Chair, 10 units, 1,490.00. Go back to the pivot table and press `Alt+F5`. South goes from 92,448.25 to 93,938.25, and the grand total becomes 398,046.50.

- `Alt+F5` refreshes the pivot table you're in.
- `Ctrl+Alt+F5`, or **Data > Refresh All**, refreshes everything in the workbook.
- To refresh when the file opens, right-click the pivot table, choose **PivotTable Options > Data** and tick **Refresh data when opening the file**.

Microsoft is also adding an [Auto Refresh setting](https://support.microsoft.com/en-us/excel/refresh-pivottable-data) to Microsoft 365, and not everyone has it yet. In any other version you refresh yourself, so make it a habit before you send a report.

The new order was included because the source is a table, and tables grow when you type below them. If the source had been `Orders!$A$1:$G$1201`, row 1202 would be left out however many times you refreshed. To fix that, click in the pivot table, choose **PivotTable Analyze > Change Data Source** and type the table name.

If you rename a column in the list, its field drops out of the pivot table at the next refresh. Drag the renamed field back in. To change only the heading in the report, type over it in the pivot table instead.

## Layout and design

The default layout, Compact Form, puts all the row fields in column A with small indents. It saves space, but the region and the product share a column, which makes it awkward to read or copy. Tabular Form suits a report better.

![Finished pivot in tabular layout](/images/blog/pivot-tables-for-beginners-05.webp)

To get this one, put Region and then Product in Rows, Years in Columns and Amount in Values. If Quarters and Months are there as well, drag them out. Then use the **Design** tab:

1. **Report Layout > Show in Tabular Form** gives Region and Product a column each, with their real names as headers.
2. **Report Layout > Repeat All Item Labels** (Excel 2010 and later) writes East on every row. You need this if the result is going into another sheet or a lookup.
3. **Subtotals > Do Not Show Subtotals** removes the total under each region.
4. Use the arrow on Region to keep only East and West.

Now one row stands out. Office chairs in East went from 16,539.00 to 25,926.00, while in West they fell from 16,241.00 to 10,728.00.

A few finishing touches help:

- Click the "Sum of Amount" cell and type a shorter name, such as Sales. Excel won't accept Amount, because a field already has that name.
- Choose a light style from **PivotTable Styles**.
- If the column widths change at every refresh, open **PivotTable Options > Layout & Format** and clear **Autofit column widths on update**.

## Pivot table in Excel: FAQ

### Should I use a pivot table or SUMIFS?

Use a pivot table to explore the data, or when the questions keep changing. Use [SUMIFS](/blog/sumifs-countifs-averageifs-excel/) when the report has a fixed layout or the totals feed other formulas.

### Can I edit the numbers in a pivot table?

No. Change them in the source list and refresh. You can add your own notes or formulas in cells outside the pivot table, but they may be overwritten if it grows.

### How do I count customers instead of orders?

Count gives you orders. For different customers, make a new pivot table and tick **Add this data to the Data Model** in the first window. Then set Customer in Values to **Distinct Count**, which is at the bottom of the list in **Value Field Settings**. It needs Excel 2013 or later on Windows. The workbook has 15 customers.

### Why does an old name still appear in the filter list?

Excel remembers values that are no longer in the source. Open **PivotTable Options > Data**, set **Number of items to retain per field** to None, and refresh.

### Is it safe to email a pivot table?

Not if the details are private. The file usually holds a copy of the source data, even after you delete the source sheet, and a double-click brings the rows back. Copy the pivot table, use **Paste Special > Values** in a new workbook, and send that.

## Build one from your own list

Pick a list you know well and make a copy. Turn it into a table, insert a pivot table, and answer one question you already know the answer to. If the total matches, go on to one you don't know. If you'd rather start with the [practice workbook](/downloads/pivot-tables-for-beginners.xlsx), build the pivot tables in this article and check them against the Answers sheet.

The same steps work on much bigger files. For [a Canadian power-tool distributor](/projects/pivot-reports-for-warranty-claims-and-department-orders-with-video-guide/) I checked six sheets of warranty data, 38,862 rows in all, and built six pivot tables side by side on one sheet.

If you have a long list and need reports from it, see my [Excel data analysis service](/services/#data-analysis), or [send me a message](/contact/) with a sample and the questions you want answered.
