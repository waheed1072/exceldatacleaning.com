---
title: "How to Remove Duplicates in Excel: 6 Methods, Including Fuzzy Matching"
description: "Six ways to find and remove duplicates in Excel without losing good records, plus how to catch near-duplicates, with a free practice workbook."
date: "2026-12-26"
category: "Excel"
---

It takes three clicks to remove duplicates in Excel. Working out what those clicks deleted takes longer, because Excel gives you a count and doesn't show you the rows.

Take the list of nine contacts in this article. If you match on email, the button removes three. One is a true copy, one is a customer's newest record, and one is a different person who has no email address. I'll show you how that happens and how to avoid it, with six methods for exact duplicates and a section on near-duplicates such as John Smith and Jon Smith.

The [free practice workbook](/downloads/remove-duplicates-in-excel.xlsx) has the same nine contacts and all the helper formulas. The people in it are invented.

**In this article**

1. [First decide: what counts as a duplicate?](#first-decide-what-counts-as-a-duplicate)
2. [Method 1: Remove Duplicates button](#method-1-remove-duplicates-button)
3. [Method 2: Highlight duplicates with conditional formatting](#method-2-highlight-duplicates-with-conditional-formatting)
4. [Method 3: Flag duplicates with COUNTIFS](#method-3-flag-duplicates-with-countifs)
5. [Method 4: UNIQUE function](#method-4-unique-function)
6. [Method 5: Advanced Filter](#method-5-advanced-filter)
7. [Method 6: Power Query](#method-6-power-query)
8. [Near-duplicates and fuzzy matching](#near-duplicates-and-fuzzy-matching)
9. [Remove duplicates in Excel: FAQ](#remove-duplicates-in-excel-faq)

If you only want to know which one to use:

| You want to | Use |
|---|---|
| Delete exact copies once | Method 1 |
| See the repeats before you decide | Method 2 or 3 |
| Keep the newest record | Method 3 or 6 |
| Get a separate list of unique values | Method 4 or 5 |
| Clean the same file every week or month | Method 6 |

## First decide: what counts as a duplicate?

Excel can only compare cells. You have to tell it which cells matter, and that depends on what the list is for.

![Example list showing exact and near duplicates](/images/blog/remove-duplicates-in-excel-01.webp)

Rows 2 and 4 are the same in every column, so one of them can go. The rest needs some thought. Mary Jones has two records with one email but different phones and addresses. Jon Smith in row 7 has John Smith's phone number. Linda Green appears twice, once without an email.

The columns you compare are called the **key**. Some common ones:

- **Whole row:** the safest choice, and it finds the least.
- **Email:** good for contact lists, as long as you deal with the blanks.
- **Phone:** good once every number is in the same format.
- **Name and address:** useful for mailing lists. Name alone is risky, because two people can share one.

Sometimes a repeat isn't a duplicate at all. In [one CRM project](/projects/crm-deal-database-cleaning-lead-list-merging-and-duplicates-removal/), several deals could share an email and all of them had to stay.

Then decide which record to keep. The first one in the list is what Excel gives you by default. The newest, or the one with the most columns filled in, is often better.

Before you start, save a copy of the file, and remove extra spaces with the [TRIM formula from my text functions guide](/blog/excel-text-functions-clean-data/#trim-clean-and-the-hidden-non-breaking-space). A space you can't see is enough to make two cells different.

## Method 1: Remove Duplicates button

1. Click any cell in the list.
2. Go to **Data > Remove Duplicates**.
3. Check that **My data has headers** is ticked.
4. Tick the columns that make up your key and click **OK**.

With every column ticked, the practice list loses one row, the second John Smith. That's correct.

Now undo it and tick only Email. Excel removes three rows:

![Remove Duplicates dialog and the result message](/images/blog/remove-duplicates-in-excel-02.webp)

Excel keeps the first row it finds for each key and deletes the whole of the others, including the columns you didn't tick. Mary's first row is from May, so her November record is gone. And because Excel treats two empty cells as equal, James White was removed as a copy of Linda Green.

You can prevent both:

- **Sort first.** Sort by Updated, newest to oldest, and the first row for each person is the one you want.
- **Set the blanks aside.** Filter the empty emails, move those rows to another sheet and check them by phone.

The button ignores upper and lower case. It does look at how a cell is displayed, though, so the same date shown as 3/8/2006 in one row and Mar 8, 2006 in another [counts as two different values](https://support.microsoft.com/en-us/excel/get-started/filter-for-unique-values-or-remove-duplicate-values). Give each column one format before you run it. If the button won't work on your list, check for subtotals or an outline, which have to be removed first.

`Ctrl+Z` brings the rows back, but only until you close the file.

## Method 2: Highlight duplicates with conditional formatting

This changes nothing in the data, so it's a good first look.

1. Select the cells to check, such as `A2:A10`.
2. Go to **Home > Conditional Formatting > Highlight Cells Rules > Duplicate Values**.
3. Leave **Duplicate** selected, pick a colour and click **OK**.

![Duplicates highlighted in a contact list](/images/blog/remove-duplicates-in-excel-03.webp)

Six names light up. The rule colours every copy, including the first, so don't delete everything that's red. You can filter by colour to see only those rows.

If you select several columns, this rule compares each cell with all the others. It doesn't compare rows. To find records where both name and phone are the same, use a formula:

1. Select `A2:E10`, starting from A2.
2. Choose **Conditional Formatting > New Rule > Use a formula to determine which cells to format**.
3. Enter the formula, click **Format** and choose a fill colour.

```
=COUNTIFS($A$2:$A$10,$A2,$C$2:$C$10,$C2)>1
```

Only rows 2 and 4 are coloured now. The `$` before the column letter in `$A2` makes the whole row follow the same test, which I explain under [mixed references](/blog/excel-cell-references-relative-absolute-mixed/#mixed-references). Linda isn't caught, because her phone number is written in two ways.

## Method 3: Flag duplicates with COUNTIFS

This is the method I'd choose for any list that matters. You get a column you can filter, read and check before a single row is deleted.

The basic version counts how many times a value has appeared so far:

```
=COUNTIF(B$2:B2,B2)
```

The first `B$2` is locked and the second `B2` isn't, so the range grows as you copy the formula down. In row 6 it becomes `B$2:B6`. The first record gets 1 and the next copy gets 2.

This longer one puts words in the cell and handles the empty emails:

```
=IF(B2="","No email",IF(COUNTIF(B$2:B$10,B2)=1,"",
 IF(COUNTIF(B$2:B2,B2)=1,"1st","Duplicate")))
```

![Helper column marking 'Duplicate' and '1st'](/images/blog/remove-duplicates-in-excel-04.webp)

For a key with more than one column, use `COUNTIFS` and add a pair for each. This flags a row when name and phone have both appeared before:

```
=IF(COUNTIFS(A$2:A2,A2,C$2:C2,C2)>1,"Duplicate","")
```

To keep the newest record without sorting, count how many records for the same email have a later date. If there are none, this is the newest:

```
=IF(B2="","No email",
 IF(COUNTIFS(B$2:B$10,B2,E$2:E$10,">"&E2)=0,"Newest","Older"))
```

Mary's May record is marked Older and her November one Newest. Both John Smith rows say Newest because their dates are the same, so remove the exact copies with Method 1 first. If you'd rather keep the most complete record, `=COUNTA(A2:E2)` counts the filled cells in each row.

When you've checked the flags, filter the ones you want to remove, copy them to a sheet called Removed, and then delete them from the list. I kept a [Removed sheet on a survey job](/projects/survey-data-cleaning-presentation-views-and-response-analysis/) for the same reason: anyone can look up what was taken out.

One warning about long numbers. `COUNTIF` reads text that looks like a number as a number, and Excel keeps only 15 digits. Two 16-digit account numbers that differ only at the end are counted as the same. This version compares the text itself:

```
=SUMPRODUCT(--(B$2:B2=B2))
```

It's slower, so save it for columns that need it.

## Method 4: UNIQUE function

`UNIQUE` leaves your data alone and writes a clean list somewhere else. You need Excel 2021, Excel 2024 or Microsoft 365.

```
=UNIQUE(A2:A10)
```

This returns six names: John Smith, Mary Jones, Peter Brown, Jon Smith, Linda Green and James White. The list updates when the data changes. Leave enough empty cells below the formula, or you'll get a `#SPILL!` error.

Give it several columns and it compares whole rows. `=UNIQUE(A2:E10)` returns eight records. Empty cells come back as 0 and the dates show as numbers until you format them. For a list of emails without the blank, filter first:

```
=UNIQUE(FILTER(B2:B10,B2:B10<>""))
```

That gives five emails. If you only need to know how many different values there are, put `COUNTA` around it: `=COUNTA(UNIQUE(A2:A10))` returns 6. In older versions, this gives the same answer when the range has no blanks:

```
=SUMPRODUCT(1/COUNTIF(A2:A10,A2:A10))
```

There's also a third argument that is easy to misread:

```
=UNIQUE(A2:A10,FALSE,TRUE)
```

With `TRUE` at the end, Excel returns only the values that appear exactly once: Peter Brown, Jon Smith and James White. John, Mary and Linda are left out completely. Use it to find customers who ordered once, for example. Don't use it to clean a list.

## Method 5: Advanced Filter

Advanced Filter does a similar job in versions that don't have `UNIQUE`.

1. Click a cell in the list and go to **Data > Advanced**, in the Sort & Filter group.
2. Choose **Copy to another location**.
3. Check the **List range**, including the header row: `$A$1:$E$10`.
4. Leave **Criteria range** empty.
5. Click in **Copy to** and pick an empty cell on the same sheet, such as `H1`.
6. Tick **Unique records only** and click **OK**.

The practice list gives you eight records under a copy of the headers. As with `UNIQUE`, the original stays as it was.

Include the header row in the list range. Excel always treats the first row as a heading, so if you start from row 2, John Smith becomes the heading and then appears again below it.

To put the result on a different sheet, open Advanced Filter from *that* sheet and then select the list. The result doesn't update, so run it again when the data changes.

## Method 6: Power Query

Use Power Query when the same kind of list keeps coming back. You set up the steps once and refresh them. It's built into Excel 2016 and later on Windows.

1. Click in the list, press `Ctrl+T` to make it a table, and choose **Data > From Table/Range**.
2. Right-click the Email column and choose **Transform > Trim**, then **Transform > lowercase**. Power Query is case-sensitive, so `John@example.com` and `john@example.com` would count as two people without this.
3. Go to **Add Column > Custom Column**, name it Key and enter the formula below.
4. Sort Updated in descending order.
5. Select the Key column and choose **Home > Remove Rows > Remove Duplicates**.
6. Click **Close & Load**.

The formula for step 3 uses the email, or the phone number when there's no email:

```
if [Email] = null then [Phone] else [Email]
```

![Power Query editor with Remove Duplicates step](/images/blog/remove-duplicates-in-excel-05.webp)

The nine rows are now seven. Mary's November record is kept and James White is still there. When new contacts are added to the table, choose **Data > Refresh All** and the steps run again.

There's a catch in step 4. Power Query doesn't promise to respect your sort order when it removes duplicates, so it may keep an older record. Click the Sorted Rows step and put `Table.Buffer` around the formula in the formula bar:

```
= Table.Buffer(Table.Sort(#"Added Custom",{{"Updated", Order.Descending}}))
```

This holds the sorted table in memory before the next step reads it. Microsoft [suggests it](https://learn.microsoft.com/en-us/power-query/common-issues) but says it helps "in some cases", so I'd still compare a few records with the Newest flag from Method 3.

For the choice between this and a macro, see [Power Query vs VBA](/blog/power-query-vs-vba/).

## Near-duplicates and fuzzy matching

Seven rows are left, but there are only five people. Jon Smith and the second Linda Green got through, because none of the six methods can match text that is written differently.

Start by making the text the same. In the practice workbook, column F takes the symbols out of the phone number and keeps the last 10 digits:

```
=RIGHT(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(
 C2,"(",""),")",""),"-",""),".","")," ",""),10)
```

Now `(512) 555-0142` and `512-555-0142` are both 5125550142. `=COUNTIF(F$2:F$10,F2)` shows three records for that number and two for Linda's. This is made for US numbers without extensions.

You can do the same with addresses. This one makes the text lower case, removes full stops and shortens "street":

```
=TRIM(SUBSTITUTE(SUBSTITUTE(LOWER(TRIM(D2)),".","")&" "," street "," st "))
```

`12 Oak Street` and `12 Oak St.` both become `12 oak st`. Add another `SUBSTITUTE` for road, avenue and any other word your list needs. The extra space at the end is there so the formula also finds "street" when it's the last word.

Cleaned keys like these can catch a lot, and you can see why two records matched. What they can't fix is spelling. For that, Power Query has fuzzy matching, which scores how similar two texts are. Microsoft lists it for Excel for Microsoft 365. In other versions, open the Merge window and see if the tick box is there.

To compare a list with itself:

1. In Power Query, choose **Add Column > Index Column > From 1**.
2. Select Name and Address, choose **Add Column > Merge Columns** with a space between them, and call the result Match.
3. Go to **Home > Merge Queries** and pick the same query as the second table. It's marked "(Current)".
4. Click the Match column in both tables and keep **Left Outer** as the join.
5. Tick **Use fuzzy matching to perform the merge** and open the options.
6. Click **OK**, then expand the new column and take only Index and Match. Untick **Use original column name as prefix**, and the new columns are called Index.1 and Match.1.
7. Add a custom column with `[Index.1] > [Index]` and keep the TRUE rows. This removes each record's match with itself and leaves every pair once.

![Fuzzy Merge options with similarity threshold](/images/blog/remove-duplicates-in-excel-06.webp)

The **similarity threshold** runs from 0 to 1, and the [default is 0.80](https://support.microsoft.com/en-us/excel/create-a-fuzzy-match-power-query). At 1, only exact matches count, apart from small things like upper and lower case. If pairs you know about are missing, lower it a little at a time. If the result fills up with unrelated people, raise it.

For short forms such as St and Street, or MSFT and Microsoft, the **Transformation table** option helps. It's a small table with two columns named From and To, and Power Query treats each pair as the same word.

Don't delete anything straight from a fuzzy result. Treat it as a list of questions, and look at these pairs yourself:

- people at the same address with similar names, who may be father and son
- addresses that differ only in a flat or unit number
- branches of one company
- short names, where one different letter is a big part of the text

If a second field agrees, such as phone or email, the match is probably real. If nothing else agrees, keep both and ask someone who knows the customers.

## Remove duplicates in Excel: FAQ

### How do I remove duplicates in Excel but keep the first one?

The Remove Duplicates button already does that. It keeps the first row for each key, so sort the list first to put the record you want on top.

### How can I find duplicates in Excel without deleting them?

Use **Conditional Formatting > Duplicate Values** to colour them, or `=COUNTIF(A$2:A$10,A2)>1`, which shows TRUE for every value that appears more than once.

### Why does Excel not find duplicates I can see?

Usually there's an extra space, a non-breaking space or a number stored as text. Compare the two cells with `=A2=A4`. If the answer is FALSE, check `=LEN(A2)` and `=LEN(A4)`.

### Can I remove duplicates across two sheets?

Yes. Next to the second list, use `=COUNTIF(Sheet1!A$2:A$500,A2)>0`. TRUE means the value is already on Sheet1, so you can filter and remove it.

## Count before and after

Write down the number of rows before you start. When you finish, the rows you kept plus the rows on your Removed sheet should add up to it. If they don't, go back to your copy.

You can try all of this on the [practice workbook](/downloads/remove-duplicates-in-excel.xlsx) first. Duplicates are one step of a bigger job, and the [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/) shows what should come before and after.

If your list has thousands of near-duplicates, checking them takes time and care. I can do that for you. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample and tell me which record you want to keep.
