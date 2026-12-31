---
title: "Excel Data Cleaning: A Complete Step-by-Step Checklist"
description: "Eight steps to turn a messy list into data you can trust, with formulas, common mistakes and a free practice workbook."
date: "2026-12-24"
category: "Excel"
---

A messy list usually looks fine until you try to use it. The pivot table shows Texas twice, a lookup misses customers you can see on the screen, and the total is lower than it should be because some of the amounts are text.

Excel data cleaning is the work of finding and fixing those problems before they reach a report. I've been working with Excel for about 20 years, and I follow roughly the same order on most jobs. The order matters: extra spaces hide duplicates, for example, so spaces have to go first.

You can follow along with the [free practice workbook](/downloads/excel-data-cleaning-practice.xlsx). It has a small messy order list, the formulas from this article and a checklist you can fill in for your own files. All the names in it are invented.

New to Excel? Read [Excel basics](/blog/excel-basics-workbooks-worksheets-cells-ranges/) first.

**In this article**

1. [Before you start: back up and understand the data](#before-you-start-back-up-and-understand-the-data)
2. [Remove blank rows and columns safely](#remove-blank-rows-and-columns-safely)
3. [Fix extra spaces, line breaks and case](#fix-extra-spaces-line-breaks-and-case)
4. [Split and merge columns](#split-and-merge-columns)
5. [Fix numbers and dates stored as text](#fix-numbers-and-dates-stored-as-text)
6. [Find and remove duplicates](#find-and-remove-duplicates)
7. [Standardise categories and spellings](#standardise-categories-and-spellings)
8. [Validate and document the result](#validate-and-document-the-result)
9. [Excel data cleaning FAQ](#excel-data-cleaning-faq)

## Before you start: back up and understand the data

Save the original file under its own name and don't touch it again. Then make a working copy with at least two sheets: **Raw**, which holds the data exactly as it arrived, and **Clean**, which holds the result. If something goes wrong in step 6, you can go back to Raw and check what the row looked like.

![Original vs working copy sheet tabs (Raw / Clean)](/images/blog/excel-data-cleaning-checklist-01.webp)

Next, find out what you have:

- Press `Ctrl+End` to jump to the last used cell. If it lands on row 60,000 and your list ends at row 900, there is leftover formatting or stray data further down.
- Count the records in a column that should always be filled: `=COUNTA(Raw!A2:A5000)`. Write the number down, because you'll need it in step 8.
- Check that there is one header row, with no merged cells and no repeated column names.
- For each column, decide what a correct value looks like. "Order Date: a real date in 2026" is something you can test later. "Dates look OK" isn't.

If the file has a total, such as the sum of all amounts, note that too.

## Remove blank rows and columns safely

Blank rows can cut a list in two. Excel may stop at the gap when you sort, filter or build a pivot table, and everything below it is left out.

The quick method you'll see everywhere is **Home > Find & Select > Go To Special > Blanks**, followed by **Delete > Entire row**. Be careful with it. That command selects every blank *cell*, so a customer with no email address gets deleted along with the rows that are really empty.

![Go To Special dialog with Blanks selected](/images/blog/excel-data-cleaning-checklist-02.webp)

It's safer to test the whole row. In a spare column next to the data, enter:

```
=COUNTA(A2:E2)
```

Copy it down, turn on the filter (`Ctrl+Shift+L`) and show only the rows where the result is 0. Those rows are completely empty, so you can select and delete them. Then clear the filter and delete the helper column.

Go To Special is still useful when you select just one column first. Select the Email column, choose Blanks, and you can colour all the missing emails in one go.

For columns, look at the header and the count. A column with a header and no values may still be needed by the system the file is going into, so ask before you delete it.

## Fix extra spaces, line breaks and case

Excel treats `John Smith` and `John Smith ` (with a space at the end) as two different values. You can't see the difference, but lookups and duplicate checks can.

Three functions do most of this work:

| Function | What it does |
|---|---|
| `TRIM` | Removes spaces at the start and end, and leaves single spaces between words |
| `CLEAN` | Removes line breaks and other non-printing characters |
| `PROPER` | Changes `john SMITH` to `John Smith` |

Data copied from websites often contains a non-breaking space, character 160, and `TRIM` doesn't remove it. If `TRIM` seems to do nothing, that's usually why. Swap it for a normal space first:

```
=PROPER(TRIM(CLEAN(SUBSTITUTE(A2,CHAR(160)," "))))
```

![Messy names before and after cleaning](/images/blog/excel-data-cleaning-checklist-03.webp)

One catch with `CLEAN`: it deletes a line break without putting a space in its place, so an address on two lines becomes `12 Oak StreetAustin`. When a cell has line breaks, replace them with a space before anything else: `SUBSTITUTE(A2,CHAR(10)," ")`.

`PROPER` also needs checking by eye. It turns McDonald into Mcdonald and IBM into Ibm. For emails use `LOWER`, and for state codes use `UPPER`. My guide to [Excel text functions](/blog/excel-text-functions-clean-data/#changing-case) has fixes for these names.

If you'd rather not use formulas, Find & Replace (`Ctrl+H`) can fix double spaces. Type two spaces in the first box and one in the second, then click Replace All until Excel finds nothing more.

When the formulas are right, copy the results and paste them back with **Paste Special > Values**. Otherwise the clean column breaks when you delete the messy one.

## Split and merge columns

A full address in one cell can't be sorted by city or filtered by state. Split it when you'll need the parts separately.

**Text to Columns** suits data with a consistent separator. Say cell B2 contains `48 Hill Road, Boston, MA, 02108`:

1. Insert enough empty columns to the right, because Text to Columns overwrites whatever is there.
2. Select the column and go to **Data > Text to Columns > Delimited > Next**.
3. Tick **Comma** and click **Next**.
4. Click the ZIP column in the preview and set it to **Text**. If you skip this, 02108 becomes 2108.
5. Click **Finish**, then run `TRIM` on the new columns to remove the space that followed each comma.

![Address column split into four columns](/images/blog/excel-data-cleaning-checklist-04.webp)

**Flash Fill** (Excel 2013 and later) works from an example. Type `John` next to `John Smith`, press Enter, then press `Ctrl+E`. It's fast for names, but it guesses the pattern, so scroll through the results. Middle names and "Smith, John" entries often go wrong.

If you need the split to update when the data changes, use a formula. For a simple two-part name:

```
First name:  =LEFT(A2,FIND(" ",A2)-1)
Last name:   =MID(A2,FIND(" ",A2)+1,100)
```

Excel 2024 and Microsoft 365 also have `TEXTSPLIT`, which does the address in one step: `=TEXTSPLIT(B2,", ")`.

To go the other way, for a mail merge address line for example, use `TEXTJOIN` (Excel 2019 and later). With `TRUE` as the second argument it skips empty cells, so you don't get two commas in a row:

```
=TEXTJOIN(", ",TRUE,C2,D2,E2,F2)
```

In older versions, `=C2&", "&D2&", "&E2&", "&F2` does the same job but doesn't skip the blanks. For middle names, titles and addresses with missing commas, see my guide to [splitting and combining columns](/blog/split-combine-columns-excel/).

## Fix numbers and dates stored as text

If a column of amounts adds up to 0, or to less than you expect, some of the numbers are probably text. Look for left-aligned values and small green triangles in the corner of the cells.

![Numbers stored as text with the green triangle and convert menu](/images/blog/excel-data-cleaning-checklist-05.webp)

You have several ways to fix them:

- **Convert to Number.** Select the cells, click the yellow warning icon and choose Convert to Number. This is fine for small lists.
- **Paste Special.** Type 1 in an empty cell and copy it. Select the amounts, then choose **Paste Special > Multiply**. Leave blank cells out of the selection, because they can turn into zeros.
- **A formula.** `=VALUE(E2)` works when the text matches your computer's regional settings. `=NUMBERVALUE(E2,".",",")` is safer for files from other countries, since you tell it which character is the decimal point and which separates thousands.

Leave ZIP codes, phone numbers and account numbers as text. You never add them up, converting them removes leading zeros, and Excel only keeps 15 digits of a long number.

Dates need more care, because a wrong date can still look right. If a file uses mm/dd/yyyy and your computer expects dd/mm/yyyy, 03/15/2026 stays as text, which you'll notice. But 03/04/2026 quietly becomes April 3 instead of March 4.

To convert a column of text dates, select it and open **Data > Text to Columns**. Click Next twice, choose **Date**, and pick the order the text is in *now* (MDY for 03/15/2026). Click Finish and format the column as `mm/dd/yyyy`.

`=DATEVALUE(D2)` also works, but it depends on regional settings too. For text that is always in the form mm/dd/yyyy, this formula gives the same answer on every computer:

```
=DATE(RIGHT(D2,4),LEFT(D2,2),MID(D2,4,2))
```

To test the result, use `=ISNUMBER(D2)`. Real dates are numbers in Excel, so anything that returns FALSE is still text.

## Find and remove duplicates

First decide what a duplicate is in your data. In an order list, the same customer appearing twice is normal. The same customer with the same date and the same amount probably isn't.

I like to flag the repeats before deleting anything. With email in G, order date in H and amount in I:

```
=IF(COUNTIFS(G$2:G2,G2,H$2:H2,H2,I$2:I2,I2)>1,"Repeat","")
```

The first record stays empty and later copies are marked "Repeat". Filter on that word and look at the rows. In the practice workbook, the formula catches Mary Jones's repeated order but keeps both of John Smith's, because they're separate orders.

Once you're satisfied, delete the flagged rows, or use **Data > Remove Duplicates** and tick the same columns.

![Remove Duplicates dialog with chosen key columns](/images/blog/excel-data-cleaning-checklist-06.webp)

Remove Duplicates keeps the first row it finds and deletes the others without showing them to you. If you want the newest record, sort by date, newest first, before you run it.

The key column won't always be complete. On [one CRM project](/projects/crm-deal-database-cleaning-lead-list-merging-and-duplicates-removal/) I had to remove duplicates across five old customer lists. Email was the key, and where a record had no email I used the formatted phone number instead.

If you only need a list of the different values, `=UNIQUE(G2:G500)` gives you one in Excel 2021 and later.

None of these tools will match `Jon Smith, 12 Oak St` with `John Smith, 12 Oak Street`. For near-duplicates like that, sort by another field such as email or phone and compare the neighbours, or use fuzzy matching in Power Query. My guide to [removing duplicates in Excel](/blog/remove-duplicates-in-excel/#near-duplicates-and-fuzzy-matching) shows the steps.

## Standardise categories and spellings

To Excel, `TX` and `Texas` are two different places. Any report by state will show both.

Start by listing what's really in the column. The filter drop-down shows every spelling, and so does a quick pivot table. Then make a small **Mapping** sheet, with each spelling you found in column A and the one you want in column B.

![Mapping table that turns variants into one standard value](/images/blog/excel-data-cleaning-checklist-07.webp)

Now look up each value:

```
=XLOOKUP(E2,Mapping!$A$2:$A$20,Mapping!$B$2:$B$20,"CHECK")
```

`XLOOKUP` needs Excel 2021 or Microsoft 365. In older versions this does the same:

```
=IFERROR(INDEX(Mapping!$B$2:$B$20,MATCH(E2,Mapping!$A$2:$A$20,0)),"CHECK")
```

Any spelling that isn't in your mapping comes back as CHECK, so nothing slips through. Add it to the table and the formula picks it up. If the same kind of file arrives every month, the mapping is ready for next time.

For one or two values, Find & Replace is enough. Open **Options** and tick **Match entire cell contents** first. Without it, replacing `NY` with `New York` will also change the middle of `SUNNYVALE`.

## Validate and document the result

Before you send the file, prove that nothing went missing. Compare the clean sheet with the numbers you wrote down in step 1:

| Check | Raw | Removed | Expected | Clean |
|---|---|---|---|---|
| Orders | 8 | 1 | 7 | 7 |
| Total amount | 8,141.50 | 980.00 | 7,161.50 | 7,161.50 |

These are the figures from the practice workbook. If the last two columns don't agree, stop and find out why. The row count comes from `COUNTA` and the total from `SUM`, so the check takes a minute.

Then look for what's still missing. Select the data, choose **Home > Conditional Formatting > New Rule > Use a formula**, and enter `=LEN(TRIM(A2))=0` with a fill colour (A2 should be the first cell of your selection). Every empty cell lights up. Don't fill these gaps with guesses. List them and ask the person who owns the data.

Keep a **Change Log** sheet too, with one line per step: what you changed, in which column and in how many rows. When you delete records, consider moving them to a separate sheet. On a [survey cleaning job](/projects/survey-data-cleaning-presentation-views-and-response-analysis/) I kept the duplicate and screened-out responses on a Removed sheet, so the client could see exactly what had been taken out.

If people will keep typing into the file, add **Data > Data Validation**. A drop-down list for State and a date range for Order Date prevent most of the problems you've just fixed. I show how to set them up in my guide to [drop-down lists and data validation](/blog/excel-data-validation-drop-down-list/). Validation doesn't check values that are pasted in, though, so repeat the checks now and then.

![One-page data cleaning checklist](/images/blog/excel-data-cleaning-checklist-08.webp)

## Excel data cleaning FAQ

### What is the first step in cleaning data in Excel?

Make a copy and leave the original alone. Then count the rows and note any totals, so you can check the result at the end.

### How do I clean data in Excel without formulas?

Use Find & Replace for spaces, Text to Columns for splitting and dates, and Remove Duplicates for repeats. Power Query does all of this too, and it remembers the steps.

### Why does TRIM not remove all the spaces?

The cell probably contains non-breaking spaces, which are common in data copied from web pages. Use `=TRIM(SUBSTITUTE(A2,CHAR(160)," "))`.

### Should I use formulas, Power Query or VBA?

Formulas are fine for a one-time list. If the same file comes back every week or month, Power Query saves you from repeating the work. I compare the last two in [Power Query vs VBA](/blog/power-query-vs-vba/).

### Can Excel handle very large files?

A worksheet holds 1,048,576 rows. Files with more than that can be loaded through Power Query into the Data Model, or split before you open them.

## Clean one column at a time

You don't have to do the whole file in one sitting. Download the [practice workbook](/downloads/excel-data-cleaning-practice.xlsx), work through the eight steps on the small list, and then try them on a copy of your own data.

If your file is too big or too messy to do by hand, that's the work I do every day. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample file and I'll tell you what it needs.
