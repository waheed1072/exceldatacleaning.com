---
title: "Relative, Absolute and Mixed Cell References in Excel ($A$1 Explained)"
description: "When to use a relative, absolute or mixed reference in Excel, with the F4 shortcut, named ranges, 3D sums and a free practice workbook."
date: "2026-12-25"
category: "Excel"
---

You write a formula, it gives the right answer, and you copy it down. The first row is fine. The second shows 0, the third shows `#VALUE!`, and the fourth says somebody earned a commission of 38 million.

Nothing is wrong with your maths. The formula needed an absolute cell reference, and Excel only makes one when you ask for it with dollar signs. This article explains what `$A$1`, `$A1` and `A$1` do, and how to tell which one a formula needs.

All the examples are in the [free practice workbook](/downloads/excel-cell-references-relative-absolute-mixed.xlsx). The names and amounts are invented. If you haven't written many formulas yet, start with [Excel basics](/blog/excel-basics-workbooks-worksheets-cells-ranges/).

**In this article**

1. [What happens when you copy a formula](#what-happens-when-you-copy-a-formula)
2. [Absolute references with $](#absolute-references-with)
3. [Mixed references](#mixed-references)
4. [The F4 shortcut](#the-f4-shortcut)
5. [References to other sheets and workbooks](#references-to-other-sheets-and-workbooks)
6. [Named ranges](#named-ranges)
7. [3D references and common mistakes](#3d-references-and-common-mistakes)
8. [Absolute cell reference in Excel: FAQ](#absolute-cell-reference-in-excel-faq)

## What happens when you copy a formula

Take a short order list with the quantity in column B and the price in column C. The total in D2 is:

```
=B2*C2     4 x 129.50 = 518.00
```

Copy it to D3 and it becomes `=B3*C3`. You didn't change anything. Excel did, because a plain address like `B2` is a **relative reference**. To the formula in D2 it means "the cell two columns to my left, on my row". Wherever you paste the formula, it keeps that meaning.

![Diagram of a formula copied down and its references shifting](/images/blog/excel-cell-references-relative-absolute-mixed-01.webp)

The same thing happens sideways. Copy `=B2*C2` one column to the right and you get `=C2*D2`.

There are a few quick ways to copy a formula down:

- Drag the fill handle, the small square at the corner of the cell.
- Double-click the fill handle. Excel fills down as far as the data next to it.
- Select the formula and the empty cells under it, D2 to D5 here, and press `Ctrl+D`. To fill to the right, use `Ctrl+R`.

Relative references are what you want for most formulas that work along a row. The trouble starts when every row needs the same cell.

## Absolute references with $

On the Commission sheet, the rate is in B1 (5%) and the sales are in B4 to B7. John Smith sold 12,400.00, so this looks right:

```
=B4*B1     620.00
```

Now copy it down and see what each row really calculates:

| Row | Formula after copying | Result |
|---|---|---|
| John Smith | `=B4*B1` | 620.00 |
| Mary Jones | `=B5*B2` | 0.00 |
| Peter Brown | `=B6*B3` | `#VALUE!` |
| Linda Green | `=B7*B4` | 38,440,000.00 |

The rate moved down along with the sales. Mary's formula uses an empty cell, Peter's uses the word "Sales" from the header, and Linda's multiplies her sales by John's.

Dollar signs keep the rate in place:

```
=B4*$B$1
```

This is an **absolute reference**. The `$` before the B locks the column, and the `$` before the 1 locks the row. Copied down, `B4` still changes to `B5`, `B6` and `B7`, but `$B$1` stays the same. The four commissions are 620.00, 465.00, 310.00 and 155.00.

Percentage of total works the same way. The total sales are in B8, so each person's share is:

```
=B4/$B$8
```

![Absolute cell reference in Excel: percentage-of-total formula with the locked cell highlighted](/images/blog/excel-cell-references-relative-absolute-mixed-02.webp)

Without the dollar signs, the second row becomes `=B5/B9`. B9 is empty, so you get `#DIV/0!`, and at least that one is easy to notice. The zero in Mary's row above could sit in a report for months.

You could also type the rate into the formula, as in `=B4*5%`. I'd avoid that. When the rate changes, you'd have to find every formula that contains it. With the rate in B1, you change one cell.

## Mixed references

A **mixed reference** locks only one half of the address:

- `$A1` locks the column. The row still changes.
- `A$1` locks the row. The column still changes.

You need this when one formula has to be copied both down and across. A price grid is the usual example: unit prices down column A, quantities across row 1, and the cost where they meet.

Type this in B2, then fill it right to column E and down to row 5:

```
=$A2*B$1
```

![Multiplication grid filled from one formula](/images/blog/excel-cell-references-relative-absolute-mixed-03.webp)

One formula fills all 16 cells. In D4 it has become `=$A4*D$1`, which is 27.75 x 50, or 1,387.50. The prices are always in column A, so the A is locked. The quantities are always in row 1, so the 1 is locked.

With plain references it fails at the first copy. `=A2*B1` in B2 gives the correct 45.00, but one cell to the right it turns into `=B2*C1`, and that's 45.00 x 25, or 1,125.00. The right answer there is 112.50.

If you get stuck on where the dollar sign goes, ask where the values are. If they're all in one column, put the `$` before the letter. If they're all in one row, put it before the number. If it's a single cell, use both.

Excel 2021, Excel 2024 and Microsoft 365 can fill the same grid without any dollar signs. Clear the grid, type `=A2:A5*B1:E1` in B2 and the results spill into the other cells. In Excel 2019 and earlier, use the mixed reference.

## The F4 shortcut

You don't have to type dollar signs. While you're editing a formula, click on a reference and press `F4`. Each press gives you the next type:

![Graphic showing the F4 cycle A1 → $A$1 → A$1 → $A1](/images/blog/excel-cell-references-relative-absolute-mixed-04.webp)

To write the commission formula from the keyboard:

1. In C4, type `=B4*B1`.
2. Before you press Enter, press `F4` once. `B1` becomes `$B$1`.
3. Press Enter, then copy the formula down.

For a formula that already exists, press `F2` first, move the cursor into the reference and then press `F4`. To lock both ends of a range such as `B4:B7`, select the whole range inside the formula before pressing the key.

If F4 changes the volume or the screen instead, your laptop is using the key for something else. Try `Fn+F4`. On a Mac, use `Command+T`.

When you're not editing a cell, `F4` does a different job and repeats your last action. So if nothing happens to your formula, check that the cursor is inside it.

## References to other sheets and workbooks

To use a cell on another sheet, write the sheet name and an exclamation mark before the address:

```
=Commission!B8
=B2*'Price List'!B2
```

The second name is in single quotes because it contains a space. You can avoid typing any of this. Type `=`, click the other sheet's tab, click the cell and press Enter. Excel adds the quotes if they're needed.

These references follow the same rules as before. On the Order Lines sheet, `=B2*'Price List'!B2` gives 518.00, and copying it down moves both addresses. That's only safe because both sheets list the items in the same order. If they might not, look the price up and lock the table:

```
=B2*VLOOKUP(A2,'Price List'!$A$2:$B$5,2,FALSE)
```

`VLOOKUP` is explained in [25 essential Excel functions](/blog/essential-excel-functions/#lookup-functions).

A reference to another workbook also has the file name, in square brackets:

```
='[Prices 2026.xlsx]Price List'!$B$2
```

When you click a cell in another open workbook, Excel makes the reference absolute for you. That surprises people when they copy the formula down and get the same price on every row. Press `F4` until the dollar signs are gone. Once you close the other file, Excel adds its full folder path to the formula.

Links between files break easily, usually because someone renames or moves the source. To see them all, go to **Data > Edit Links**, which newer versions call **Workbook Links**. You can point a link to a different file there, or break it. Breaking a link replaces the formulas with their current values, and Undo won't bring them back, so save a copy first.

`SUMIF`, `COUNTIF` and similar functions return `#VALUE!` when the workbook they refer to is closed. If you rely on those, copy the source data into the same file.

## Named ranges

`$B$2` tells you where a value is. A name tells you what it is:

```
=B4*Commission_rate
=ROUND(D6*Sales_tax,2)
```

The first gives John's 620.00 again. The second is 8.25% tax on an order total of 1,532.90, which comes to 126.46. These names point to one fixed cell, so that part of the formula stays put when you copy it, with no dollar sign needed.

There are two easy ways to create a name:

- **Name Box.** Select the cell or range, click the box to the left of the formula bar, type the name and press Enter. If you skip Enter, nothing is saved.
- **Create from Selection.** On the Settings sheet, the labels are in A2 to A4 and the values are in B2 to B4. Select A2 to B4, press `Ctrl+Shift+F3` and tick **Left column**. Excel makes three names in one go, and "Commission rate" becomes `Commission_rate`.

Names can't have spaces, can't start with a digit and can't look like a cell address. That last rule catches names such as `Q1` and `FY26`, because both are real cells. `Q1_Sales` is fine.

A name can cover a range too. In the practice workbook, `Sales` is Commission!B4 to B7, so `=SUM(Sales)` returns 31,000.00 and `=B4/SUM(Sales)` gives John's 40%.

`Ctrl+F3` opens the **Name Manager**, where you can check, edit and delete names.

![Name Manager dialog with a few names](/images/blog/excel-cell-references-relative-absolute-mixed-05.webp)

Look at the Refers To column first when a named formula gives a strange result. If it shows `#REF!`, the cell behind the name has been deleted.

The Scope column shows where a name works. Workbook means every sheet can use it, and that's what the Name Box creates. If you copy a sheet, you can end up with a second version of a name that belongs to that sheet only. When you want a sheet-level name on purpose, choose the sheet under **Scope** in the New Name box.

I'd name rates, dates and other settings that appear in many formulas. I wouldn't name every column. Twenty names nobody remembers are harder to read than `$B$1`.

## 3D references and common mistakes

Suppose each month has its own sheet with the same layout, and travel is always in B5. You could write `=Jan!B5+Feb!B5+Mar!B5`. A **3D reference** is shorter:

```
=SUM(Jan:Mar!B5)     310.50 + 452.00 + 288.25 = 1,050.75
```

For a full year it would be `=SUM(Jan:Dec!B5)`. To build it with the mouse, type `=SUM(`, click the first sheet tab, hold `Shift` and click the last tab, then click B5 and press Enter.

![3D SUM across monthly sheets](/images/blog/excel-cell-references-relative-absolute-mixed-06.webp)

The formula adds every sheet that sits between the first and last tab, whatever it's called. Drag a sheet called "Budget" in between Jan and Mar and its B5 is added as well. Keep the summary sheet outside the group, or it will try to add itself. The layouts also have to match, because the formula reads B5 on each sheet and doesn't check that the label says Travel.

3D references work with `SUM`, `AVERAGE`, `COUNT`, `COUNTA`, `MAX`, `MIN` and a few others. They don't work with `SUMIF` or lookups.

These are the reference mistakes to look for first:

| What you see | Likely cause | What to do |
|---|---|---|
| First row right, the rest wrong | A rate or total isn't locked | Add `$` with `F4` |
| The same result on every row | Something is locked that shouldn't be | Remove the `$` before the row number |
| `#DIV/0!` from the second row down | The total moved to an empty cell | Lock the total, as in `$B$8` |
| `#REF!` | A cell, column or sheet the formula used was deleted | Undo, or point it to the right cell |
| Circular reference warning | The formula includes its own cell | Shorten the range |

To check a formula, click its cell and press `F2`. Excel colours each reference and draws a box in the same colour around the cell it points to. Do this on the last row, not the first, because that's where a wandering reference is furthest from home.

For a bigger sheet, use **Formulas > Trace Precedents**. It draws arrows from the cells a formula uses. **Remove Arrows** clears them. You can also press `` Ctrl+` `` to show every formula on the sheet, and then a column where one formula differs from its neighbours is easy to spot.

## Absolute cell reference in Excel: FAQ

### What does the dollar sign mean in an Excel formula?

It locks the part of the address that comes right after it. `$A$1` locks both column and row, `$A1` locks only the column and `A$1` locks only the row. It has nothing to do with currency.

### What is the difference between a relative and an absolute reference?

A relative reference changes when you copy the formula to another cell. An absolute reference points to the same cell wherever you copy it.

### Does an absolute reference change when I insert a row?

Yes. If you insert a row above B8, `$B$8` becomes `$B$9`, so the formula still points to your total. Dollar signs only matter when you copy or fill.

### How do I copy a formula without changing its references?

Press `F2`, select the whole formula, copy it, press `Esc`, and paste it into the new cell. If you want to move the formula, cut it with `Ctrl+X` instead. Cutting and pasting doesn't change the references inside it.

### Should I use a named range or a Table?

Use a name for a single value, such as a tax rate. For a list that keeps growing, a Table (`Ctrl+T`) is better, because it includes new rows by itself. A name that points to `$B$4:$B$7` doesn't grow when you type in B8.

## Try the grid yourself

Open the [practice workbook](/downloads/excel-cell-references-relative-absolute-mixed.xlsx), delete the results in the Price Grid sheet and fill it again from one formula. Then remove one dollar sign and see which cells go wrong. That small test makes mixed references clearer than any explanation.

If you have a workbook where the copied formulas don't add up, I can find out why and fix it. See my [Excel formulas service](/services/#formulas), or [send me a message](/contact/) with the file and tell me what the result should be.
