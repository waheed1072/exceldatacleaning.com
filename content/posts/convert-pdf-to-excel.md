---
title: "How to Convert PDF to Excel Accurately (Text and Scanned PDFs)"
description: "Four ways to get a PDF table into Excel, how to clean wrapped rows and text numbers, and how to prove the totals match. Free sample PDF and workbook."
date: "2027-01-02"
category: "Excel"
---

You copy a table from a PDF statement, paste it into a sheet, and get something that only looks like a table. Some rows are broken in two, the page header appears again in the middle, and `SUM` returns 0.

You can convert PDF to Excel in several ways, and which one suits you depends mostly on how the PDF was made. This guide covers the methods for text PDFs and scans, then the part that takes longer: cleaning the result and proving that it matches the original.

To follow along, download the [sample statement (PDF)](/downloads/convert-pdf-to-excel.pdf) and the [free practice workbook](/downloads/convert-pdf-to-excel.xlsx). The statement has 12 lines on two pages, with the usual problems built in. The companies and amounts are invented.

**In this article**

1. [Text PDF or scanned PDF?](#text-pdf-or-scanned-pdf)
2. [Copy and paste: when it is enough](#copy-and-paste-when-it-is-enough)
3. [Get Data from PDF (Power Query)](#get-data-from-pdf-power-query)
4. [Using Word as a converter](#using-word-as-a-converter)
5. [Scanned PDFs and OCR](#scanned-pdfs-and-ocr)
6. [Cleaning the converted data](#cleaning-the-converted-data)
7. [Many PDFs into one sheet](#many-pdfs-into-one-sheet)
8. [Verify totals](#verify-totals)
9. [Convert PDF to Excel: FAQ](#convert-pdf-to-excel-faq)

## Text PDF or scanned PDF?

Open the file and try to select a few words with the mouse.

![Selecting text in a text PDF vs a scanned image PDF](/images/blog/convert-pdf-to-excel-01.webp)

If the words are highlighted, it's a text PDF. A program such as Excel, Word or an accounting system made it, and the characters are stored in the file. If you can only draw a box, or nothing happens, it's a scan: a photo of the page inside a PDF.

`Ctrl+F` is a second test. In the sample statement, a search for "lamp" finds Desk lamp on page 1. In a scan it would find nothing.

| What you have | Start with |
|---|---|
| Text PDF, one small table | Copy and paste |
| Text PDF, several pages or a monthly report | Get Data from PDF |
| Text PDF, and your Excel has no PDF option | Word |
| Scanned PDF | OCR, then a careful check |

With a text PDF, the digits you get are the digits in the file, and the only question is which column they land in. With a scan, software has to recognise each character from a picture, so the digits can be wrong too.

Some PDFs are mixed. A scanner may have added a hidden text layer, so you can select the words even though the page is a photo. Copy a line into Notepad and compare it with the page. If you see `l,134.OO` where the page says 1,134.00, treat the file as a scan.

## Copy and paste: when it is enough

For one table of 10 or 20 rows, don't look for a converter. Select the table in the PDF, press `Ctrl+C`, click a cell in Excel and press `Ctrl+V`. If the formatting comes out strange, paste with **Paste Special > Text**. A different PDF reader sometimes gives a better result too, so try opening the file in your browser.

Often each line lands in a single cell:

```
10/23/2026 INV-2095 Paper shredder 1 142.30 142.30
```

**Data > Text to Columns** with a space as the separator works when no value has a space inside it. Here it would cut "Paper shredder" in two and push the numbers one column to the right. On a row with a longer description, they would move even further.

Formulas handle this better, because the date and invoice number have a fixed length and the three numbers are always the last three words. With the pasted line in A2:

```
Date (B2):         =LEFT(A2,10)
Invoice (C2):      =MID(A2,12,8)
Amount (G2):       =TRIM(RIGHT(SUBSTITUTE(A2," ",REPT(" ",50)),50))
Unit price (F2):   =TRIM(LEFT(RIGHT(SUBSTITUTE(A2," ",REPT(" ",50)),100),50))
Qty (E2):          =TRIM(LEFT(RIGHT(SUBSTITUTE(A2," ",REPT(" ",50)),150),50))
Description (D2):  =MID(A2,21,LEN(A2)-23-LEN(E2)-LEN(F2)-LEN(G2))
```

The `SUBSTITUTE` part widens every space to 50 spaces, so the last 50 characters can only contain the last word. The description is whatever remains in the middle. These formulas are on the One Column sheet of the practice workbook, and the results are still text until you clean them. For other patterns, see my guide to [splitting columns in Excel](/blog/split-combine-columns-excel/).

## Get Data from PDF (Power Query)

Excel for Microsoft 365 on Windows can read tables from a text PDF directly:

1. Go to **Data > Get Data > From File > From PDF** and choose the file.
2. In the Navigator window, click each item on the left and look at the preview.
3. Select the table you need and click **Transform Data**.

![Navigator window listing PDF tables](/images/blog/convert-pdf-to-excel-02.webp)

The list has two kinds of items. The ones called Table are what Excel recognised as tables. The ones called Page hold everything on that page, including headings and footers. If the table is cut off or a column is missing, try the page item. It needs more cleaning, but it's more likely to have all the rows.

[Microsoft's list of data sources by version](https://support.microsoft.com/en-us/excel/power-query-data-sources-in-excel-versions) shows the PDF option for Microsoft 365 and not for Excel 2016 or 2019. The list has no column for Excel 2021 or 2024, so look in your own menu. If **From PDF** isn't there, use Word.

In the Power Query editor:

1. If the headers are in the first row, click **Home > Use First Row as Headers**.
2. Filter out the rows you don't want, such as repeated headers and page numbers.
3. Select the Date column and choose **Transform > Fill > Down** to fill dates that are printed only once. This works on `null` cells. If yours are empty but don't say null, use **Replace Values** first and replace nothing with `null`.
4. Leave the columns as text for now if the amounts have brackets, and convert them after cleaning.
5. Click **Home > Close & Load**.

For a long file you can tell Excel which pages to read. Click the **Source** step and add the options in the formula bar:

```
= Pdf.Tables(File.Contents("C:\Statements\october.pdf"),
    [Implementation="1.3", StartPage=1, EndPage=20])
```

[Microsoft's page on the PDF connector](https://learn.microsoft.com/en-us/power-query/connectors/pdf) suggests small page ranges for large files. It also says that similar tables on consecutive pages are joined by default. If that puts two different tables together, add `MultiPageTables=false` inside the square brackets.

## Using Word as a converter

Word can open a PDF and turn it into an editable document. The PDF itself isn't changed, because Word works on a copy. [Microsoft's page](https://support.microsoft.com/en-us/word/opening-pdfs-in-word) lists Word 2016 and later.

1. In Word, choose **File > Open** and select the PDF. Click **OK** when Word says it will convert the file.
2. Find the table and check that it's a real Word table. Click inside it, and a small handle with four arrows should appear at its top left corner.
3. Click the handle to select the table, copy it, and paste it into Excel.

If a description takes two lines in one Word cell, Excel may split it over two rows. You can prevent that before you copy. Select the table in Word, press `Ctrl+H`, type `^p` in **Find what** and a space in **Replace with**, and click **Replace All**. When Word offers to search the rest of the document, choose **No**. If some lines still break, do the same with `^l`.

Microsoft says this conversion works best with files that are mostly text, and it lists tables with cell spacing among the things that may not convert well. So expect to check the columns. Sometimes one page comes in as a good table and the next as loose text with tabs. Paste the loose part separately, and the tabs will usually put the values in columns.

## Scanned PDFs and OCR

A scan needs OCR, which stands for optical character recognition. The software looks at the picture and decides which character each shape is.

If you have Microsoft 365, try Excel first. Take a screenshot of just the table, then choose **Data > From Picture > Picture From Clipboard**. Excel shows its reading beside the picture so you can correct it before you click **Insert Data**. [Microsoft's page](https://support.microsoft.com/en-us/excel/insert-data-from-picture) says to crop the image to the table and avoid photos taken at an angle.

For many pages, a program such as Adobe Acrobat Pro or ABBYY FineReader can run OCR on the whole file and export it to Excel. Both are paid. Before you upload a bank statement or payroll report to a free converter website, think about who will have a copy of it.

The quality of the scan matters more than the program. If you can scan the paper again, use 300 dpi, keep the page straight and avoid the fax setting.

These are the mistakes I'd look for first:

| On the page | OCR may read |
|---|---|
| 0 | O |
| 1 | l or I |
| 5 | S |
| 8 | 3 or B |
| 1,134.00 | 1.134.00 or 1 134.00 |

Letters inside numbers are the easy ones, because Excel can't turn them into a number and you'll notice. In a column that should only hold amounts, this formula changes the common letters back (the OCR text is in H2):

```
=VALUE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(UPPER(H2),"O","0"),"L","1"),"I","1"),"S","5"))
```

`l,134.OO` becomes 1,134.00 and `14.9S` becomes 14.95. Don't use it on names or invoice numbers, where the letters belong.

An 8 read as a 3 is worse, because 73.40 is a perfectly good number. You need arithmetic to find it. If the page has quantity, price and amount, multiply them:

```
=IF(ROUND(E7*F7-G7,2)=0,"","CHECK")
```

The sample has 5 toners at 78.40, which is 392.00. If OCR gives you 73.40, the formula gets 367.00 and marks the row.

Text has no such check, so somebody has to read it. When I [indexed a 643-page PDF of scanned board minutes](/projects/board-meeting-minutes-extracted-from-a-643-page-pdf-into-an-indexed-excel-regist/), names and dates were often misread, and I compared the text with the scanned pages.

## Cleaning the converted data

Whichever method you use, the result usually has the same faults. This is part of the sample statement before and after cleaning:

![Messy converted table vs cleaned table](/images/blog/convert-pdf-to-excel-03.webp)

Keep the converted sheet as it is and do the work on a second one. In the practice workbook they're called Converted and Working.

**Label the rows.** First decide what each row is. A real line in this statement has an invoice number starting with INV- or CRN-. A wrapped row has a description and nothing else. Everything else is a header, a footer or a total. In A2 of Working:

```
=IF(OR(LEFT(Converted!B2,4)="INV-",LEFT(Converted!B2,4)="CRN-"),"Line",
 IF(AND(Converted!A2&Converted!B2&Converted!D2&Converted!E2&Converted!F2="",
 Converted!C2<>""),"Wrap","Other"))
```

For your own file, find a column that is filled on every real line and never on the others. A date or an account code often works.

**Fill the dates down.** The statement prints a date once when two invoices share it. Column B takes the date if there is one, and repeats the date above if there isn't:

```
=IF(MID(Converted!A2,3,1)="/",
 DATE(RIGHT(Converted!A2,4),LEFT(Converted!A2,2),MID(Converted!A2,4,2)),B1)
```

The same formula fixes merged cells once you unmerge them, since only the top cell keeps its value.

**Join the wrapped rows.** In D2, the description picks up the next row if that row is labelled Wrap:

```
=IF(A2="Line",TRIM(Converted!C2&IF(A3="Wrap"," "&Converted!C3,"")),"")
```

`TRIM` also takes out extra spaces. This handles one extra line. If some descriptions run to three lines, add a second `IF` that checks A3 and A4.

**Turn the amounts into numbers.** PDF amounts can have brackets for negatives and a non-breaking space at the end, which `VALUE` won't accept. This cleans the amount in Converted!F2:

```
=IF(A2="Line",VALUE(SUBSTITUTE(SUBSTITUTE(TRIM(SUBSTITUTE(
 Converted!F2,CHAR(160)," ")),"(","-"),")","")),"")
```

`(189.00)` becomes -189.00. The quantity and unit price columns use the same formula. It expects US settings, so for other number formats use `NUMBERVALUE`, as shown in my [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/#fix-numbers-and-dates-stored-as-text).

**Keep the real lines.** Copy the formulas down, turn on the filter (`Ctrl+Shift+L`) and show only Line in the Row Type column. Copy the visible rows and paste them on a new sheet with **Paste Special > Values**. The sample goes from 21 rows to 12.

Filtering is safer than deleting rows as you read down the sheet. If the totals don't agree later, you can go back to the rows marked Other and see whether something real is hiding there. There are more cleaning formulas in my guide to [Excel text functions](/blog/excel-text-functions-clean-data/).

## Many PDFs into one sheet

If your Excel has the PDF option and all the files have the same layout, put them in one folder:

1. Choose **Data > Get Data > From File > From Folder** and select the folder.
2. Click **Combine > Combine & Transform Data**.
3. Pick the table or page to use. Power Query takes the first file as the sample unless you choose another.
4. Clean the data in the editor and load it.

Keep the column with the file name, normally called Source.Name. You'll need it to check each file against its own total. Next month, add the new PDF to the folder and click **Data > Refresh All**.

The steps are built from one sample file. If the table in another PDF starts on a different page or has an extra column, you can get an error or values in the wrong columns. Test with three or four files before you add a whole year.

A script is faster when there are hundreds of files or the layout breaks Power Query. This one is in Python and uses the `pdfplumber` package (`pip install pdfplumber`). It reads every PDF in a folder called `statements`, recognises the invoice lines by their pattern, joins wrapped descriptions, and repeats the missing dates:

```
import csv, re
from pathlib import Path
import pdfplumber

LINE = re.compile(r"^(\d\d/\d\d/\d{4} )?((?:INV|CRN)-\d+) (.+) (\S+) (\S+) (\S+)$")
SKIP = ("Page ", "Date ", "Statement ", "Number ", "Northfield ")

def number(text):
    sign = -1 if text.startswith("(") else 1
    return sign * float(text.strip("()").replace(",", ""))

with open("statements.csv", "w", newline="", encoding="utf-8-sig") as output:
    writer = csv.writer(output)
    writer.writerow(["File", "Page", "Date", "Invoice", "Description",
                     "Qty", "Unit Price", "Amount"])
    for path in sorted(Path("statements").glob("*.pdf")):
        rows, date = [], ""
        with pdfplumber.open(path) as pdf:
            for page_no, page in enumerate(pdf.pages, start=1):
                for text in (page.extract_text() or "").splitlines():
                    found = LINE.match(text)
                    if found:
                        date = (found[1] or date).strip()
                        rows.append([path.name, page_no, date, found[2], found[3],
                                     number(found[4]), number(found[5]), number(found[6])])
                    elif rows and not text.startswith(SKIP):
                        rows[-1][4] += " " + text      # wrapped description
        writer.writerows(rows)
        print(f"{path.name}: {len(rows)} lines, total {sum(r[7] for r in rows):,.2f}")
```

For the sample PDF it prints `convert-pdf-to-excel.pdf: 12 lines, total 3,688.50`. The `LINE` pattern and the `SKIP` words describe this statement, so both have to change for yours. It only reads text PDFs. A scan returns 0 lines.

Different layouts are where the time goes. I built a [vehicle price database from 1,273 PDF price lists](/projects/vehicle-price-list-database-built-from-1-273-pdf-price-lists-2020-2027/), and a check sheet compared the row count and price totals of each PDF with the extracted data.

## Verify totals

Most statements and reports print their own totals. Use them. The Checks sheet in the practice workbook compares these figures:

| Check | Formula | In Excel | In the PDF |
|---|---|---|---|
| Number of lines | `=COUNTA(Clean!B2:B13)` | 12 | 12 |
| Page 1 subtotal | `=SUM(Clean!F2:F7)` | 2,021.50 | 2,021.50 |
| Page 2 subtotal | `=SUM(Clean!F8:F13)` | 1,667.00 | 1,667.00 |
| Statement total | `=SUM(Clean!F2:F13)` | 3,688.50 | 3,688.50 |

Type the PDF figures in by hand from the page. If you copy them from the converted data, an OCR mistake in the total can hide.

When a total is wrong, the size of the difference is a clue:

- It equals one of the amounts: a line is missing or appears twice.
- It's twice one of the amounts: a credit lost its minus sign. If (189.00) came in as 189.00, the total is 378.00 too high.
- It divides evenly by 9: two digits may be swapped. 492.50 in place of 429.50 is a difference of 63.
- Excel's total is far too low: some amounts are still text. `=COUNTA(F2:F13)-COUNT(F2:F13)` tells you how many.

Page subtotals make this much quicker, because you only search one page. If the PDF has no totals at all, count the lines on a few pages and compare some rows from the beginning, middle and end.

Two mistakes can cancel each other, and a correct total says nothing about dates or names. Filter those columns and look for odd values before you call the job finished.

## Convert PDF to Excel: FAQ

### How do I convert a PDF to Excel without losing formatting?

Word keeps more of the look than Power Query, which brings in only the data. An exact copy of the layout usually has merged cells and blank columns, so for anything you want to sort or add up, take clean data and format it again.

### Can I convert a PDF to Excel for free?

Yes. Copy and paste costs nothing, and Word and Power Query are included if you already have them. Scans are harder, and the free tools need more checking.

### Why is the From PDF option missing in Excel?

Your version probably doesn't have it. Microsoft lists it for Microsoft 365, but not for Excel 2016 or 2019. Open the PDF in Word and copy the table from there.

### Why does SUM return 0 after I paste from a PDF?

The amounts are text. Look for a space at the end, brackets or a currency sign, clean those, and then use `VALUE` or **Convert to Number**.

### Can I get the formulas back from a PDF?

No. A PDF stores only the results, so you have to write the formulas again. I did that for a [3-year forecast that existed only as a PDF](/projects/3-year-financial-forecast-rebuilt-from-pdf-into-excel-with-formulas/).

## Try one page first

Take one page of your PDF, convert it, clean it and match its subtotal. If that takes five minutes, do the rest the same way. If it takes an hour, try another method before you start on page 2.

If you have a long PDF, a bad scan or a whole folder of them, I can do it for you. See my [PDF to Excel service](/services/#pdf-to-excel), or [send me a message](/contact/) with a sample page and tell me which columns you need.
