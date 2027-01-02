---
title: "Excel Charts That Tell a Story: Choosing and Formatting the Right Chart"
description: "How to choose the right chart in Excel, build a combo chart with a secondary axis, remove clutter, add sparklines and save a template. Includes a free practice workbook."
date: "2027-01-02"
category: "Excel"
---

You select the numbers, click the first chart Excel offers, and paste it into the report. Then somebody in the meeting asks, "So what am I looking at?" The data was right. The chart just didn't say anything.

Good Excel charts answer one question, and the reader can see the answer without help. That depends on two choices: the type of chart, and what you take off it afterwards. This guide covers both, with the steps for each.

The examples use the [free practice workbook](/downloads/excel-charts-guide.xlsx), which has the figures of an invented office furniture company. Three finished examples are on the Finished sheet, so you can compare them with yours. The steps are for Excel 2013 and later on Windows. The **Chart Design** tab I mention is called **Design** in Excel 2019 and older.

**In this article**

1. [Choose the right chart](#choose-the-right-chart)
2. [Column, bar and line charts](#column-bar-and-line-charts)
3. [Combo charts and secondary axis](#combo-charts-and-secondary-axis)
4. [Remove clutter](#remove-clutter)
5. [Sparklines](#sparklines)
6. [Charts that update themselves](#charts-that-update-themselves)
7. [Save a chart template](#save-a-chart-template)
8. [Excel charts FAQ](#excel-charts-faq)

## Choose the right chart

Before you open the Insert tab, write down the question the chart has to answer. Most questions at work fall into four groups:

![Chart chooser guide graphic](/images/blog/excel-charts-guide-01.webp)

| Question | Chart | In the workbook |
|---|---|---|
| Which is bigger? | Column or bar | Products sheet |
| How is it changing? | Line | Monthly sheet |
| How much of the total? | Stacked bar, or a small pie | Stores sheet |
| Do two things move together? | Scatter | Ads sheet |

The same data can need different charts. Sales by store is a comparison if you want to know who sold most, and a trend if you want to know who is growing.

### When not to use a pie chart

A pie works when there are two to four slices, they add up to 100%, and one is clearly bigger. "Online 72%, in store 28%" is fine as a pie.

It fails when the slices are close. In the Stores sheet, Dallas made 24.4% of December sales and Chicago 23.1%. In a pie you can't tell which is larger, and in a bar chart you can. Don't use a pie for change over time either, or for figures that aren't parts of one total, such as average order by region.

### When to use a scatter chart

A scatter chart needs two numbers for each item. The Ads sheet has ten weeks of ad spend and orders. Select `B1:C11`, choose **Insert > Insert Scatter (X, Y) or Bubble Chart > Scatter**, and the points climb from left to right. In general, weeks with more advertising had more orders. That doesn't prove the ads caused them, so be careful what you write in the title.

## Column, bar and line charts

These three will cover most of what you need. Start with the Products sheet:

1. Select `A1:C7`, including the headers.
2. Go to **Insert > Insert Column or Bar Chart** and pick **Clustered Column**.
3. Drag the chart to an empty part of the sheet.

You get six products along the bottom, each with one column for 2025 and one for 2026. Standing desks stand out at once: they went from 102,600 to 158,900, which is 55% more.

If you're in a hurry, select the data and press `Alt+F1`. Excel adds its default chart to the same sheet. `F11` puts it on a sheet of its own.

### Switch rows and columns

Excel has to guess which labels go along the bottom. To turn the chart around, click it and choose **Chart Design > Switch Row/Column**. Now there are two groups, 2025 and 2026, with six columns in each. That version is better for seeing the mix of products within a year. For comparing one product with itself, the first version is better.

My headers say "Sales 2025" and "Sales 2026" for a reason. If a header is only the number 2025, Excel may take it for data and plot it. Use a text header, or clear the cell in the top left corner of the range before you insert the chart.

### Sort the bars

Use a bar chart, the horizontal kind, when the names are long or there are many of them. People read it from the top, so the largest should be there.

1. Sort the data first: click in the Sales 2026 column and choose **Data > Sort Largest to Smallest**.
2. Select the product names, hold `Ctrl`, and select the Sales 2026 column.
3. Choose **Insert > Insert Column or Bar Chart > Clustered Bar**.

The chart comes out upside down, with the smallest on top. Right-click the product names, choose **Format Axis** and tick **Categories in reverse order**. Keep the normal order when it means something, such as months, age groups or the stages of a sale.

### Line charts for time

Select `A1:B13` on the Monthly sheet and choose **Insert > Insert Line or Area Chart > Line**. Sales dipped in February and July and grew in every other month.

Keep it to three or four lines. After that they cross and nobody can follow them. For [a set of electricity meters](/projects/meter-wise-and-month-wise-peak-kw-line-charts/) I made four line charts, one for each meter, with the peak demand of every month.

There's one rule to remember about the axis. Columns and bars must start at zero, because people compare their lengths. Buffalo sold 6,100 in September and 6,500 in October, a difference of less than 7%. Start the axis at 6,000 and October's column looks five times as tall. A line chart may start higher, as long as the axis is labelled.

## Combo charts and secondary axis

The Monthly sheet has sales in tens of thousands and a margin of around 30%. Put both on one column chart and the margin disappears, because 0.30 is nothing next to 60,000. A combo chart gives each its own shape and its own axis.

1. Select `A1:B13`, hold `Ctrl`, and select `D1:D13`. This skips the Cost column.
2. Go to **Insert > Recommended Charts > All Charts > Combo**.
3. Set Sales to **Clustered Column**.
4. Set Margin % to **Line with Markers** and tick **Secondary Axis** next to it.
5. Click **OK**.

![Combo chart with a secondary axis](/images/blog/excel-charts-guide-02.webp)

Now the story is there. Sales rose 45% from January to December, from 42,000 to 61,000, while the margin fell from 34% to 26%. Gross profit went from 14,280 to 15,860, which is only 11% more. A chart of sales alone would have hidden that.

To change a chart you already have, click it and choose **Chart Design > Change Chart Type > Combo**. Excel 2010 and older have no Combo page. There, select the margin series from the list at the left of the **Format** tab, click **Format Selection**, choose **Secondary Axis**, and then change the chart type of that series to a line.

### Make two axes easy to read

Two axes confuse people when they can't tell which line belongs to which side. These help:

- Give each axis a title, or write "left axis" and "right axis" in the series names.
- Colour the numbers on the right the same as the line.
- Double-click each axis and set the limits yourself. I used 0 to 80,000 in steps of 20,000, and 0% to 40% in steps of 10%. Both have four steps, so one set of gridlines fits both.

The point where the line crosses the columns means nothing. Change one axis and it moves. If your readers might see something in it, use two charts, one above the other. And when both series have the same unit, such as sales and target, keep them on one axis.

## Remove clutter

Here are the six products twice, with the same numbers:

![Cluttered default chart vs clean chart](/images/blog/excel-charts-guide-03.webp)

The chart on the left makes you work. You match colours to a legend that repeats the names, tilt your head for the labels, and follow gridlines to guess the values. To get from there to the one on the right:

1. **Sort it** and change it to a bar chart, as above, so the names are level.
2. **Delete the legend.** Click it and press `Delete`. With one series, it tells you nothing.
3. **Add data labels.** Click the **+** beside the chart and tick **Data Labels**.
4. **Remove what the labels replace.** With the values on the bars, untick **Gridlines**, then click the value axis and press `Delete`.
5. **Use one colour.** Make every bar grey. Then click one bar twice, slowly, to select only that bar, and give it a strong colour. Here I did it for the two that matter.
6. **Make the bars thicker.** Right-click a bar, choose **Format Data Series** and set **Gap Width** to about 60%.

Leave the labels off when there are many points. Twelve columns with two series would have 24 numbers on top of each other, and gridlines do the job better. On a line chart, label only the first and last points.

Avoid 3-D charts. The angle makes the bars at the back look shorter than they are.

### Write the message in the title

"Sales 2026" tells people what the data is. "Chairs and desks bring in 58% of sales" tells them what to see. Put the plain description under it in smaller text, or in the sentence above the chart.

If you can't think of a title like that, the chart may not have a point yet. Go back to the question you wrote down.

Don't depend on colour alone. Some readers can't tell red from green, and many reports are printed in black and white. In Excel 2019 and later you can also right-click the chart and choose **Edit Alt Text** to describe it for people who use a screen reader.

## Sparklines

A sparkline is a tiny chart inside one cell. It has no axis and no labels, so it won't give you a value, but it shows the direction of each row in a table. You need Excel 2010 or later.

1. On the Stores sheet, select `H2:H6`, the empty cells under Trend.
2. Choose **Insert > Sparklines > Line**.
3. In **Data Range**, enter `B2:G6` and click **OK**.
4. On the **Sparkline** tab, tick **High Point** and **Low Point**.

![Sparklines next to monthly figures](/images/blog/excel-charts-guide-04.webp)

Total sales went up in this period, so it's easy to miss Boston in a table of 30 numbers. With sparklines you see it straight away. Boston fell every month, from 10,900 to 8,400, while Dallas almost doubled.

Be careful with the scale. By default, [each sparkline has its own minimum and maximum](https://support.microsoft.com/en-US/Excel/sparkline-axes). Buffalo only moved between 6,100 and 6,500, but its sparkline goes up and down as much as Dallas. To compare rows, open **Sparkline > Axis** and choose **Same for All Sparklines**, once under the minimum options and once under the maximum options. The picture uses that setting. If you only care about the shape of each row, leave the default.

Pressing `Delete` doesn't remove a sparkline. Use **Sparkline > Clear**. To make one bigger, make the row taller or the column wider.

There are two more types. **Column** is good for a few separate values, and **Win/Loss** shows only whether each value is above or below zero.

## Charts that update themselves

If a chart reads `$A$1:$B$13`, next month's figures in row 14 won't be in it. You don't have to drag the range every month.

### Use a table as the source

Click in the list and press `Ctrl+T` before you make the chart. The Monthly sheet is already a table, called SalesByMonth. Try it with your combo chart:

1. Click `A14`, the first empty cell under the table.
2. Enter 01/01/2027, 57,200 for sales and 42,500 for cost.

The table grows, the margin formula fills itself in (25.7%), and a thirteenth month appears on the chart. This is the method I'd use first. My [guide to Excel tables](/blog/excel-tables-guide/) explains what else a table does.

The title can update too. Cell `F2` on the Monthly sheet builds it with a formula:

```
="Sales up "&TEXT(INDEX(SalesByMonth[Sales],ROWS(SalesByMonth[Sales]))
 /INDEX(SalesByMonth[Sales],1)-1,"0%")
 &", margin down to "&TEXT(INDEX(SalesByMonth[Margin %],
 ROWS(SalesByMonth[Margin %])),"0%")
```

It compares the last row with the first, and gives "Sales up 45%, margin down to 26%". After you add January it changes to 36%. To use it, click the chart title, type `=` in the formula bar, click cell `F2` and press Enter. The words "up" and "down" are fixed, so check that they're still true.

### Show only the last six months

A table shows every row. For a chart that always shows the latest six months, use two named ranges. Both are in the workbook already, under **Formulas > Name Manager**:

```
ChartMonths: =OFFSET(Monthly!$A$1,COUNTA(Monthly!$A:$A)-6,0,6,1)
ChartSales:  =OFFSET(Monthly!$B$1,COUNTA(Monthly!$A:$A)-6,0,6,1)
```

`COUNTA` counts the filled cells in column A, and `OFFSET` starts six rows above the last one. Keep the rest of column A empty, or the count will be wrong.

To use them, make a normal column chart from `A1:B13`, then:

1. Right-click the chart and choose **Select Data**.
2. Select Sales on the left, click **Edit**, and change **Series values** to `=Monthly!ChartSales`.
3. Under **Horizontal (Category) Axis Labels**, click **Edit** and enter `=Monthly!ChartMonths`.

Type the sheet name too, because Excel won't accept the range name by itself here. Microsoft has [the same method with a smaller example](https://learn.microsoft.com/en-US/office/troubleshoot/excel/defined-names-to-update-chart-range).

Another way is to let the chart read a summary page that fills itself in. In a [health dashboard for a coach](/projects/health-performance-dashboard-with-monthly-kpis-and-charts/), 24 charts read monthly formulas, and they change as the daily entries are typed. If your summary is a [pivot table](/blog/pivot-tables-for-beginners/), refresh it first and its chart follows.

## Save a chart template

Once a chart looks right, you don't need to format the next one from the beginning.

1. Right-click the finished chart near its edge and choose **Save as Template**.
2. Give it a clear name, such as "Sorted bar grey", and click **Save**. Leave the folder as it is, or Excel won't list it.
3. For the next chart, select the data and choose **Insert > Recommended Charts > All Charts > Templates**.
4. Pick your template and click **OK**.

For an existing chart, use **Change Chart Type** and open the same Templates folder. Template files end in `.crtx`, and you can send one to a colleague. In the Templates folder, **Manage Templates** opens the place where it has to go.

Check three things after you use one: the title, the number format and the axis limits. If you had fixed the axis at 80,000, the template keeps that limit, and a company with sales of 300,000 will have its columns cut off. Set the axis back to **Auto** before you save. Microsoft also notes that [a template keeps its own colours](https://support.microsoft.com/en-us/office/save-a-custom-chart-as-a-template-259a5f9d-a9ec-4b3f-94b6-9f5e55187f2a), even in a workbook with a different theme. To use the workbook's colours, right-click the chart and choose **Reset to Match Style**.

For a single copy in the same workbook, you don't need a template. Click the finished chart and press `Ctrl+C`. Click the other chart, choose **Home > Paste > Paste Special**, and select **Formats**.

## Excel charts FAQ

### How do I make a chart in Excel quickly?

Click in your data and press `Alt+F1`. To choose the type yourself, select the data and go to **Insert > Recommended Charts**. The **All Charts** tab shows everything.

### Why does my line drop to zero at the end?

The cells for future months probably contain formulas that return empty text (`""`), and a line chart plots text as zero. Return `NA()` instead, for example `=IF(B14="",NA(),B14)`. The cell shows #N/A, but the line stops where the data stops.

### Why did my chart lose data when I filtered the list?

Charts leave out hidden rows. To keep them, right-click the chart, choose **Select Data > Hidden and Empty Cells** and tick **Show data in hidden rows and columns**.

### How do I stop a chart changing size when I resize columns?

Right-click the edge of the chart and choose **Format Chart Area**. Under **Size & Properties > Properties**, select **Don't move or size with cells**.

### How do I put an Excel chart in Word or PowerPoint?

Copy it and paste it there. The paste options let you link it to the workbook, embed it or paste it as a picture. If the workbook has private figures, choose the picture. An embedded chart can carry the whole workbook with it.

## Fix one chart you already have

Open a report you sent recently and find its weakest chart. Write its question in one sentence, sort the data, delete the legend if there's only one series, and change the title so that it gives the answer. That takes a few minutes, and you'll see the difference. The [practice workbook](/downloads/excel-charts-guide.xlsx) is there if you'd rather begin with simple data.

If you need a full page of charts that stays up to date, see my [Excel dashboard service](/services/#dashboards), or [send me a message](/contact/) with a sample file and the questions it should answer.
