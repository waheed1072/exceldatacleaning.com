---
title: "Data Validation in Excel: Drop-Down Lists and Rules That Stop Bad Data"
description: "How to create a drop-down list in Excel, make one list depend on another, and set rules for numbers, dates and IDs, with a free practice workbook."
date: "2026-12-31"
category: "Excel"
---

Three people fill in the same order sheet. One types "USA", another "United States", and the third leaves a space at the end. Your report by country now has three lines for one country, and someone has to clean it up every month.

An Excel drop-down list prevents that, because everyone picks from the same names. It's one part of a feature called data validation, which can also refuse a quantity of 0, a date in the wrong year or an order number that's already used.

You can try every rule in the [free practice workbook](/downloads/excel-data-validation-drop-down-list.xlsx). The orders, names and phone numbers are invented.

**In this article**

1. [Create a drop-down list](#create-a-drop-down-list)
2. [Dependent drop-downs](#dependent-drop-downs)
3. [Number, date and text-length rules](#number-date-and-text-length-rules)
4. [Custom formula rules](#custom-formula-rules)
5. [Input messages and error alerts](#input-messages-and-error-alerts)
6. [Find invalid data](#find-invalid-data)
7. [Copy or remove validation](#copy-or-remove-validation)
8. [Excel drop-down list FAQ](#excel-drop-down-list-faq)

## Create a drop-down list

Select the cells where people will type, without the header. Then go to **Data > Data Validation**, and under **Allow** choose **List**. What you put in the **Source** box decides how easy the list is to change later.

![Data Validation dialog creating a list](/images/blog/excel-data-validation-drop-down-list-01.webp)

### Type the values

For a short list that won't change, type the values with commas between them:

```
Yes,No,Pending
```

Some regional settings use a semicolon instead of a comma. A typed list is also strict about capitals, so "yes" is refused when the list says "Yes".

### Use a range

For anything longer, keep the values on their own sheet. In the workbook, the countries are on a sheet called Lists, and the source is:

```
=Lists!$A$2:$A$4
```

You don't have to type it. Click in the Source box, go to the Lists sheet and select the cells. In Excel 2007 and earlier the list had to be on the same sheet or have a name.

### Use a table, so the list grows

With a plain range, a fourth country in A5 won't appear in the drop-down. To fix that, click inside the list and press `Ctrl+T` before you create the rule. Then select the whole column of the table, without its header, as the source. When you add a country directly below the table, the drop-down gets it too.

The Source box doesn't accept a table reference such as `=Countries[Country]`. If you'd rather use one, choose **Formulas > Define Name**, name it CountryList, and enter `=Countries[Country]` in **Refers to**. The source is then `=CountryList`. My [guide to Excel tables](/blog/excel-tables-guide/) explains these references.

## Dependent drop-downs

Here the second list changes with the first. Choose Canada, and the City column offers only Canadian cities.

![Dependent drop-down in action](/images/blog/excel-data-validation-drop-down-list-02.webp)

### With INDIRECT and names

This works in every version, and each row can have a different country.

1. On the Lists sheet, put each country in a header with its cities below it. The workbook uses `C1:E4`.
2. Select `C1:E4` and choose **Formulas > Create from Selection**. Tick only **Top row** and click **OK**. Excel makes one named range for each country.
3. Select the City cells, starting from D2, and create a list with this source:

```
=INDIRECT(SUBSTITUTE(C2," ","_"))
```

A name can't contain a space, so Excel calls the range `United_States`. `SUBSTITUTE` makes the same change to the text in C2, and `INDIRECT` turns that text into the range.

If C2 is empty when you click **OK**, Excel says the source currently evaluates to an error. That's expected. Click **Yes**.

Two weak points remain:

- If someone changes the country later, the old city stays. Boston can end up in Canada. **Circle Invalid Data**, which I'll come to below, finds these rows.
- While the country is empty and **Ignore blank** is ticked, Excel accepts any city. Untick it for the City column if that matters to you.

If your columns have different lengths, make sure the named ranges don't include empty cells. With **Ignore blank** ticked, a blank cell in a named list lets any value through.

### With FILTER

In Excel 2021 and Microsoft 365 you can keep all the cities in one table with two columns, Country and City. That's easier to maintain than a column for each country.

It suits an entry form with one country cell. Say the form has the country in B2 and the city in B3. Put this in J2 on the Lists sheet:

```
=SORT(FILTER(Cities[City],Cities[Country]=Form!$B$2,"Choose a country"))
```

With Canada in B2, it returns Calgary, Toronto and Vancouver. The source for the drop-down in B3 is:

```
=Lists!$J$2#
```

The `#` means the whole result, however long it is. You can't put `FILTER` straight into the Source box, which needs a range. For a list with many rows, I'd stay with `INDIRECT`.

## Number, date and text-length rules

These rules are in the same window. Change **Allow** and fill in the limits.

**Whole number.** For Quantity, choose **between**, 1 and 500. Excel refuses 0, 501 and 12.5, and also text such as "12 pcs". For prices, use **Decimal**.

**Date.** To accept order dates from the start of 2026 up to today, choose **between** and enter:

```
Start date:  =DATE(2026,1,1)
End date:    =TODAY()
```

`DATE` avoids any confusion between mm/dd and dd/mm. The rule also refuses dates that don't exist, such as 02/30/2026, because Excel reads them as text.

**Text length.** For 10-digit phone numbers, format the column as **Text** first, then choose **equal to** and 10. `5125550142` is accepted. `512-555-0142` has 12 characters and isn't.

Text length counts characters and doesn't care what they are. `512555O142`, with a letter O in it, is 10 characters long and gets through. To ask for a number as well, choose **Custom** and enter:

```
=AND(LEN(F2)=10,ISNUMBER(--F2))
```

The two minus signs turn text into a number, which fails if there's a letter in it.

The limits can also be cells, for example `=$K$1`. Then you can change the maximum without opening the rule. Don't leave K1 empty, though. With **Ignore blank** ticked, a rule that points to an empty cell accepts everything.

## Custom formula rules

Choose **Custom** and write a formula that gives TRUE for a good entry and FALSE for a bad one. Write it for the first cell of your selection, and Excel adjusts it for the others. The `$` signs matter here, as they do in [conditional formatting rules](/blog/excel-conditional-formatting/#where-to-put-the-signs).

### No duplicates

Select `A2:A200` and enter:

```
=COUNTIF($A$2:$A$200,A2)=1
```

![Custom rule blocking a duplicate ID](/images/blog/excel-data-validation-drop-down-list-03.webp)

When you type an ID, Excel counts it in the column. The new entry counts too, so 1 means it's unique and 2 means it's already there.

`COUNTIF` reads long numbers as numbers, even if they're stored as text, and only the first 15 digits count. Two 16-digit numbers that differ in the last digit look the same to it. For those, use `=SUMPRODUCT(--($A$2:$A$200=A2))=1`.

### Must start with a code

Every order number here begins with ORD- and has four digits:

```
=LEFT(A2,4)="ORD-"
```

This accepts "ord-1005" as well. If capitals matter, use `=EXACT(LEFT(A2,4),"ORD-")`.

A cell can hold only one rule, so join the tests with `AND`. The workbook checks the code, the length and duplicates together:

```
=AND(LEFT(A2,4)="ORD-",LEN(A2)=8,COUNTIF($A$2:$A$200,A2)=1)
```

### Weekdays only

For a ship date that can't fall on a weekend or before the order date in B2:

```
=AND(G2>=B2,WEEKDAY(G2,2)<6)
```

With 2 as the second argument, `WEEKDAY` numbers Monday as 1 and Sunday as 7. 01/09/2026 is a Friday and passes. 01/10/2026 is a Saturday, so it's refused.

If a custom rule refuses everything, paste the formula into a spare column and copy it down. You'll see which rows give FALSE or an error.

## Input messages and error alerts

Excel's standard error message says only that the value doesn't match the restrictions. The person typing still doesn't know what you want. The other two tabs of the window let you tell them.

![Error alert shown after invalid entry](/images/blog/excel-data-validation-drop-down-list-04.webp)

The **Input Message** appears when the cell is selected, before anything is typed. Use it where the format isn't obvious, such as "10 digits, no spaces or dashes". On every column it gets in the way.

The **Error Alert** appears after a wrong entry. It has three styles:

| Style | Buttons | Can the wrong value stay? |
|---|---|---|
| Stop | Retry, Cancel | No |
| Warning | Yes, No, Cancel | Yes, if the person clicks Yes |
| Information | OK, Cancel | Yes, if the person clicks OK |

I'd use Stop for codes, categories and dates, where a wrong value breaks the report. Warning is better when an unusual value may be right, such as an order for 600 units.

Write what to do, for example "Enter a whole number from 1 to 500". And leave **Show error alert after invalid data is entered** ticked. Without it, Excel accepts anything and says nothing.

## Find invalid data

Validation checks what people type. [Microsoft says](https://support.microsoft.com/en-us/excel/more-on-data-validation) the messages don't appear when data is copied or filled into a cell, and values that were there before you made the rule aren't reported either.

To find them, click the small arrow next to **Data Validation** and choose **Circle Invalid Data**. Excel draws a red circle around each cell that breaks its rule. Correct the value and the circle goes away. **Clear Validation Circles** removes them all.

The Pasted sheet in the workbook has six orders with mistakes already in them. Seven cells should be circled:

| Cell | Value | Problem |
|---|---|---|
| A2 and A3 | ORD-1001 | The same ID twice, so both are marked |
| D4 | Boston | The country is Canada |
| E5 | 12.5 | Not a whole number |
| F6 | 117496012 | Only 9 digits |
| G6 | 01/17/2026 | A Saturday |
| C7 | USA | Not in the list |

There's a catch. An ordinary paste from another Excel cell replaces the rule along with the value, so there's nothing left to check and no circle. Ask people to use **Paste Special > Values**, which keeps the rule. If you suspect that some rules are gone, put them back first and then draw the circles.

On a long list, a count is easier than looking for circles. This one gives 1, for "USA":

```
=SUMPRODUCT((C2:C200<>"")*(COUNTIF(Lists!$A$2:$A$4,C2:C200)=0))
```

If the count is high, clean the column before you add the rule. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/#standardise-categories-and-spellings) shows how to replace several spellings with one.

## Copy or remove validation

To copy a rule without the value or the colours:

1. Copy a cell that has the rule.
2. Select the new cells.
3. Choose **Paste Special > Validation** and click **OK**.

To change a rule everywhere, select one of its cells, open **Data Validation** and tick **Apply these changes to all other cells with the same settings**.

To remove a rule, select the cells, open **Data Validation**, click **Clear All** and then **OK**. The values stay. If the cells have different rules, Excel first asks whether to erase the current settings and continue.

When you take over someone else's file, **Home > Find & Select > Data Validation** selects every cell on the sheet that has a rule. That's a quick way to see what's checked and what isn't.

## Excel drop-down list FAQ

### Why is Data Validation greyed out?

The sheet may be protected, you may be in the middle of editing a cell, or several sheets may be selected together. Press `Esc`, ungroup the sheets, and check **Review > Unprotect Sheet**.

### Why doesn't the drop-down arrow appear?

It shows only when the cell is selected. If it's still missing, open the rule and check that **In-cell dropdown** is ticked.

### Can I search in a drop-down list by typing?

In Microsoft 365, yes. Type a few letters and the list shows the matches. Older versions, including my Office 2021, show the whole list, so keep it sorted.

### Can I choose more than one item?

Not with data validation alone, which holds one choice per cell. You'd need a macro, or a separate column for each choice. Separate columns are easier to count and filter.

### Does data validation protect my sheet?

No. Anyone who can edit the sheet can paste over a rule or clear it. It helps careful people avoid mistakes. For real protection, lock the cells as well.

## Start with the column you fix most often

Think of the column you have to correct every month, and give it a drop-down list first. The [practice workbook](/downloads/excel-data-validation-drop-down-list.xlsx) has all the rules on one sheet, ready to copy.

Sometimes rules on a sheet aren't enough. For [a credit union database](/projects/data-entry-form-with-dropdown-lists-for-a-credit-union-prospect-database/) with 693 columns, I built a form with 12 fields and five drop-down lists, and a Save button that warns when a key field is empty.

If you need a sheet or form that other people can fill in without breaking it, see my [data entry service](/services/#data-entry), or [send me a message](/contact/) and tell me what goes wrong now.
