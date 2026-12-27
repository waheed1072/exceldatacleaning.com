---
title: "VLOOKUP vs XLOOKUP vs INDEX MATCH: Which Lookup Should You Use?"
description: "All three lookup formulas explained with worked examples: exact and approximate match, left and two-way lookups, and how to fix #N/A errors."
date: "2026-12-27"
category: "Excel"
---

You have a code in one list and need its price from another. Excel gives you at least three ways to get it, and the advice online can make the choice look harder than it is.

On XLOOKUP vs VLOOKUP, my answer is short: use `XLOOKUP` if everyone who opens the file has Excel 2021 or later. If someone has an older version, use `INDEX` and `MATCH`, or `VLOOKUP` for a simple table. It's still worth knowing how all three work, because you'll meet the older ones in files other people made.

The examples below use small tables you can copy. They're also in the [free practice workbook](/downloads/vlookup-vs-xlookup-vs-index-match.xlsx), with the formulas in place. All the names, prices and rates are invented.

**In this article**

1. [VLOOKUP step by step](#vlookup-step-by-step)
2. [Why VLOOKUP breaks](#why-vlookup-breaks)
3. [INDEX and MATCH](#index-and-match)
4. [XLOOKUP: the modern lookup](#xlookup-the-modern-lookup)
5. [Approximate match lookups](#approximate-match-lookups)
6. [Fixing #N/A errors](#fixing-n-a-errors)
7. [Comparison table](#comparison-table)
8. [XLOOKUP vs VLOOKUP: FAQ](#xlookup-vs-vlookup-faq)

## VLOOKUP step by step

`VLOOKUP` searches down the first column of a table and returns a value from the same row. Here is the price list, in `A1:D6`:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | Code | Product | Category | Price |
| 2 | PR-101 | Desk Lamp | Lighting | 42.75 |
| 3 | PR-102 | Office Chair | Furniture | 189.00 |
| 4 | PR-103 | Monitor Stand | Accessories | 36.50 |
| 5 | PR-104 | Filing Cabinet | Furniture | 149.99 |
| 6 | PR-105 | Whiteboard | Accessories | 78.25 |

Type `PR-104` in F2. To get its price in G2:

1. Type `=VLOOKUP(` and click F2, the value to find.
2. Type a comma and select `A2:D6`. The column you're searching must be the first one in the selection.
3. Type a comma and `4`. Price is the fourth column of the selected table.
4. Type a comma and `FALSE`, which asks for an exact match. Close the bracket and press Enter.

```
=VLOOKUP(F2,A2:D6,4,FALSE)
```

The result is 149.99.

![VLOOKUP diagram: lookup value, table, column number](/images/blog/vlookup-vs-xlookup-vs-index-match-01.webp)

The column number counts from the left edge of your table, not from column A of the sheet. If the price list started in column C, Price would still be number 4.

Before you copy the formula down, lock the table so it doesn't move: `=VLOOKUP(F2,$A$2:$D$6,4,FALSE)`. My guide to [cell references](/blog/excel-cell-references-relative-absolute-mixed/) explains the dollar signs.

`VLOOKUP` ignores upper and lower case, so `pr-104` finds the same row. With `FALSE` it also accepts wildcards in text. `=VLOOKUP("Filing*",B2:D6,3,FALSE)` finds the first product that starts with "Filing" and returns 149.99.

## Why VLOOKUP breaks

Most `VLOOKUP` problems come from three things in its design.

**It guesses unless you tell it not to.** The last argument is optional, and leaving it out means `TRUE`, an approximate match. Look for a code that isn't on the list:

```
=VLOOKUP("PR-109",A2:D6,4,FALSE)    #N/A
=VLOOKUP("PR-109",A2:D6,4)          78.25
```

There is no PR-109. The second formula gives you the price of the whiteboard, because PR-105 is the closest code below it. The first result looks worse, but it's the honest one.

**The column number is typed in.** Say someone inserts a Cost column between Category and Price. Your lookup cell moves to G2 and Excel widens the table to `A2:E6`, but the 4 stays a 4. Column 4 is now Cost, so the formula returns what you paid for the cabinet, and nothing on the sheet warns you. You can avoid this by letting `MATCH` find the heading:

```
=VLOOKUP(F2,A2:D6,MATCH("Price",A1:D1,0),FALSE)
```

**It can't look to the left.** If you know the product name and want its code, `VLOOKUP` has no way to go back from column B to column A. You'd have to copy the code column to the right of the names, and then keep two copies in step.

It also stops at the first match. If PR-104 is on the list twice with two prices, you'll only ever see the upper one, so [check for duplicates](/blog/remove-duplicates-in-excel/) in the lookup table first.

## INDEX and MATCH

These are two separate functions that work well together. `MATCH` tells you the position of a value in a list, and `INDEX` returns the value at a position.

```
=MATCH("PR-104",A2:A6,0)    4
=INDEX(D2:D6,4)             149.99
```

Put the first inside the second and you have a lookup:

```
=INDEX(D2:D6,MATCH(F2,A2:A6,0))
```

Read it from the inside out: find F2 in the codes, then return the price in the same position. The `0` means exact match. As with `VLOOKUP`, leaving it out gives you an approximate match.

The two ranges are separate, so it doesn't matter which one is on the left. This finds the code for a product name:

```
=INDEX(A2:A6,MATCH("Whiteboard",B2:B6,0))    PR-105
```

An inserted column does no harm either, because the formula points at the price column itself. Just make sure both ranges start and end on the same rows. With `D2:D6` and `A1:A6`, every answer is one row off.

The other strength of this pair is the two-way lookup, where you match a row and a column. Here is a small table of shipping rates, with weights in `A2:A5` and zones in `B1:E1`. The weight you want is in G2 and the zone is in H2.

```
=INDEX(B2:E5,MATCH(G2,A2:A5,0),MATCH(H2,B1:E1,0))
```

![Two-way INDEX/MATCH lookup on a grid](/images/blog/vlookup-vs-xlookup-vs-index-match-02.webp)

For 10 lb and East, both `MATCH` functions return 3, and `INDEX` gives the value in row 3, column 3 of the grid: 14.75. Change either input and the rate updates.

All of this works in every version of Excel still in use, so it's the safest choice for a file that goes to many people.

## XLOOKUP: the modern lookup

`XLOOKUP` does the work of the other two with fewer things to get wrong. You need Excel 2021, Excel 2024 or Microsoft 365. It isn't available in Excel 2016 or 2019.

```
=XLOOKUP(F2,A2:A6,D2:D6)
```

That's the whole formula: what to find, where to look, what to return. Exact match is the default, there's no column number to count, and the return column can be on either side.

![XLOOKUP arguments shown in the function tooltip](/images/blog/vlookup-vs-xlookup-vs-index-match-03.webp)

The last three arguments are optional.

**if_not_found** is the text to show when there's no match:

```
=XLOOKUP("PR-109",A2:A6,D2:D6,"Not on list")
```

**match_mode** sets the type of match. `0` is exact, `-1` takes the next smaller value and `1` the next larger. `2` turns on wildcards, which `XLOOKUP` ignores otherwise:

```
=XLOOKUP("*Cabinet*",B2:B6,D2:D6,"Not on list",2)    149.99
```

**search_mode** sets the direction. The default, `1`, starts at the top. `-1` starts at the bottom, which gets you the most recent entry in a list sorted by date. Take this order history, where the same chair was bought three times:

| | A | B | C |
|---|---|---|---|
| 9 | Order Date | Code | Price Paid |
| 10 | 01/05/2026 | PR-102 | 185.00 |
| 11 | 01/12/2026 | PR-101 | 42.75 |
| 12 | 02/03/2026 | PR-102 | 189.00 |
| 13 | 02/17/2026 | PR-104 | 149.99 |
| 14 | 03/09/2026 | PR-102 | 194.50 |
| 15 | 03/16/2026 | PR-101 | 44.00 |

```
=XLOOKUP("PR-102",B10:B15,C10:C15)                       185.00
=XLOOKUP("PR-102",B10:B15,C10:C15,"Not found",0,-1)      194.50
```

The first is the oldest price and the second is the latest. In older versions, `=LOOKUP(2,1/(B10:B15="PR-102"),C10:C15)` also returns the last match, though it's harder to explain to the next person who opens the file.

The modes `2` and `-2` run a binary search and need sorted data. On an unsorted list they can return wrong results, so I'd leave them alone unless you have a good reason.

`XLOOKUP` can also return several columns at once. Select all of them as the return range:

```
=XLOOKUP(F2,A2:A6,B2:D6)
```

For PR-104 this fills three cells with Filing Cabinet, Furniture and 149.99. The cells to the right must be empty, or you'll see `#SPILL!`.

For a two-way lookup, put one `XLOOKUP` inside another. On the shipping table, this gives the same 14.75:

```
=XLOOKUP(G2,A2:A5,XLOOKUP(H2,B1:E1,B2:E5))
```

## Approximate match lookups

So far an approximate match has been the thing to avoid. For tiers and bands, it's what you want. A commission table doesn't list every possible sales figure, only the point where each rate starts.

```
=VLOOKUP(B2,$F$2:$G$5,2,TRUE)
```

![Commission tier table with approximate match](/images/blog/vlookup-vs-xlookup-vs-index-match-04.webp)

Excel looks for the largest value that isn't above the sales figure. Linda Green sold 24,999, so she stays on 3%. John Smith sold exactly 25,000 and gets 4%.

The table has to follow two rules:

- Sort the first column from smallest to largest. If it isn't sorted, `VLOOKUP` can return a wrong rate without any error.
- Start with 0. Without that row, any figure below the first tier returns `#N/A`.

Write only the lower limit of each tier. A label such as "10,000 to 24,999" is text, and Excel can't compare it with a number.

With `XLOOKUP`, the same lookup uses match mode `-1`:

```
=XLOOKUP(B2,$F$2:$F$5,$G$2:$G$5,,-1)
```

The two commas in a row skip the "not found" text. This version doesn't need a sorted table, although a sorted one is easier to read.

Grades work the same way. With limits of 0, 60, 70, 80 and 90 for F, D, C, B and A, a score of 79.5 returns C. If your school rounds 79.5 up to 80, use `ROUND` on the score first.

Tax brackets need more care, because each rate applies only to the part of the income inside its bracket. Multiplying the whole income by the rate you looked up gives the wrong tax. Add a third column with the tax already due at the start of each bracket. These rates are made up:

| | F | G | H |
|---|---|---|---|
| 8 | Income from | Rate | Tax so far |
| 9 | 0 | 10% | 0 |
| 10 | 10,000 | 20% | 1,000 |
| 11 | 40,000 | 30% | 7,000 |

With the income in F14:

```
=VLOOKUP(F14,F9:H11,3,TRUE)
 +(F14-VLOOKUP(F14,F9:H11,1,TRUE))*VLOOKUP(F14,F9:H11,2,TRUE)
```

For 52,000, that's 7,000 plus 30% of the 12,000 above the limit, or 10,600. Taking 30% of the whole amount would give 15,600.

## Fixing #N/A errors

`#N/A` means Excel couldn't find the value. When you can see the value sitting in the list, the two cells aren't really the same. Compare them directly with `=F2=A5`. If that returns FALSE, work through this list.

![Checklist graphic: why a lookup returns #N/A](/images/blog/vlookup-vs-xlookup-vs-index-match-05.webp)

### Extra spaces

`PR-104 ` with a space at the end isn't `PR-104`. `=LEN(F2)` returns 7 where you'd expect 6. If the space is in the value you're looking up, use `TRIM` inside the formula:

```
=VLOOKUP(TRIM(F2),A2:D6,4,FALSE)    149.99
```

If the spaces are in the table, clean the table in a helper column instead. Data copied from a website may hold a non-breaking space, which `TRIM` leaves behind. The [text functions guide](/blog/excel-text-functions-clean-data/#trim-clean-and-the-hidden-non-breaking-space) shows how to remove it.

### Numbers stored as text

An account number typed as 1046 doesn't match the text "1046", even though they look identical. `=ISNUMBER(F10)` tells you which one you have. Then convert the lookup value to match the table:

```
=VLOOKUP(VALUE(F10),A10:B12,2,FALSE)    the table holds numbers
=VLOOKUP(F10&"",A10:B12,2,FALSE)        the table holds text
```

If you'll use the list again, it's better to [fix the column itself](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

### Different spellings

No setting will match "Filing Cabinet" with "File Cabinet". Look up a code instead of a name whenever there is one. If names are all you have, make a small [mapping table](/blog/excel-data-cleaning-checklist/#standardise-categories-and-spellings) with each spelling and the correct version, and look the value up there first.

### The value really is missing

Then the formula is right, and you only need a cleaner message. Use `IFNA`, available since Excel 2013:

```
=IFNA(VLOOKUP("PR-109",A2:D6,4,FALSE),"Not on list")
```

Many people use `IFERROR` for this. I prefer `IFNA`, because `IFERROR` hides every kind of error, including the ones you caused. In the next two formulas, the table stops at column C but asks for column 4:

```
=IFERROR(VLOOKUP("PR-104",A2:C6,4,FALSE),"Not on list")    Not on list
=IFNA(VLOOKUP("PR-104",A2:C6,4,FALSE),"Not on list")       #REF!
```

PR-104 is on the list. `IFERROR` says it isn't, while `IFNA` lets you see that the formula is broken.

Don't replace missing prices with 0 either, since the total will then look complete when it isn't. When I added supplier prices to [207 weekly order sheets for a purchase audit](/projects/purchase-audit-prices-added-to-200-weekly-order-sheets-by-sku/), the lines whose SKU wasn't on the price list were highlighted in red so the client could price them by hand.

## Comparison table

![Comparison table VLOOKUP vs INDEX/MATCH vs XLOOKUP](/images/blog/vlookup-vs-xlookup-vs-index-match-06.webp)

Here's how I'd choose:

- Everyone has Excel 2021, 2024 or Microsoft 365: `XLOOKUP`.
- Some people have Excel 2019 or older: `INDEX` and `MATCH`.
- A small, fixed table with the search column on the left: `VLOOKUP` is fine. Always type `FALSE`.
- Rates, grades and other bands: any of the three, with approximate match.

Speed rarely decides it. Microsoft's [performance notes](https://learn.microsoft.com/en-us/office/vba/excel/concepts/excel-performance/excel-tips-for-optimizing-performance-obstructions) put `VLOOKUP` about 5% ahead of `INDEX` and `MATCH`, which you won't notice on a normal sheet.

If a file is slow, there's more to gain from doing less searching. To bring back ten columns for each row, put `MATCH` in a helper column once and let ten `INDEX` formulas use its result. Limit the ranges to the rows you need as well.

There's no need to rewrite old files that work. If a `VLOOKUP` has given the right answer for years and nobody changes the table, leave it.

## XLOOKUP vs VLOOKUP: FAQ

### Is XLOOKUP better than VLOOKUP?

For most work, yes. It uses an exact match by default, looks in both directions and keeps working when columns are inserted. The one reason to avoid it is a reader with Excel 2019 or older.

### What happens if I open an XLOOKUP file in Excel 2016 or 2019?

You can usually still see the last calculated results, but the formula shows with `_xlfn.` in front of it. When that cell recalculates, you get `#NAME?`. For those readers, use `INDEX` and `MATCH`, or send a copy with the results pasted as values.

### Can I look up a value using two conditions?

Yes. Join them in a helper column to the left of the table, for example `=A2&"|"&B2`, and look up the two values joined in the same way. In Excel 2021 and later you can skip the helper column: `=XLOOKUP(1,(A2:A100="PR-102")*(B2:B100="North"),C2:C100)`.

### How do I return all the matches instead of the first one?

Lookup functions return one row. In Excel 2021 and later, use `=FILTER(C10:C15,B10:B15="PR-102")`, which lists all three prices from the order history. In older versions, filter the table or use a pivot table.

### Do these formulas work with a table on another sheet?

Yes. Click the other sheet while you're writing the formula and select the range, and Excel adds the sheet name: `=XLOOKUP(F2,'Price List'!$A$2:$A$6,'Price List'!$D$2:$D$6)`.

## Check your own lookups first

Open a file you rely on, press `Ctrl+F` and search for `VLOOKUP` with **Look in** set to **Formulas**. Check that each one ends in `FALSE`, or in `TRUE` with a sorted table. A missing last argument is the mistake most worth finding, because it gives you a wrong number instead of an error. For other formulas worth learning, see [25 essential Excel functions](/blog/essential-excel-functions/).

If a workbook has lookups that return errors, or lists that won't match, I can repair it for you. Have a look at my [Excel formulas service](/services/#formulas), or [send me a message](/contact/) with a sample file.
