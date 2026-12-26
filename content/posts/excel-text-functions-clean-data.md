---
title: "Excel Text Functions for Cleaning Data: TRIM, CLEAN, PROPER, SUBSTITUTE and More"
description: "How to use Excel text functions to remove spaces, fix names and phone numbers, extract text and convert European numbers, with a free practice workbook."
date: "2026-12-26"
category: "Excel"
---

You search for Mary Jones and the lookup says `#N/A`. You can see her in the list. The name is spelled correctly, and there's no space in front of it. Something is still different, and Excel won't tell you what.

Excel text functions are how you find that difference and fix it. This article covers the ones I'd use to clean names, phone numbers, codes, addresses and amounts. It also covers the cases where they give a wrong answer without any warning, because those cost more time than the error messages do.

You can try every formula in the [free practice workbook](/downloads/excel-text-functions-clean-data.xlsx). All the names, numbers and addresses in it are invented. If `LEFT`, `MID` and `LEN` are new to you, the short version is in [25 essential Excel functions](/blog/essential-excel-functions/#text-functions).

**In this article**

1. [TRIM, CLEAN and the hidden non-breaking space](#trim-clean-and-the-hidden-non-breaking-space)
2. [Changing case](#changing-case)
3. [SUBSTITUTE vs REPLACE](#substitute-vs-replace)
4. [FIND vs SEARCH](#find-vs-search)
5. [Extracting parts of text](#extracting-parts-of-text)
6. [TEXTBEFORE, TEXTAFTER and TEXTSPLIT (Microsoft 365)](#textbefore-textafter-and-textsplit-microsoft-365)
7. [Joining text](#joining-text)
8. [Turning text into real numbers](#turning-text-into-real-numbers)
9. [Excel text functions FAQ](#excel-text-functions-faq)

## TRIM, CLEAN and the hidden non-breaking space

`TRIM` removes spaces from both ends of a cell and leaves one space between words. On `  Peter   Brown ` it works perfectly: 16 characters become 11.

On Mary Jones it does nothing. Her name should have 10 characters, but `=LEN(A3)` says 11, and `=LEN(TRIM(A3))` still says 11.

![Cell that looks clean but fails a lookup because of CHAR(160)](/images/blog/excel-text-functions-clean-data-01.webp)

To see what the extra character is, ask for the code of the last one:

```
=CODE(RIGHT(A3,1))     160
```

A normal space is character 32. Character 160 is a **non-breaking space**, which web pages use to keep two words on the same line. It looks the same on screen, and it often comes along when you copy a table from a website. `TRIM` only knows about character 32, so it leaves this one alone.

Change it to a normal space first, then trim:

```
=TRIM(SUBSTITUTE(A3,CHAR(160)," "))     Mary Jones
```

`CLEAN` handles a different problem. It removes line breaks and other control characters, the ones with codes 0 to 31. Row 5 has Linda and Green on two lines in one cell, and `=CLEAN(A5)` gives `LindaGreen`, because it deletes the line break and puts nothing in its place. So turn the line break, character 10, into a space before `CLEAN` runs.

This formula covers all of it:

```
=TRIM(CLEAN(SUBSTITUTE(SUBSTITUTE(A2,CHAR(160)," "),CHAR(10)," ")))
```

Put it in a new column and point your lookup at that column. Mary's account, A-102, now comes back.

This turns up in real files a lot. When I [split 35,000+ mailing addresses](/projects/35-000-mailing-list-addresses-split-into-address-city-state-and-zip/) into separate columns, removing extra spaces and non-breaking spaces was one of the steps.

## Changing case

There are three functions, and two of them are safe:

- `=UPPER("tx")` gives TX. Use it for state codes and product codes.
- `=LOWER("John.Smith@Example.com")` gives `john.smith@example.com`. Use it for emails.
- `=PROPER("JOHN SMITH")` gives John Smith. Use it for names, then check the result.

`PROPER` puts a capital after every character that isn't a letter and makes everything else small. That simple rule gets some names right and others wrong:

| As typed | `PROPER` gives | Correct? |
|---|---|---|
| anna smith-jones | Anna Smith-Jones | Yes |
| peter o'neil | Peter O'Neil | Yes |
| mary MCDONALD | Mary Mcdonald | No, McDonald |
| john's bakery | John'S Bakery | No, John's |
| IBM | Ibm | No, IBM |
| 12 2nd street | 12 2Nd Street | No, 2nd |

The `'S` mistake is easy to repair. Add a space at the end so the formula also catches a name that finishes in 's, and trim it off afterwards:

```
=TRIM(SUBSTITUTE(PROPER(A2)&" ","'S ","'s "))     John's Bakery
```

For names that start with Mc, you need the last name in its own column:

```
=IF(LEFT(A2,2)="Mc","Mc"&PROPER(MID(A2,3,50)),PROPER(A2))
```

`MCDONALD` becomes McDonald, and `SMITH` still becomes Smith. The comparison ignores case, so it works however the name was typed.

Don't write the same formula for Mac. MacArthur would come out right, but Mack would turn into MacK and Macy into MacY. For those, and for company names in capitals, filter the column and correct them by hand. If the same list comes back often, keep a small table of exceptions and look names up in it.

## SUBSTITUTE vs REPLACE

The two sound alike. The difference is what you tell them:

- `SUBSTITUTE` changes text you name, wherever it is in the cell.
- `REPLACE` changes whatever is at a position you give, such as 4 characters starting at character 5.

Phone numbers need `SUBSTITUTE`, because the symbols are in a different place each time. To remove one symbol, replace it with nothing: `=SUBSTITUTE(A2,"-","")`. To remove several, put one inside the other:

```
=SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(SUBSTITUTE(A2,"(",""),")",""),"-",""),".","")," ","")
```

It looks worse than it is. Excel works from the inside out, and each layer removes one thing: opening bracket, closing bracket, dash, dot, space.

![Phone numbers cleaned with nested SUBSTITUTE](/images/blog/excel-text-functions-clean-data-02.webp)

The last number still has +1 in front. For a list with only US numbers, `=RIGHT(B2,10)` keeps the 10 digits you want.

Now `REPLACE` is useful for putting the dashes back. If you tell it to replace 0 characters, it inserts text and removes nothing:

```
=REPLACE(REPLACE(C2,7,0,"-"),4,0,"-")     512-555-0142
```

I put the second dash in first, at position 7. If you start with position 4, everything after it moves along by one.

Before you trust `RIGHT`, check the length of the cleaned number. `512-555-0125 x12` has an extension, and the last 10 characters of it are nonsense. A number should have 10 characters at this stage, or 12 if it starts with +1. Look at everything else yourself. International lists need more rules than this. For [32,000+ German contacts](/projects/german-phone-number-formatting-and-company-website-filling-for-32-000-contacts/) I wrote a macro instead.

Codes are where the choice matters. Suppose `INV-2025-0042` should have been a 2026 invoice. Both of these fix it:

```
=SUBSTITUTE(A10,"2025","2026")     INV-2026-0042
=REPLACE(A10,5,4,"2026")           INV-2026-0042
```

Then you copy them down to `INV-2025-2025`. `SUBSTITUTE` returns `INV-2026-2026`, and you've changed the invoice number as well as the year. `REPLACE` only touches characters 5 to 8 and returns `INV-2026-2025`. When the position is fixed, `REPLACE` is safer.

`SUBSTITUTE` has a fourth argument that says which match to change, so `=SUBSTITUTE(A11,"2025","2026",1)` also works. It's case-sensitive too: asking it to change "inv" does nothing to "INV".

## FIND vs SEARCH

Both tell you the position of one piece of text inside another. `FIND` is case-sensitive. `SEARCH` ignores case and accepts wildcards, where `?` is any one character and `*` is any number of them.

Here people have typed purchase order numbers into a notes column:

| Note | `=FIND("PO-",A2)` | `=SEARCH("PO-",A2)` | `=SEARCH("PO?1",A2)` |
|---|---|---|---|
| Rush order PO-1187 | 12 | 12 | 12 |
| Rush order po-1190 | `#VALUE!` | 12 | 12 |
| Rush order PO 1195 | `#VALUE!` | `#VALUE!` | 12 |
| Phone order, no number | `#VALUE!` | `#VALUE!` | `#VALUE!` |

The last column finds all three, since `?` matches the dash and the space. The `#VALUE!` in the bottom row is only Excel's way of saying "not found". To turn that into a yes or no you can filter on:

```
=IF(ISNUMBER(SEARCH("PO?1",A2)),"Yes","No")
```

If you're looking for a real question mark or asterisk with `SEARCH`, type a tilde before it, as in `"~?"`.

Most of the time you'll use these functions to find a separator:

```
=FIND(",",A6)     6      in "Smith, John"
=FIND("@",A7)     11     in "john.smith@example.com"
```

The number isn't interesting by itself. It's what you give to `LEFT` and `MID` in the next section.

## Extracting parts of text

`LEFT`, `RIGHT` and `MID` take a set number of characters. That's fine for codes that are always the same length. Names and emails aren't, so you let `FIND` work out the number.

**First name.** Take everything before the first space:

```
=LEFT(A2,FIND(" ",A2)-1)     John
```

This returns `#VALUE!` when the cell has only one word, like Madison. Add a space for `FIND` to find, and it works for both:

```
=LEFT(A2,FIND(" ",A2&" ")-1)
```

**Last name.** There are two choices here, and they disagree when there's a middle name. For Mary Ann Jones:

```
=MID(A3,FIND(" ",A3)+1,100)                          Ann Jones
=TRIM(RIGHT(SUBSTITUTE(A3," ",REPT(" ",100)),100))   Jones
```

The first takes everything after the first space. The second replaces each space with 100 spaces, takes the last 100 characters, and trims what's left, so you always get the last word. Neither one knows that Van Dyke is one surname. Sort the results and read through them.

**Names written backwards.** `Smith, John` needs both halves, joined the other way round:

```
=MID(A5,FIND(",",A5)+2,50)&" "&LEFT(A5,FIND(",",A5)-1)     John Smith
```

**Email domain.** Take everything after the @:

```
=MID(E2,FIND("@",E2)+1,100)     example.com
```

![Diagram of MID+FIND pulling the domain from an email address](/images/blog/excel-text-functions-clean-data-03.webp)

The 100 just means "the rest". If fewer characters are left, `MID` stops at the end and doesn't add anything.

**A number from the middle of a code.** In `CHAIR-0142-BLK` and `LAMP-310-WHT`, the part you want is between two dashes, and its length changes. The third argument of `FIND` says where to start looking, so starting just after the first dash gives you the second:

```
=MID(G2,FIND("-",G2)+1,FIND("-",G2,FIND("-",G2)+1)-FIND("-",G2)-1)     0142
```

Read it as: start after the first dash, and take as many characters as there are before the second. The results are 0142 and 310. They're still text, which is why the first zero is there.

## TEXTBEFORE, TEXTAFTER and TEXTSPLIT (Microsoft 365)

If you have Microsoft 365 or Excel 2024, you can skip most of that counting:

```
=TEXTBEFORE(E2,"@")       john.smith
=TEXTAFTER(E2,"@")        example.com
=TEXTAFTER(A3," ",-1)     Jones
```

The third argument is which separator to use. A negative number counts from the end, so -1 means the last space.

When the separator isn't there, `TEXTBEFORE` and `TEXTAFTER` return `#N/A`. That's a problem for one-word names. The sixth argument is what to show instead, so this returns the whole name:

```
=TEXTBEFORE(A4," ",,,,A4)     Madison
```

`TEXTSPLIT` cuts at every separator and puts each piece in its own cell:

![TEXTSPLIT spilling a full name into columns](/images/blog/excel-text-functions-clean-data-04.webp)

It suits text where every row has the same number of parts. Names often don't, as the picture shows: John Smith's last name ends up in the Middle column. Leave empty cells to the right, or you'll see `#SPILL!`. Write one formula per row as well. If you give `TEXTSPLIT` a whole column at once, you only get the first piece of each cell.

Addresses with commas are a better match. `=TEXTSPLIT(A2,", ")` turns `48 Hill Road, Boston, MA, 02108` into four cells, and the ZIP code keeps its zero because the pieces are text.

I use Office LTSC 2021, which has none of these three. In Excel 2021 and earlier, use the `LEFT` and `MID` formulas from the last section. To split an address, enter this in the first empty column and fill it right across four:

```
=TRIM(MID(SUBSTITUTE($A2,",",REPT(" ",100)),(COLUMNS($B2:B2)-1)*100+1,100))
```

It's the same trick with 100 spaces. `COLUMNS($B2:B2)` counts 1, 2, 3, 4 as you fill to the right, so each column takes the next piece. It assumes the formula starts in column B and that no address is longer than 100 characters.

The file you send also matters. A workbook with `TEXTSPLIT` in it shows `#NAME?` when someone recalculates it in an older version. If you don't know what the other person has, paste the results as values first.

## Joining text

The `&` sign joins anything to anything, in every version of Excel:

```
=A2&", "&B2&", "&C2&", "&D2&" "&E2
12 Oak Street, Apt 4, Austin, TX 78701
```

The next address has no apartment, and the empty cell leaves its comma behind: `48 Hill Road, , Boston, MA 02108`.

`TEXTJOIN` solves that in Excel 2019 and later. You give it the separator once, and `TRUE` tells it to skip empty cells:

```
=TEXTJOIN(", ",TRUE,A3:C3,D3&" "&E3)
48 Hill Road, Boston, MA 02108
```

I joined the state and ZIP with `&` because they need a space between them, not a comma. `CONCAT`, also from Excel 2019, joins a whole range but has no separator, so it's better for building codes than addresses. In older versions, this skips the empty unit:

```
=A3&IF(B3="","",", "&B3)&", "&C3&", "&D3&" "&E3
```

Numbers and dates lose their format when you join them. With 12/18/2026 in B6:

```
="Payment due "&B6                       Payment due 46374
="Payment due "&TEXT(B6,"mm/dd/yyyy")    Payment due 12/18/2026
```

`TEXT` takes a value and the format you want to see. It can also rescue ZIP codes that were stored as numbers: `=TEXT(B9,"00000")` turns 2108 back into 02108.

For an address label on separate lines, use `CHAR(10)` as the separator and turn on **Home > Wrap Text**.

## Turning text into real numbers

Everything these functions return is text, even when it looks like a number. `SUM` ignores text in a range, so a column of extracted amounts adds up to 0.

If the text matches your computer's number format, there are two short ways to convert it:

```
=VALUE(A10)     980
=--A10          980
```

The double minus isn't a special operator. The first minus turns the text into a negative number, and the second turns it back. You'll see it inside other formulas, such as `=SUMPRODUCT(--A10:A11)`, which adds up text amounts without a helper column. Both ways return `#VALUE!` if a cell contains anything Excel can't read as a number.

European files need `NUMBERVALUE`, available since Excel 2013. Many European countries write 1.234,56 where the US writes 1,234.56. You tell the function which character is the decimal sign and which one separates thousands:

```
=NUMBERVALUE(B2,",",".")     1,234.56
```

In the practice file one amount has a euro sign, so I remove it first:

```
=NUMBERVALUE(SUBSTITUTE(B2,"€",""),",",".")
```

![European formatted numbers converted with NUMBERVALUE](/images/blog/excel-text-functions-clean-data-05.webp)

The total goes from 0 to 14,790.31.

Be careful with amounts such as `1.234`. In a German file that's one thousand two hundred and thirty-four. On a computer with US settings, `VALUE` reads it as 1.234 and gives no error. `NUMBERVALUE` with the separators above returns 1234. If you know where the file came from, name the separators and don't leave it to the computer.

An empty cell gives 0 with `NUMBERVALUE`, which can look like a real amount. To keep it empty, test for that first:

```
=IF(B2="","",NUMBERVALUE(B2,",","."))
```

And don't convert everything that has digits. ZIP codes, phone numbers and account numbers should stay as text.

## Excel text functions FAQ

### How do I remove all spaces in Excel, including the ones between words?

Use `=SUBSTITUTE(A2," ","")`. It's useful for phone numbers and codes. For names, use `TRIM`, which keeps one space between words.

### Why does TRIM not work?

The spaces are probably non-breaking spaces, character 160. Check with `=CODE(RIGHT(A2,1))` for the end of the cell or `=CODE(A2)` for the start, then use `=TRIM(SUBSTITUTE(A2,CHAR(160)," "))`.

### How do I extract text before or after a character?

In Microsoft 365 and Excel 2024, use `TEXTBEFORE` and `TEXTAFTER`. In other versions, use `=LEFT(A2,FIND("-",A2)-1)` for the part before a dash and `=MID(A2,FIND("-",A2)+1,100)` for the part after it.

### Can I delete the messy column after cleaning it?

Yes, but first copy the clean column and paste it back with **Paste Special > Values**. The formulas depend on the messy column, and without this step they turn into `#REF!`.

### Should I use text functions or Flash Fill?

Flash Fill (`Ctrl+E`) is quicker for a list you'll clean once. A formula updates when the data changes, and you can check how it got its answer.

## Start with LEN

Next time a lookup misses something you can see, compare `=LEN(A2)` with the number of letters you count. If they're different, you know there's something hidden in the cell, and the formulas above will remove it. The [practice workbook](/downloads/excel-text-functions-clean-data.xlsx) has one sheet for each problem. For the order to do things in on a full file, see my [Excel data cleaning checklist](/blog/excel-data-cleaning-checklist/).

If your list is too long or too mixed for formulas, I can clean it for you. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample file and tell me how the result should look.
