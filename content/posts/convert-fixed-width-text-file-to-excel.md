---
title: "How to Convert Fixed-Width Text Files (TXT, DAT, PRN) to Excel"
description: "Turn a fixed-width TXT, DAT or PRN file into clean Excel columns with the Text Import Wizard or Power Query, and keep leading zeros, decimals and minus signs right."
date: "2027-01-01"
category: "Excel"
---

You open a file from a bank or a government office and every line is one long string. The account number runs into the name, the ZIP code runs into the date, and there isn't a comma anywhere. If you paste it into a sheet, everything lands in column A.

To get a fixed width text file to Excel in proper columns, you need to know where each field starts and how long it is. After that, the Text Import Wizard handles a one-time job and Power Query handles a file that comes every month. The harder part is the values: ZIP codes lose their zeros, 12.50 arrives as 1250, and minus signs sit at the wrong end.

I've made a small [sample text file](/downloads/convert-fixed-width-text-file-to-excel.txt) so you can try each step. It opens in the browser, so press `Ctrl+S` there and save it as `payments.txt`. The [free practice workbook](/downloads/convert-fixed-width-text-file-to-excel.xlsx) has the same lines, the layout, and all the formulas. The names and payments are invented.

**In this article**

1. [What a fixed-width file is](#what-a-fixed-width-file-is)
2. [Read the record layout](#read-the-record-layout)
3. [Text Import Wizard](#text-import-wizard)
4. [Power Query: split by positions](#power-query-split-by-positions)
5. [Leading zeros, implied decimals and signs](#leading-zeros-implied-decimals-and-signs)
6. [Files larger than Excel's row limit](#files-larger-than-excel-s-row-limit)
7. [Check the result](#check-the-result)
8. [Fixed width text file to Excel: FAQ](#fixed-width-text-file-to-excel-faq)

## What a fixed-width file is

In a CSV file, a comma tells you where one field ends. In a fixed-width file, the position tells you. Every field gets a set number of characters, and a short value is filled up with spaces or zeros.

![Raw fixed-width file opened in Notepad](/images/blog/convert-fixed-width-text-file-to-excel-01.webp)

This is the sample file in Notepad. It has eight payments, and the last line, which starts with T, is a trailer. Trailers hold the number of records and the total, and you'll want that line later to check your work. Some files start with a header line as well.

You'll meet this format in bank files, county tax rolls and exports from older accounting systems. The extension doesn't tell you much. TXT and DAT files can hold anything, so open the file in Notepad first. If the columns line up when you look down the page, it's fixed width. Use a font like Consolas or Courier New, where all characters have the same width. PRN files were originally meant for a printer, and Excel can make one itself: the **Formatted Text (Space delimited)** type in Save As produces a `.prn`.

## Read the record layout

The sender should have a document that describes the file. It may be called a record layout, a file specification or a data dictionary. It lists the fields with their start position, length and type. Ask for it before you start, because guessing from the data goes wrong as soon as a field is empty in the lines you look at.

I type the layout into Excel first:

![Record layout table: field, start, length, type](/images/blog/convert-fixed-width-text-file-to-excel-02.webp)

Start plus length should give the start of the next field. With the fields in rows 2 to 8, this formula in an empty column finds typing mistakes, gaps and overlaps:

```
=IF(B3=B2+C2,"OK","CHECK")
```

Copy it down to the second-last field. A CHECK isn't always an error, since many layouts have unused filler between two fields, but you should know why it's there.

Look at how the layout counts, too. Most start at 1, and some start at 0. Some give a start and an end position in place of a length, in which case the length is end minus start plus 1.

Once the layout is in a sheet, it can do the splitting. Put the raw lines in column A of a sheet called Raw, from row 2, and take the start and length from the table:

```
=TRIM(MID(Raw!$A2,Layout!$B$3,Layout!$C$3))     004217
=TRIM(MID(Raw!$A2,Layout!$B$4,Layout!$C$4))     John Smith
```

Layout row 3 is the account number and row 4 is the name. The Fields sheet in the practice workbook goes one step further and finds the right row from the column header, so one formula fills the whole table. These formulas work in any version of Excel.

## Text Import Wizard

This is the quickest way for a one-time file. Go to **File > Open > Browse**, change the file type to **All Files**, and pick the file. For a TXT file, Excel starts the wizard by itself.

If it doesn't, or if you want the data in a workbook that's already open, use the import command. In Excel 2016 and later you have to switch it on once: open **File > Options > Data** and tick **From Text (Legacy)**. Then use **Data > Get Data > Legacy Wizards > From Text (Legacy)**. In older versions it's simply **Data > From Text**.

1. In step 1, choose **Fixed width**. If the file has a header line, set **Start import at row** to 2. Click **Next**.
2. In step 2, set the column breaks. Click on the ruler to add a line, drag a line to move it, and double-click to remove it.
3. In step 3, click each column in the preview and choose its format.
4. Click **Finish**.

![Wizard with column break lines](/images/blog/convert-fixed-width-text-file-to-excel-03.webp)

The ruler counts the characters to the left of the line, so each break is the start position minus 1. Our fields start at 2, 8, 28, 30, 35 and 43, which puts the breaks at 1, 7, 27, 29, 34 and 42. Excel suggests a few breaks where it sees spaces. Check every one of them against the layout.

Step 3 is the one people rush through, and it's where data gets damaged:

| Field | Column data format | Reason |
|---|---|---|
| Account, ZIP | Text | Keeps the leading zeros |
| Pay Date | Date: YMD | Reads 20261005 as October 5, 2026 |
| Amount | Text | The sign and decimals are easier to fix with a formula |
| Anything you don't need | Do not import column (skip) | Fewer columns to clean |

If accented letters look wrong in the preview, go back to step 1 and change **File origin**. With the wrong setting, one accented letter can turn into two characters and push the rest of that line to the right.

The file has no headers, so insert a row at the top and type them from your layout. The trailer comes in as an ordinary row with T in the first column. Write its figures down, then delete it.

If the lines are already sitting in column A, **Data > Text to Columns** has the same three steps. I covered that in [splitting columns in Excel](/blog/split-combine-columns-excel/#text-to-columns-fixed-width).

## Power Query: split by positions

The wizard forgets your breaks when you close it. If the same layout arrives every month, set it up once in Power Query, which is built into Excel 2016 and later on Windows.

1. Choose **Data > From Text/CSV**, select the file and click **Transform Data**.
2. Power Query may have split the lines already, for example at the comma in "Harbor Supply, Inc." Under **Applied Steps**, delete everything after **Source**.
3. Click the gear icon next to **Source** and change **Open file as** to **Text File**. Now each line is one value in one column.
4. Select the column and choose **Home > Split Column > By Positions**.
5. Enter `0, 1, 7, 27, 29, 34, 42` and click **OK**.

![Power Query Split Column by Positions dialog](/images/blog/convert-fixed-width-text-file-to-excel-04.webp)

Power Query counts from 0, so each number is again the start position minus 1. Unlike the wizard, it needs the 0 for the first field as well. Leave it out and you lose the first column.

If Power Query adds a **Changed Type** step after the split, delete it. It turns account numbers and ZIP codes into numbers. Then finish the table:

1. Rename the columns. I call the last two Raw Date and Raw Amount.
2. Filter the Type column to keep only D. That removes the trailer.
3. Select Name, then use **Transform > Format > Trim**.
4. Choose **Add Column > Custom Column**, name it Pay Date and enter the first formula below (the box already has the equals sign). Do the same for Amount with the second one.
5. Set the new columns to **Date** and **Decimal Number**, and remove the two raw ones.
6. Click **Home > Close & Load**.

```
#date(Number.From(Text.Start([Raw Date],4)),
      Number.From(Text.Middle([Raw Date],4,2)),
      Number.From(Text.End([Raw Date],2)))

Number.From(Text.Remove([Raw Amount],{"-"," "})) / 100
    * (if Text.Contains([Raw Amount],"-") then -1 else 1)
```

Next month, save the new file over the old one with the same name and click **Data > Refresh All**. If you need to keep the old files, change the path in the **Source** step. Before you trust the result, check that the sender hasn't changed the layout. The query will cut a new layout at the old positions and may not show any error.

I compare this approach with macros in [Power Query vs VBA](/blog/power-query-vs-vba/).

## Leading zeros, implied decimals and signs

![Leading zeros lost vs kept](/images/blog/convert-fixed-width-text-file-to-excel-05.webp)

**Leading zeros.** An account number or ZIP code is a label, and you'll never add two of them together. Import it as Text. If the zeros are already gone and every code has the same length, `=TEXT(B2,"000000")` puts them back for a 6-digit account. When the codes have different lengths, import the file again, because you can't tell how many zeros were there.

**Implied decimals.** Older systems leave out the decimal point to save space, and the layout says something like "2 implied decimals" or `9(7)V99`. The V marks where the point belongs. So `0001250` means 12.50, and you divide by 100. With three implied decimals you would divide by 1,000. This mistake is easy to miss, since 1,250.00 looks like a perfectly good payment.

**Signs.** Many files put the minus sign after the number. Mary Jones's refund is stored as `000024550-`. The wizard can read that if you import the column as General: click **Advanced** in step 3 and make sure **Trailing minus for negative numbers** is ticked. You still have to divide by 100.

You can also import the amount as Text and do both in one formula. With the amount in G2:

```
=SUBSTITUTE(G2,"-","")/100*IF(ISNUMBER(FIND("-",G2)),-1,1)
```

`SUBSTITUTE` takes the minus sign out, and `IF` puts it back where Excel expects it:

| In the file | Result |
|---|---|
| `000125050` | 1,250.50 |
| `000001250` | 12.50 |
| `000024550-` | -245.50 |

It doesn't matter where the minus is. In a [county tax roll I converted](/projects/1-6-gb-fixed-width-tax-roll-text-file-converted-to-excel-with-a-custom-python-to/), some amounts looked like `00000-5423`, with the sign in the middle. The formula returns -54.23 for that one.

If you see a letter or a curly bracket at the end of an amount, such as `00012505}`, don't delete it. Some mainframe files store the last digit and the sign together in one character. Ask the sender for the conversion table or for a plain export.

**Dates.** If you imported 20261005 as text, this turns it into a real date:

```
=DATE(LEFT(F2,4),MID(F2,5,2),RIGHT(F2,2))
```

Format the cell as `mm/dd/yyyy`. Old files often use `00000000` for "no date", so test for that before you convert. There's more on this in my guide to [Excel dates and times](/blog/excel-dates-and-times/).

## Files larger than Excel's row limit

A worksheet has 1,048,576 rows. Open a longer file and Excel loads what fits and warns you that the rest is missing. Don't save that workbook as your only copy.

You have three ways around it:

**Load less.** Power Query can read the whole file and load only part of it. Filter to one state or one year before **Close & Load**, and the result may fit on a sheet with room to spare.

**Use the Data Model.** In Power Query choose **Close & Load To**, select **Only Create Connection** and tick **Add this data to the Data Model**. The rows are stored inside the workbook but not on a sheet, and you build a pivot table from them. This needs Excel on Windows. My guide to [pivot tables for beginners](/blog/pivot-tables-for-beginners/) covers the rest.

**Split it across sheets.** In Power Query, **Keep Rows > Keep Range of Rows** with first row 1 and 1,000,000 rows gives you the first part. Duplicate the query and change the first row to 1,000,001 for the next.

For very large files a short script is easier. This one is in Python, with the `openpyxl` package installed (`pip install openpyxl`). It reads one line at a time, cuts it by the layout, and starts a new sheet after every million records:

```
from openpyxl import Workbook

SOURCE = "payments.txt"
OUTPUT = "payments.xlsx"
MAX_ROWS = 1_000_000          # rows per sheet, below Excel's limit

# field name, start position, length (from the record layout)
LAYOUT = [("Account", 2, 6), ("Name", 8, 20), ("State", 28, 2),
          ("ZIP", 30, 5), ("Pay Date", 35, 8), ("Amount", 43, 10)]

def amount(text):
    sign = -1 if "-" in text else 1
    return sign * int(text.replace("-", "")) / 100

book = Workbook(write_only=True)
sheet = None
rows = 0
total = 0

with open(SOURCE, encoding="cp1252") as file:
    for line in file:
        if not line.startswith("D"):      # skip trailer and blank lines
            continue
        if rows % MAX_ROWS == 0:          # start the next sheet
            sheet = book.create_sheet(f"Part {rows // MAX_ROWS + 1}")
            sheet.append([name for name, start, length in LAYOUT])
        record = [line[start - 1:start - 1 + length].strip()
                  for name, start, length in LAYOUT]
        record[5] = amount(record[5])
        sheet.append(record)
        rows += 1
        total += record[5]

book.save(OUTPUT)
print(f"{rows:,} records, total {total:,.2f}")
```

On the sample file it prints `8 records, total 9,288.50`. The pay date stays as text, like 20261005, and the formula from the last section converts it. For your own file, change the layout, the record letter and the encoding.

The tax roll I mentioned had 1,660,370 records and 53 fields, in a single text file of 1.6 GB. I wrote a Python tool for it that worked in the same way, and the finished workbook has the data on two sheets.

## Check the result

A wrong break or a dropped line doesn't always look wrong, so compare the sheet with the source before you send it to anyone. These formulas use the sheets in the practice workbook:

| Check | Formula | Result | Source |
|---|---|---|---|
| Lines in the file | `=COUNTA(Raw!A2:A10)` | 9 | 9 (8 + trailer) |
| Payment records | `=COUNTIF(Fields!A2:A10,"D")` | 8 | 8 |
| Total amount | `=SUM(Clean!F2:F9)` | 9,288.50 | 9,288.50 |

The source figures come from the trailer, `T000008000928850`: 8 records and 9,288.50 with two implied decimals. If your file has no trailer, ask the sender for the record count and a control total. Counting the lines in a text editor gives you the first one, but only the sender can confirm the money.

Check the line lengths too:

```
=SUMPRODUCT(--(LEN(Raw!A2:A10)<>52))
```

The answer should be 0. A longer or shorter line usually contains a tab, a line break inside a field, or spaces that somebody's text editor removed from the end. From that point on, the fields in the line may be cut in the wrong place.

Then read a few rows from the top, the middle and the bottom against the text file. Filter State and look for anything that isn't a two-letter code. A misplaced break shows up there very quickly.

## Fixed width text file to Excel: FAQ

### How do I open a DAT file in Excel?

Open it in Notepad first. If you can read it, use **File > Open > Browse**, choose **All Files** and follow the wizard. If you see mostly strange symbols, it isn't a text file, and you need the program that created it.

### Why does Excel put everything in one column?

Excel found no separator it recognised. Import the file again and choose **Fixed width**, or select column A and use **Data > Text to Columns**.

### Where is the Text Import Wizard in newer Excel versions?

It's hidden until you switch it on under **File > Options > Data > From Text (Legacy)**. After that you'll find it in **Data > Get Data > Legacy Wizards**.

### What if I don't have the record layout?

Look at the longest values in each field and mark where they begin and end. It works for names and dates. It's risky for numbers that touch each other, because nothing in the data shows where one stops. Keep asking the sender.

### Can Excel save a sheet as a fixed-width file?

Yes. Set the column widths, use a font like Courier New, and save as **Formatted Text (Space delimited) (*.prn)**. Microsoft notes a [limit of 240 characters per line](https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/excel/prn-file-limited-to-240-characters), and longer lines are wrapped. For a longer record, join the padded fields with a formula and paste the result into Notepad.

## Start with ten lines

Copy the first ten lines of your file into a new text file and get those right before you import the rest. Mistakes in the layout are easy to see in ten rows. When they match the source, run the full file and compare the totals.

If the file is too big for Excel, or the layout is a 40-page PDF, I can convert it for you. See my [fixed-width file conversion service](/services/#fixed-width), or [send me a message](/contact/) with a few sample lines and the layout.
