---
title: "Excel IF Function: Nested IF, IFS, AND/OR and SWITCH with Examples"
description: "How to write IF formulas in Excel that give the right answer, from a simple pass or fail to tiers, blanks and overdue dates, with a free practice workbook."
date: "2026-12-30"
category: "Excel"
---

Sooner or later a sheet has to make a decision. Did this student pass? Is this invoice overdue? Which commission rate applies? You can type the answers by hand, but they'll be wrong as soon as a number changes.

The Excel IF function makes the decision for you. It's easy to start with, and it's also easy to get a wrong answer that looks fine. A blank date counts as overdue, for example, and the word "Absent" passes an exam. I'll show you where that happens and how to stop it.

Every example is in the [free practice workbook](/downloads/excel-if-function-guide.xlsx). The names, companies and prices are invented.

**In this article**

1. [IF syntax](#if-syntax)
2. [Nested IF](#nested-if)
3. [IFS (Excel 2019 and later)](#ifs-excel-2019-and-later)
4. [IF with AND / OR](#if-with-and-or)
5. [SWITCH](#switch)
6. [IF with blanks, text and dates](#if-with-blanks-text-and-dates)
7. [IFERROR and IFNA](#iferror-and-ifna)
8. [Better than long IFs: lookup tables](#better-than-long-ifs-lookup-tables)
9. [Excel IF function FAQ](#excel-if-function-faq)

## IF syntax

`IF` takes three arguments: a test, the answer when the test is TRUE, and the answer when it's FALSE. With scores in column B and a pass mark of 60:

```
=IF(B2>=60,"Pass","Fail")
```

![Excel IF function: pass/fail example with IF](/images/blog/excel-if-function-guide-01.webp)

The test can use `=`, `<>` (not equal), `>`, `<`, `>=` or `<=`. Think about the limit itself. With `>=60` a score of exactly 60 passes, and with `>60` it fails.

Text goes in double quotes, and numbers don't. This matters more than it looks. Suppose you want to count the passes by returning 1 or 0:

```
=IF(B2>=60,1,0)          total with SUM: 4
=IF(B2>=60,"1","0")      total with SUM: 0
```

Both columns look almost the same on the sheet. In the second one, the quotes turn the numbers into text, and `SUM` skips text.

If you leave out the third argument, a failed test shows the word FALSE. To show nothing instead, use two quotes with nothing between them: `=IF(B2>=60,"Pass","")`.

## Nested IF

One `IF` gives two answers. For more than two, put another `IF` where the FALSE answer goes. This turns a score into a grade:

```
=IF(B2>=90,"A",IF(B2>=80,"B",IF(B2>=70,"C",IF(B2>=60,"D","F"))))
```

![Flowchart of a nested IF for grades](/images/blog/excel-if-function-guide-02.webp)

Excel works from left to right and stops at the first test that is TRUE. John's 72 fails the first two tests and passes the third, so he gets a C. The second test doesn't need to say "80 or more, but below 90", because anything from 90 up has already been taken.

That's also why the order matters. Here are the same tests, starting from the bottom:

```
=IF(B3>=60,"D",IF(B3>=70,"C",IF(B3>=80,"B",IF(B3>=90,"A","F"))))     D
```

Mary scored 91 and gets a D. Her score passes the first test, so Excel never reaches the others. There's no error message, just a column where nobody does better than D.

You can start from the lowest limit if you use `<`. This gives a commission rate of 2% below 10,000, 4% below 25,000, 6% below 50,000 and 8% from there up:

```
=IF(B2<10000,2%,IF(B2<25000,4%,IF(B2<50000,6%,8%)))
```

Sales of 18,400 get 4%, which is a commission of 736.00. Whichever way you go, test the values on each limit. Sales of 9,999.99 should get 2%, and exactly 25,000 should get 6%.

Long formulas are easier to read on several lines. Click in the formula bar and press `Alt+Enter` before each `IF`. Excel ignores the line breaks:

```
=IF(B2>=90,"A",
 IF(B2>=80,"B",
 IF(B2>=70,"C",
 IF(B2>=60,"D","F"))))
```

Excel lets you nest up to 64 levels, but [Microsoft advises against it](https://support.microsoft.com/en-us/excel/if-function-nested-formulas-and-avoiding-pitfalls) and so do I. After three or four, I'd look for another way.

## IFS (Excel 2019 and later)

`IFS` does the same job without the nesting. You list a test, its answer, the next test, its answer, and so on:

```
=IFS(B2>=90,"A",B2>=80,"B",B2>=70,"C",B2>=60,"D",TRUE,"F")
```

You close one bracket instead of four. The order rule is the same as before: the first TRUE test wins.

Look at the last pair. `IFS` has no place for "everything else", so you add a test that is always true, which is the word `TRUE` itself. Without it, Peter's 58 matches nothing:

```
=IFS(B4>=90,"A",B4>=80,"B",B4>=70,"C",B4>=60,"D")     #N/A
```

Sometimes that error is useful. If every value should match one of your tests, `#N/A` shows you the ones that don't. You could also end with `TRUE,"Check"`, which is easier on the reader.

`IFS` needs Excel 2019, 2021, 2024 or Microsoft 365. If anyone will open the file in Excel 2016 or earlier, stay with nested `IF`.

## IF with AND / OR

Often one test isn't enough. Say a salesperson gets a 500 bonus for meeting the target with no complaints. `AND` is TRUE only when all its tests are true:

```
=IF(AND(B2>=C2,D2=0),500,0)
```

![Table showing IF+AND results](/images/blog/excel-if-function-guide-03.webp)

Mary sold the most and gets nothing, because she has two complaints. Linda sold exactly her target, and `>=` lets her through.

`OR` is TRUE when at least one test is. This marks everyone the manager should talk to, either for missing the target or for having a complaint:

```
=IF(OR(B2<C2,D2>0),"Review","OK")
```

Mary, Peter and James come back as "Review".

You can put one inside the other. If sales of 60,000 or more make up for complaints:

```
=IF(AND(B2>=C2,OR(D2=0,B2>=60000)),500,0)
```

Now Mary gets her 500. Read it aloud as "met the target, and either no complaints or 60,000 in sales". If the sentence matches the rule you were given, the brackets are probably right.

`AND` is also how you test for a value between two limits. You may be tempted to write `60<=B2<80`, as you would on paper. Excel accepts it and gives the wrong answer every time. It works out `60<=B2` first, gets TRUE or FALSE, and then compares that with 80. In Excel, TRUE and FALSE both count as larger than any number, so the whole test is always FALSE. Write two tests:

```
=IF(AND(B2>=60,B2<80),"Middle","Other")
```

## SWITCH

`SWITCH` compares one cell with a list of exact values. It's a good fit for short codes. With a region code in B2:

```
=SWITCH(B2,"NE","Northeast","SE","Southeast",
 "MW","Midwest","W","West","Check code")
```

| Order | Code | Result |
|---|---|---|
| 3001 | NE | Northeast |
| 3002 | W | West |
| 3003 | SE | Southeast |
| 3004 | MW | Midwest |
| 3005 | NW | Check code |

You name the cell once instead of repeating `B2=` for each code. The last value, with no partner, is the answer when nothing matches. If you leave it out, you get `#N/A`.

The match must be exact, so `NE` with a space after it returns "Check code". `SWITCH(TRIM(B2),...)` takes care of that.

Like `IFS`, it needs Excel 2019 or later. In older versions, put the codes and names in a small table, here in G2:H5, and look them up:

```
=IFERROR(INDEX($H$2:$H$5,MATCH(B2,$G$2:$G$5,0)),"Check code")
```

I'd do this in newer versions too once there are more than about five codes.

## IF with blanks, text and dates

Many wrong `IF` results come from cells that don't hold what the formula assumes. Two more students show the problem. Susan's score is the word "Absent" and David's is empty:

| Student | Score | Simple IF | Safe version |
|---|---|---|---|
| Susan Clark | Absent | Pass | Check |
| David Lee | | Fail | No score |

When Excel compares text with a number, the text always counts as larger, so "Absent" is more than 60. An empty cell counts as 0. The safe version deals with both before it looks at the score:

```
=IF(B7="","No score",IF(ISNUMBER(B7),IF(B7>=60,"Pass","Fail"),"Check"))
```

### Empty cells

There are two ways to test for a blank, and they don't always agree. `ISBLANK` is TRUE only when the cell holds nothing at all. If a cell contains a formula that returned `""`, it looks empty, but `ISBLANK` says FALSE. The test `=I2=""` says TRUE for both, so it's the one I'd normally use.

### Cells that contain a word

`IF` doesn't understand wildcards. If F3 says "Check in the mail", this still returns "Other", because Excel looks for the asterisks themselves:

```
=IF(F3="*check*","Check","Other")                         Other
=IF(ISNUMBER(SEARCH("check",F3)),"Check","Other")         Check
```

`SEARCH` returns the position of the word, or an error if it isn't there, and `ISNUMBER` turns that into TRUE or FALSE. It ignores upper and lower case. Use `FIND` in its place when case matters.

### Overdue dates

Here is a list of invoices, with today's date in K2 (12/30/2026 in the example, `=TODAY()` in real life). The due date is in C and the payment date in D. The first idea is usually this:

```
=IF(C2<$K$2,"Overdue","Open")
```

| Invoice | Due | Paid on | First idea | Better |
|---|---|---|---|---|
| INV-501 | 12/10/2026 | 12/08/2026 | Overdue | Paid |
| INV-502 | 12/15/2026 | | Overdue | Overdue |
| INV-503 | 01/15/2027 | | Open | Open |
| INV-504 | 12/30/2026 | | Open | Open |
| INV-505 | | | Overdue | No due date |

It chases a customer who has already paid. It also calls INV-505 overdue, because an empty due date counts as 0, which is earlier than any real date. The better version asks the questions in a sensible order:

```
=IF(D2<>"","Paid",IF(C2="","No due date",IF(C2<$K$2,"Overdue","Open")))
```

If you need to write a date inside the formula, use `DATE`. In quotes it's text, and since text counts as larger than any number, the test is always TRUE. INV-503 is due on 01/15/2027:

```
=IF(C4<"12/31/2026","Before","After")              Before (wrong)
=IF(C4<DATE(2026,12,31),"Before","After")          After
```

My guide to [Excel dates and times](/blog/excel-dates-and-times/) explains why dates are numbers and what to do when yours are text.

## IFERROR and IFNA

`IFERROR` shows something else when a formula fails. It's useful for errors you expect and risky for the ones you don't. This table shows the change in sales from one year to the next:

| Product | Last year | This year | Change | With IFERROR |
|---|---|---|---|---|
| Desk Lamp | 4,000 | 4,600 | 15.0% | 15.0% |
| Office Chair | 0 | 3,200 | #DIV/0! | New |
| Filing Cabinet | 2,500 | n/a | #VALUE! | New |

```
=IFERROR((C2-B2)/B2,"New")
```

"New" is right for the chair, which had no sales last year. The filing cabinet isn't new. Someone typed "n/a" in the sales column, and `IFERROR` has hidden it.

When you know what causes the error, test for that:

```
=IF(B2=0,"New",(C2-B2)/B2)
```

The chair still says "New", and the cabinet goes back to `#VALUE!`, so you can see there's something to fix.

`IFNA` (Excel 2013 and later) is a safer choice around lookups. It replaces `#N/A`, which means "not found", and leaves every other error visible:

```
=IFNA(VLOOKUP(B2,$G$2:$H$5,2,FALSE),"Check code")
```

I'd also avoid returning 0 for an error. A zero looks like a real result and pulls the average down. A short word or an empty text is better.

## Better than long IFs: lookup tables

This formula sets a shipping fee by weight. It has seven levels:

```
=IF(B2<1,5.95,IF(B2<5,7.95,IF(B2<10,12.5,IF(B2<20,18,
 IF(B2<50,27.5,IF(B2<100,45,IF(B2<150,80,110)))))))
```

It works. But when the fees go up, someone has to find each number between the brackets, change it and copy the formula to every row again. Anyone reading the sheet can't see the fees at all.

Put them in a small table instead. G2:G9 holds the weight where each fee starts, and H2:H9 holds the fee:

```
=XLOOKUP(B2,$G$2:$G$9,$H$2:$H$9,,-1)
```

![Long nested IF vs short lookup table solution](/images/blog/excel-if-function-guide-04.webp)

The `-1` tells Excel to use the next smaller value when there's no exact match. A parcel of 47.5 lb falls back to the row for 20 and costs 27.50. The two commas together skip the "not found" text.

`XLOOKUP` needs Excel 2021 or later. This works in every version, as long as the weights are sorted from smallest to largest:

```
=VLOOKUP(B2,$G$2:$H$9,2,TRUE)
```

Both give the same fees as the long formula for all five parcels in the workbook. Try the same check when you replace one of your own: keep the old column beside the new one, compare them, and delete the old one when every row agrees. For more on tiers, see [VLOOKUP vs XLOOKUP vs INDEX MATCH](/blog/vlookup-vs-xlookup-vs-index-match/#approximate-match-lookups).

A few levels of `IF` are still fine when the rules rarely change. I used nested `IF` in a [business tax calculator](/projects/federal-and-new-jersey-business-tax-calculator-by-business-type/), where the formulas compare the income with each bracket limit and return the matching rate. And some rules only have two outcomes. In a [loan tracker](/projects/loan-tracker-template-with-automatic-interest-due-dates-and-penalties/) I built, loans of 500 or less had 10% interest and larger ones 20%. A rule like that needs one `IF`:

```
=IF(B2<=500,10%,20%)
```

## Excel IF function FAQ

### Can an IF formula have three conditions?

Yes. Use `AND` if all three must be true and `OR` if any one is enough:

```
=IF(AND(A2>0,B2>0,C2>0),"OK","Check")
```

If you want three different answers, nest one `IF` inside another or use `IFS`.

### Why does my IF formula return the wrong answer?

Click the cell and open **Formulas > Evaluate Formula**. It works through the formula one step at a time, so you can see which test goes wrong. Look first for numbers stored as text, tests in the wrong order, and empty cells.

### Is IF case-sensitive?

No. `=IF(A2="yes",1,0)` gives 1 for yes, Yes and YES. For an exact comparison, use `=IF(EXACT(A2,"yes"),1,0)`.

### What is the difference between IFS and SWITCH?

`IFS` takes a full test each time, so it can handle ranges such as `B2>=80`. `SWITCH` compares one value with a list of exact matches.

### Can IF change the colour of a cell?

No, a formula only returns a value. To colour cells by a rule, use [conditional formatting](/blog/excel-conditional-formatting/), which accepts the same kind of tests.

## Test the limits first

Before you copy an `IF` down a long list, try it on five or six rows: a value on each limit, an empty cell and a cell with text in it. The [practice workbook](/downloads/excel-if-function-guide.xlsx) has rows like these to experiment with. If you want to review `AND`, `OR` and the other basic functions first, start with [25 essential Excel functions](/blog/essential-excel-functions/).

If you've inherited a formula that nobody dares to touch, I can untangle it. See my [Excel formulas service](/services/#formulas), or [send me a message](/contact/) with a sample file and the rule in plain words.
