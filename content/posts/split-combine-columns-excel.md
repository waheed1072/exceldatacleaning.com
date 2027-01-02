---
title: "Split and Combine Columns in Excel: Text to Columns, Flash Fill and Formulas"
description: "How to split cells in Excel with Text to Columns, Flash Fill, formulas and Power Query, and how to join columns without double commas. Free practice workbook."
date: "2026-12-28"
category: "Excel"
---

Someone sends you a list with the full name in one column and the full address in another. You need to sort it by last name, or count the customers in each state, and you can't, because Excel only sees one long piece of text in each cell.

There are four ways to split cells in Excel, and the right one depends mostly on whether you'll have to do it again:

| Your situation | Use |
|---|---|
| One-time job, same separator in every row | Text to Columns |
| One-time job, easy pattern | Flash Fill |
| The data will change, or the rows aren't all alike | Formulas |
| The same file comes every week or month | Power Query |

This article covers all four, then goes the other way and joins columns together. The examples are in the [free practice workbook](/downloads/split-combine-columns-excel.xlsx), and all the names and addresses in it are invented.

**In this article**

1. [Text to Columns: delimited](#text-to-columns-delimited)
2. [Text to Columns: fixed width](#text-to-columns-fixed-width)
3. [Flash Fill](#flash-fill)
4. [Splitting names with formulas](#splitting-names-with-formulas)
5. [Splitting full addresses](#splitting-full-addresses)
6. [Combining columns](#combining-columns)
7. [Power Query split by delimiter](#power-query-split-by-delimiter)
8. [Split cells in Excel: FAQ](#split-cells-in-excel-faq)

## Text to Columns: delimited

A delimiter is the character between two pieces of data, such as a comma, a tab or a semicolon. Here is an export where everything landed in column A:

```
1001,John Smith,Sales,Austin
1002,Mary Jones,,Boston
1003,Linda Green,Support,Dallas
1004,"Brown, Peter",Support,New York
```

1. Select the column. Text to Columns works on one column at a time.
2. Go to **Data > Text to Columns**, choose **Delimited** and click **Next**.
3. Tick **Comma** and look at the preview.
4. Click **Next**. For each column in the preview you can choose General, Text or Date.
5. In **Destination**, enter the cell where the first piece should go, for example `$C$2`.
6. Click **Finish**.

![Text to Columns wizard step 2 with delimiters](/images/blog/split-combine-columns-excel-01.webp)

Two rows in this list are there to cause trouble. Mary Jones has no department, so there are two commas in a row. If you tick **Treat consecutive delimiters as one**, Excel sees a single comma and puts Boston under Department. Leave the box empty for commas and tabs. Tick it when the separator is a space and people have typed two or three of them.

`"Brown, Peter"` has a comma inside the name. Because the name is in quotes and **Text qualifier** is set to `"`, it stays in one piece.

The destination matters because Excel suggests the original cell, which means your source column gets replaced. If you point it at an empty area, you still have the original to compare with. It has to be on the same sheet, with enough empty columns to the right.

If the text came from a PDF, a space is often the only separator, and my guide to [converting PDF to Excel](/blog/convert-pdf-to-excel/#copy-and-paste-when-it-is-enough) has formulas for that.

For any separator that isn't in the list, tick **Other** and type it, for example `|`. To split at line breaks inside a cell, click in that box and press `Ctrl+J`. It will look empty, but the preview changes.

One odd effect to know about: Excel remembers these settings until you close it. If text you paste later splits itself into columns, run Text to Columns on any filled cell, untick everything except **Tab**, and finish.

## Text to Columns: fixed width

Older systems often export text without separators. Each field has a set number of characters, and spaces fill the gap:

```
1001John Smith    TX78701
1002Mary Jones    MA02108
1003Peter Brown   NY10001
```

The order number takes 4 characters, the name 14, the state 2 and the ZIP code 5. Choose **Fixed width** in the first step of the wizard and set the break lines in the second:

- Click on the ruler to add a line. This list needs them at 4, 18 and 20.
- Drag a line to move it.
- Double-click a line to remove it.

Excel guesses some lines for you, usually where it sees spaces. Here it can't know that `1001John` is two fields, so check every line against the longest names in the preview.

In step 3, click the ZIP column and choose **Text**, or 02108 becomes 2108. If there's a field you don't need, choose **Do not import column (skip)**. For a whole file with a record layout, amounts without a decimal point or more rows than Excel can hold, see [how to convert fixed-width text files to Excel](/blog/convert-fixed-width-text-file-to-excel/).

If the same layout arrives often, formulas save you from drawing the lines each time:

```
=LEFT(A2,4)               1001
=TRIM(MID(A2,5,14))       John Smith
=MID(A2,19,2)             TX
=RIGHT(A2,5)              78701
```

`MID` needs the position where a field starts and its length. The name starts right after the 4-character order number, at position 5.

## Flash Fill

With Flash Fill you show Excel the answer you want and it works out the pattern. It has been there since Excel 2013.

1. Next to the full names, type `John` in B2, beside John Smith.
2. Press Enter.
3. Press `Ctrl+E`.

![Flash Fill completing first names from an example](/images/blog/split-combine-columns-excel-02.webp)

It can also rearrange text. Type `512-555-0142` next to `(512) 555-0142` and it will normally do the rest of the phone numbers. If the first result is wrong, correct one of the cells and it often adjusts the others.

Keep the new column directly beside the data, because an empty column in between stops Flash Fill from seeing it. If it does nothing when you type, check **File > Options > Advanced > Automatically Flash Fill**.

The results are plain text. They won't change if someone corrects a name in column A later.

Be careful with lists that aren't regular. Flash Fill doesn't tell you when it's unsure, and a middle name or a title can send it the wrong way on row 340 where you won't see it. When you've filled both first and last name, let a formula check them:

```
=IF(B2&" "&C2=A2,"","Look")
```

This joins the two parts and compares them with the original. Filter on "Look" and you have a short list to read. Linda Ann Green will be on it, since her middle name isn't in either column.

## Splitting names with formulas

Formulas take longer to set up, but they update when the name changes and you can see how each answer was made. My article on [Excel text functions](/blog/excel-text-functions-clean-data/#extracting-parts-of-text) explains the basic first name and last name formulas. This section is about the harder lists, with middle names and titles in them.

On the Names sheet, the full name is in column A. I remove the title first, because otherwise Dr. becomes a first name. The titles are listed on a separate Titles sheet (Mr., Mrs., Ms., Dr. and so on, with and without the dot), and column B checks the first word against that list:

```
=IF(COUNTIF(Titles!$A$2:$A$10,LEFT(TRIM(A2),FIND(" ",TRIM(A2)&" ")-1))>0,
 MID(TRIM(A2),FIND(" ",TRIM(A2)&" ")+1,100),TRIM(A2))
```

If the first word is a title, you get everything after it. If it isn't, you get the name as it was. To handle another title, add it to the list.

Then the three parts come from column B:

```
First (C2):   =LEFT(B2,FIND(" ",B2&" ")-1)
Last (E2):    =IF(ISNUMBER(FIND(" ",B2)),TRIM(RIGHT(SUBSTITUTE(B2," ",REPT(" ",100)),100)),"")
Middle (D2):  =TRIM(MID(B2,LEN(C2)+1,LEN(B2)-LEN(C2)-LEN(E2)))
```

The middle name is whatever remains between the first and the last, so enter that formula after the other two.

| Full name | First | Middle | Last |
|---|---|---|---|
| John Smith | John | | Smith |
| Mary Ann Jones | Mary | Ann | Jones |
| Dr. Susan Clark | Susan | | Clark |
| Mr. James Lee White | James | Lee | White |
| Madison | Madison | | |
| Peter Brown Jr. | Peter | Brown | Jr. |

The last row is wrong. Jr. isn't a surname, but the formula takes the last word, whatever it is. The workbook has a second list with Jr., Sr., II, III and similar endings, and marks those rows:

```
=IF(COUNTIF(Titles!$B$2:$B$10,E2)>0,"Suffix","")
```

Correct them by hand, or move the ending to its own column. Surnames of two words, such as Van Dyke, aren't marked, so you still have to read the list.

In Excel 2024 and Microsoft 365, the first and last names are shorter:

```
=TEXTBEFORE(B2," ",,,,B2)
=TEXTAFTER(B2," ",-1,,,"")
```

Company names need their own rule. When I [merged 18 property owner lists](/projects/18-property-owner-lists-merged-with-name-splitting-and-salutations/), names with words such as Trust, LLC or Inc were kept whole, and only the personal names were split.

Keep the formulas while the list is still changing. Before you delete the original column or send the file to someone, copy the results and use **Paste Special > Values**.

## Splitting full addresses

Addresses look regular until you count the commas:

```
12 Oak Street, Austin, TX 78701
48 Hill Road, Apt 4, Boston, MA 02108
230 Pine Street,Buffalo,NY 14201
91 Elm Street, Boston MA 02110
7 Lake Avenue New York, NY 10001
```

With `=TEXTSPLIT(A2,",")` in Excel 2024 or Microsoft 365, the first address gives you three neat pieces (the second and third start with a space, so put `TRIM` around the formula). The next one gives four, because of the apartment, and every column after the street moves over by one. Text to Columns does the same.

It works better to start from the right. A US address ends with a two-letter state and a 5-digit ZIP code, whatever comes before them:

```
ZIP (B2):    =RIGHT(TRIM(A2),5)
State (C2):  =LEFT(RIGHT(TRIM(A2),8),2)
```

The 8 is two letters, a space and five digits. Next, take what's left and drop the comma at the end if there is one. I add a `|` as an end marker, so only the last comma is removed:

```
Street and city (D2):
=SUBSTITUTE(SUBSTITUTE(TRIM(LEFT(TRIM(A2),LEN(TRIM(A2))-8))&"|",",|",""),"|","")
```

That gives `12 Oak Street, Austin`. Now count the commas in it, and use the last one to separate the city from the street:

```
Commas (E2):  =LEN(D2)-LEN(SUBSTITUTE(D2,",",""))
City (F2):    =IF(E2=0,"CHECK",TRIM(RIGHT(SUBSTITUTE(D2,",",REPT(" ",100)),100)))
Street (G2):  =IF(E2=0,D2,LEFT(D2,FIND("|",SUBSTITUTE(D2,",","|",E2))-1))
```

![Full address split into street, city, state and ZIP](/images/blog/split-combine-columns-excel-03.webp)

Four of the five come out right, including the one with no comma before the state. "7 Lake Avenue New York" has nothing to show where the street stops, and Excel doesn't know that New York is a city. The formula writes CHECK so you can fix it yourself.

If you have thousands like that, you need a list of city names to compare with. For [35,000+ mailing addresses](/projects/35-000-mailing-list-addresses-split-into-address-city-state-and-zip/) I used a macro that looked up the words before the state in a list of more than 33,000 US cities.

ZIP codes with nine digits, like 78701-1234, need 10 in place of 5 and 13 in place of 8. To find them, filter the address column with **Text Filters > Ends With** and type `-????`.

## Combining columns

The `&` sign joins cells in every version of Excel. Put the spaces and commas in quotes:

```
=B2&" "&D2     Susan Clark
```

It gets awkward when some cells are empty. With the title in A, first name in B, middle name in C and last name in D, `=A2&" "&B2&" "&C2&" "&D2` leaves two spaces where there's no middle name. For names there's an easy fix, because `TRIM` removes extra spaces:

```
=TRIM(A2&" "&B2&" "&C2&" "&D2)     Dr. Susan Clark
```

That doesn't work with commas. `TEXTJOIN`, in Excel 2019 and later, takes the separator first, then `TRUE` to skip empty cells, then the cells to join:

```
=TEXTJOIN(" ",TRUE,A2:D2)                        Dr. Susan Clark
=TEXTJOIN(", ",TRUE,A8:C8,TRIM(D8&" "&E8))       12 Oak Street, Apt 4, Austin, TX 78701
```

![TEXTJOIN building one address line](/images/blog/split-combine-columns-excel-04.webp)

The second formula has a small trap in it. State and ZIP need a space between them and not a comma, so they're joined with `&`. If both are empty, `D8&" "&E8` is a single space. `TEXTJOIN` doesn't treat that as empty, and the line would end with a comma. `TRIM` turns the space into nothing, and it gets skipped.

`TEXTJOIN` works down a column too. `=TEXTJOIN(", ",TRUE,B2:B4)` puts three first names in one cell: Susan, Mary, John.

`CONCAT` joins a range with nothing in between, which suits product codes. `CHAIR-`, `0142` and `-BLK` in three cells become `CHAIR-0142-BLK` with `=CONCAT(A14:C14)`.

Don't use **Merge & Center** to combine columns. It keeps the top-left value and deletes the others.

## Power Query split by delimiter

Power Query records the split as a step, so next month you only refresh. It's built into Excel 2016 and later on Windows.

Take a list of orders where all the items are in one cell:

| Order | Customer | Items |
|---|---|---|
| 1001 | John Smith | Chair; Desk; Lamp |
| 1002 | Mary Jones | Whiteboard |
| 1003 | Peter Brown | Desk; Chair |

Splitting this into columns would give you Items.1, Items.2 and Items.3, and counting how many desks were ordered would mean looking in all of them. Splitting into rows is more useful here:

1. Click in the list and choose **Data > From Table/Range**.
2. Select the Items column, then **Home > Split Column > By Delimiter**.
3. Choose **Custom** and type a semicolon and a space.
4. Select **Each occurrence of the delimiter**.
5. Open **Advanced options** and choose **Rows** under **Split into**.
6. Click **OK**, then **Home > Close & Load**.

You get six rows, one for each item, with the order number and customer repeated:

| Order | Customer | Items |
|---|---|---|
| 1001 | John Smith | Chair |
| 1001 | John Smith | Desk |
| 1001 | John Smith | Lamp |
| 1002 | Mary Jones | Whiteboard |
| 1003 | Peter Brown | Desk |
| 1003 | Peter Brown | Chair |

When new orders are added to the table, click **Data > Refresh All**.

If you split into columns instead, check two things. Power Query often adds a **Changed Type** step after the split, and that can turn ZIP codes into numbers. Delete the step, or set the column to Text. The number of columns is also fixed when you create the step. If your sample had at most three items and next month an order has four, the fourth is dropped without a warning. You can set a higher number under **Advanced options**.

I compare this tool with macros in [Power Query vs VBA](/blog/power-query-vs-vba/).

## Split cells in Excel: FAQ

### How do I split one cell into two in Excel?

Excel can't cut a single cell in half the way a Word table can. You split the contents into the next column with Text to Columns, Flash Fill or a formula, so leave an empty column beside the data first.

### How do I combine two columns in Excel without losing data?

Use a formula in a third column, such as `=A2&" "&B2`, and copy it down. Then copy the results and paste them with **Paste Special > Values**. After that you can delete the two original columns.

### Why is Text to Columns greyed out?

The usual reasons are that the sheet is protected or that several sheets are grouped. Right-click a sheet tab and choose **Ungroup Sheets**, or use **Review > Unprotect Sheet**.

### Why did my ZIP codes lose their first zero?

Excel turned them into numbers. In step 3 of the wizard, set that column to **Text**. If it has already happened, `=TEXT(A2,"00000")` brings the zero back for 5-digit codes.

### Can I split a cell without TEXTSPLIT?

Yes. I use Office LTSC 2021, which doesn't have it either. Text to Columns and Flash Fill both work, and so do the `LEFT`, `MID`, `RIGHT` and `FIND` formulas in this article.

## Check the odd rows first

Before you split a real list, count the separators in each row with `=LEN(A2)-LEN(SUBSTITUTE(A2,",",""))` and filter the result. If nearly every row says 3 and a few say 2 or 4, you know which ones will go wrong before you start. For the other steps in cleaning a file, see my [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/).

If you have a long list of names or addresses that no single rule can split, I can do it for you. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample file and show me the columns you need.
