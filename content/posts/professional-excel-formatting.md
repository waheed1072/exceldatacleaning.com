---
title: "Professional Excel Formatting: Number Formats, Styles and Layout"
description: "How to make an Excel report easy to read: number formats, custom codes, alignment, cell styles and freeze panes, with a free practice workbook."
date: "2026-12-27"
category: "Excel"
---

A report can be completely correct and still be hard to use. The sales figures have four decimals, the dates show as 46052, and by row 40 you've forgotten which column is which.

The Excel formatting tips in this article fix that. None of them change your numbers. They cover how to show a value properly, how to line things up, and how to get the same look on every sheet without setting each cell by hand. The last section turns a raw export into a clean report in five steps.

You can try everything in the [free practice workbook](/downloads/professional-excel-formatting.xlsx). It has the raw export, the finished report and all the custom formats. The names and figures in it are invented.

**In this article**

1. [Number formats explained](#number-formats-explained)
2. [Custom number formats](#custom-number-formats)
3. [Alignment and Center Across Selection](#alignment-and-center-across-selection)
4. [Borders, fills and cell styles](#borders-fills-and-cell-styles)
5. [Format Painter and Paste Special formats](#format-painter-and-paste-special-formats)
6. [Column widths, row heights and freeze panes](#column-widths-row-heights-and-freeze-panes)
7. [Before and after: a professional report](#before-and-after-a-professional-report)
8. [Excel formatting tips: FAQ](#excel-formatting-tips-faq)

## Number formats explained

Select a cell and press `Ctrl+1`. The **Format Cells** window opens, and its Number tab lists every type of format Excel has.

![Format Cells dialog, Number tab](/images/blog/professional-excel-formatting-01.webp)

These are the ones you'll use most:

| Format | 1234.5 looks like | Use it for |
|---|---|---|
| General | 1234.5 | Excel's default, with no fixed decimals |
| Number | 1,234.50 | Quantities and amounts |
| Currency | $1,234.50 | Single amounts, with the symbol next to the number |
| Accounting | $ 1,234.50 | Columns of money |
| Percentage | 123450.00% | Rates and shares |

Currency and Accounting look alike until you fill a column with them. Accounting puts the dollar sign at the left edge of the cell, lines up the decimal points and shows zero as a dash. The **$** button on the Home tab applies Accounting. For the Currency format, press `Ctrl+Shift+$`.

Percentage multiplies what you see by 100. A cell that holds 0.25 becomes 25%, but a cell that already holds 25 becomes 2500%. If that happens, divide the values by 100, or format the empty cells first and then type 25.

A date is a number too. 46027 and 01/05/2026 are the same value in two formats, so when a date column shows five-digit numbers, choose **Date** and it's fixed.

The main thing to remember is that a format changes what you see and leaves the value alone. Type 2.4 in two cells, add them up, and format all three cells with no decimals. Excel shows 2 + 2 = 5, because it still adds 2.4 and 2.4. If the figures must add up exactly as printed, round them with `ROUND`, which I cover in [essential Excel functions](/blog/essential-excel-functions/#math-and-statistics-functions).

The same rule explains a common disappointment. If 980 is stored as text, choosing the Number format won't turn it into a number. You have to [convert it](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

The **Text** format is a special case, because it affects what you type next. Set a column to Text before you enter ZIP codes or account numbers, and Excel keeps them exactly as typed, including the zeros at the front.

## Custom number formats

When none of the ready-made formats fit, write your own. Press `Ctrl+1`, choose **Custom**, and type a code in the **Type** box. The sample above it shows the result before you click OK.

![Table of custom format codes and how each value displays](/images/blog/professional-excel-formatting-02.webp)

Most codes are built from a few characters:

- `0` always shows a digit, so `00000` turns 2108 into 02108.
- `#` shows a digit only if there is one. `#,##0` adds the thousands separator and still shows a zero as 0.
- A comma at the end divides what you see by 1,000. `#,##0,"K"` shows 1,480,000 as 1,480K, and `0.0,,"M"` shows it as 1.5M.
- Text in quotation marks is printed as it is. `0 "units"` shows 12 units, and the cell still holds 12, so you can add it up.
- `[h]:mm` shows hours past 24. Use it for timesheet totals, or 27 hours and 30 minutes will appear as 3:30.

A code can have up to four parts, separated by semicolons:

```
positive;negative;zero;text
```

With two parts, the first is for positive numbers and zeros and the second is for negatives. `#,##0;[Red]-#,##0` shows negatives in red with a minus sign. Notice that you type the minus sign yourself. Once a negative part exists, Excel uses exactly what you put there.

Accountants usually prefer brackets: `#,##0_);(#,##0)`. The `_)` leaves a space as wide as a bracket after positive numbers, so the digits still line up.

To hide zeros, leave the third part empty, as in `#,##0;-#,##0;;@`. The `@` at the end tells Excel to show text as normal. I'd rather show a dash with `#,##0;-#,##0;"-"`, because an empty cell can look as if someone forgot to fill it in.

Custom formats can mislead people as well. A cell that shows 1.5M may hold 1,480,000, so write "in millions" in the heading. And a ZIP code shown as 02108 with `00000` is still the number 2108. A lookup against a list where the ZIP codes are text won't find it.

## Alignment and Center Across Selection

Leave text on the left and numbers on the right, where Excel puts them. Digits on the right line up by size, so a figure with an extra digit stands out. Align each heading the same way as the column below it.

Three other settings on the Home tab are useful:

- **Wrap Text** puts a long heading on two lines so the column can stay narrow. To choose where the line breaks, press `Alt+Enter` while you type.
- **Increase Indent** moves text to the right. Use it for sub-items under a category. Don't type spaces to do this, because they become part of the value and lookups stop matching.
- **Orientation** turns the text. It helps when narrow columns have long headings, but tilted text is slower to read.

For a title above a table, most people click **Merge & Center**. It causes trouble later. Drag down a column from a merged title and Excel selects every column under the merge. If merged cells sit inside the data, sorting stops with a message that all the merged cells need to be the same size. Merging cells that already contain something keeps only the top left value.

Center Across Selection gives the same look and leaves the cells separate:

1. Type the title in the first cell, for example A1.
2. Select A1:C1. The other cells must be empty.
3. Press `Ctrl+1` and open the **Alignment** tab.
4. Under **Horizontal**, choose **Center Across Selection** and click OK.

![Merged cells vs Center Across Selection side by side](/images/blog/professional-excel-formatting-03.webp)

It only works across a row. There's no version for centring down several rows.

To find merged cells in a file someone sent you, press `Ctrl+F` and click **Options > Format**. On the Alignment tab tick **Merge cells**, click OK, then **Find All**.

## Borders, fills and cell styles

A black border around every cell makes a table look heavy, and the lines compete with the numbers. Try this instead:

- a thin, light grey line under each row
- one darker line above the total
- a solid fill with bold text for the header row
- gridlines switched off with **View > Gridlines**, once the borders are in place

For colour, pick one main shade and its lighter versions. Keep strong colours for cells that mean something, and tell the reader what they mean. In a [depreciation record I built for a landlord](/projects/property-depreciation-and-amortization-record-for-landlords/), yellow cells are for typing and grey cells calculate, so it's clear where to enter data.

Doing this by hand on every sheet takes time, so use **Cell Styles**. A style is a saved set of formats with a name, and Excel already has some under **Home > Cell Styles**, including Heading 1, Input and Total.

To make your own header style:

1. Format one header cell the way you want it: fill, bold white text, alignment.
2. Keep it selected and go to **Home > Cell Styles > New Cell Style**.
3. Name it Report Header and untick anything the style shouldn't control, such as Number.
4. Click OK, then apply it to your other headers from the same menu.

If you later want dark green instead of blue, right-click the style, choose **Modify**, and every cell that uses it changes.

Styles are saved inside the workbook. To use them in another file, open both files, go to the new one and choose **Cell Styles > Merge Styles**.

## Format Painter and Paste Special formats

**Format Painter** is the small brush on the Home tab. It copies the look of a cell and leaves the contents behind.

Say B2 is formatted as `#,##0` with a light border and you want D2:D50 to match. Click B2, click the brush, then drag over D2:D50. The brush switches off after one use.

To paint several places, *double-click* the brush. It stays on while you click other cells, columns and even other sheets, until you press `Esc`.

For a long range, the keyboard is easier than dragging:

1. Copy the formatted cell with `Ctrl+C`.
2. Select the target cells, for example with `Ctrl+Shift+↓`.
3. Press `Ctrl+Alt+V`, then `T`, then Enter.

That is **Paste Special > Formats**. The same window has **Column widths**, which is the quickest way to make two sheets match. Both methods copy conditional formatting too, so check the rules afterwards if the source had any.

To start again, **Home > Clear > Clear Formats** takes the cells back to plain and keeps the data. Dates turn into numbers when you do this, so format those again.

## Column widths, row heights and freeze panes

When a cell shows `#####`, its column is too narrow for the number. Double-click the line to the right of the column letter and Excel fits the width to the longest entry. This is AutoFit. To do the whole sheet, press `Ctrl+A` until everything is selected and double-click any of those lines.

A long title in A1 spoils AutoFit, because column A becomes as wide as the title. Select only the table, without the title, and choose **Home > Format > AutoFit Column Width**. Excel then measures just the cells you selected.

If AutoFit leaves a set of month columns uneven, select them all and drag one edge to give them the same width.

Rows work the same way. If wrapped text is cut off, double-click the line under the row number. It won't work for merged cells.

In a long list, freeze the headings so they stay on the screen:

- For headings in row 1, choose **View > Freeze Panes > Freeze Top Row**.
- For headings lower down, or to keep some columns visible too, click the first cell that *should* move and choose **Freeze Panes**. If you click B5, rows 1 to 4 and column A stay in place.

![Freeze Panes keeping headers visible while scrolling](/images/blog/professional-excel-formatting-04.webp)

Scroll to the top of the sheet before you freeze. Excel freezes what it sees, so if row 1 is out of view, you won't be able to scroll back to it until you choose **Unfreeze Panes**.

Freezing has no effect on paper. To repeat the headings on every printed page, go to **Page Layout > Print Titles** and set **Rows to repeat at top**.

## Before and after: a professional report

The numbers in both tables below are the same. Only the finished one is ready to send to a manager.

![Raw export vs formatted professional report](/images/blog/professional-excel-formatting-05.webp)

To follow along, copy the Raw Export sheet in the [practice workbook](/downloads/professional-excel-formatting.xlsx) and work on the copy.

1. **Write headings for people.** Change `pct_target` to % of Target and `last_order` to Last Order. Insert three rows above and add a title and a line that says "Amounts in US dollars". The unit is then written once, and no cell needs a dollar sign.
2. **Format the numbers.** Use `#,##0` for units, sales and target, `0.0%` for the percentage and `mm/dd/yyyy` for the date. 12450.4 becomes 12,450, 1.037533 becomes 103.8% and 46052 becomes 01/30/2026.
3. **Align.** Put the number headings on the right, above their numbers. Leave Region and Sales Rep on the left.
4. **Add the header style and light borders.** Apply your header style, a grey line under each row, and bold text with a darker line above the total. Turn off the gridlines.
5. **Set widths and freeze.** Select the table without the title and use AutoFit, then widen any column that looks tight. Click A5 and choose **Freeze Panes**, so the title and headings stay visible.

Read the report once as if you'd never seen it. In this one, you can see straight away that West is at 80.4% of its target. In the raw export, that was 0.804211.

If the same export arrives every month, don't repeat these steps each time. Keep the formatted file as a template and paste the new figures with **Paste Special > Values**, which leaves your formats alone.

## Excel formatting tips: FAQ

### Does formatting change the value in a cell?

No. It only changes how the value looks. Click the cell and check the formula bar to see what it really holds.

### How do I stop Excel from removing leading zeros?

Format the cells as **Text** before you type the codes. If the zeros are already gone and every code has the same length, a custom format such as `00000` shows them again.

### Why does my date show as a number?

The cell has the General or Number format. Press `Ctrl+1`, choose **Date** and pick a style.

### Is Center Across Selection better than Merge & Center?

For titles above data, yes. It looks the same, and you can still select, sort and copy the columns normally.

### How do I copy formatting without copying the data?

Use Format Painter, or copy the cell and choose **Paste Special > Formats**. Double-click the brush if you have several places to paint.

## Start with one report

Pick a report you already send to people and work on a copy. Fix the number formats first, since that usually makes the biggest difference, then replace any merged titles. If Excel itself is still new to you, my guide to [Excel basics](/blog/excel-basics-workbooks-worksheets-cells-ranges/) explains the window, cells and ranges.

Formatting can't rescue bad data, though. If your export also has duplicates, text dates or mixed spellings, I can clean it and give you back a finished report. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample file.
