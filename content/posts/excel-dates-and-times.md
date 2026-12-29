---
title: "Excel Dates and Times: Formats, Formulas and Fixing Text Dates"
description: "How Excel stores dates, the formulas for deadlines, ages and hours, and how to turn text dates into real ones, with a free practice workbook."
date: "2026-12-29"
category: "Excel"
---

A date column can look perfect and still be wrong. The report sorts April before February, a deadline lands on a holiday, or a full week of work adds up to 17 hours.

Excel date formulas are simple once you know what's in the cell. Most of the trouble comes from two things: a number in the wrong format, or text that only looks like a date. This guide covers both, then deadlines, ages, working hours and text dates.

The examples are in the [free practice workbook](/downloads/excel-dates-and-times.xlsx), one sheet for each topic, with the formulas in place. Dates here are written mm/dd/yyyy, and the names and figures are invented.

**In this article**

1. [How Excel stores dates and times](#how-excel-stores-dates-and-times)
2. [Date formats and regional settings](#date-formats-and-regional-settings)
3. [Essential date functions](#essential-date-functions)
4. [Working days and deadlines](#working-days-and-deadlines)
5. [Ages, tenure and differences](#ages-tenure-and-differences)
6. [Times and durations](#times-and-durations)
7. [Converting text dates to real dates](#converting-text-dates-to-real-dates)
8. [Showing dates as text](#showing-dates-as-text)
9. [Excel date formulas FAQ](#excel-date-formulas-faq)

## How Excel stores dates and times

Excel keeps a date as a whole number that counts days. Day 1 is January 1, 1900. By March 15, 2023 the count had reached 45000, so if you see 45000 where you expected a date, nothing is lost. The cell has the General format. Press `Ctrl+1`, choose **Date**, and it comes back.

![Same cell shown as date and as serial number](/images/blog/excel-dates-and-times-01.webp)

A time is a fraction of a day. Noon is 0.5 and 6:00 AM is 0.25. Put the two together and 46385.75 is 12/29/2026 at 6:00 PM.

This is why you can do arithmetic with dates. `=A2+30` is 30 days later, and one date minus another is the number of days between them. To separate a date from its time, with both in A5:

```
=INT(A5)        12/29/2026
=MOD(A5,1)      6:00 PM
```

Exports from other systems often include a time you can't see because the format hides it. A date with a time isn't equal to the same date without one, so an exact lookup misses it and a date total can leave it out. `INT` fixes that. I show what it does to a monthly total in my guide to [SUMIFS and COUNTIFS](/blog/sumifs-countifs-averageifs-excel/#totals-between-two-dates).

There are two limits to know about. Excel doesn't recognise dates before 1900, so 07/04/1885 stays as text. And some workbooks, often ones that started on an older Mac, count from 1904 instead. The same date is [1,462 days apart](https://support.microsoft.com/en-us/excel/change-the-date-system-format-or-two-digit-year-interpretation) in the two systems, so if pasted dates are out by about four years, look at **File > Options > Advanced > Use 1904 date system**.

## Date formats and regional settings

The format changes what you see and leaves the number alone. For your own format, press `Ctrl+1`, choose **Custom** and type a code.

![Custom date codes and their results](/images/blog/excel-dates-and-times-02.webp)

The letter `m` has two meanings. It's normally the month, but directly after `h` or before `ss` it means minutes. That's why `h:mm` works for times.

I like `dd-mmm-yyyy` for anything going to people in more than one country. 03/05/2026 is March 5 to an American and May 3 to someone in London. Nobody misreads 05-Mar-2026.

The same confusion happens when you open a file. Excel reads typed and imported dates using your computer's regional settings (in Windows, **Settings > Time & language > Language & region**). Suppose a file uses dd/mm/yyyy and your computer expects mm/dd/yyyy:

| In the file | Meant to be | What Excel makes of it |
|---|---|---|
| 03/04/2026 | April 3 | March 4, a real date but the wrong one |
| 15/03/2026 | March 15 | Text, because there is no month 15 |
| 07/02/2026 | February 7 | July 2, a real date but the wrong one |
| 28/01/2026 | January 28 | Text |

The text dates are easy to spot. The swapped ones aren't, because they look fine. If a column has some dates on the left of the cell and some on the right, don't convert only the ones on the left. The others are probably wrong too.

## Essential date functions

These all work in every version you're likely to have, except where I say so. A2 holds an invoice date, 01/31/2026.

```
=DATE(2026,1,31)      01/31/2026    builds a date from numbers
=TODAY()              today's date, updated every day
=EDATE(A2,1)          02/28/2026    one month later
=EDATE(A2,12)         01/31/2027    one year later
=EOMONTH(A2,1)        02/28/2026    end of next month
=EOMONTH(A2,-1)+1     01/01/2026    first day of this month
=DAY(EOMONTH(A2,0))   31            days in this month
```

`EDATE` and `EOMONTH` often show a five-digit number at first. Format the cell as a date.

Be careful when you build a payment schedule. If each row adds one month to the row above, January 31 becomes February 28, and every later date stays on the 28th. Count from the first date instead:

```
=EDATE($A$2,1)     02/28/2026
=EDATE($A$2,2)     03/31/2026
```

In a list, replace the 1 and 2 with `ROWS(A$2:A2)`, which counts up as you copy it down. If the dollar signs are new to you, read [cell references explained](/blog/excel-cell-references-relative-absolute-mixed/).

`WEEKDAY` gives the day of the week as a number. By default Sunday is 1. With 2 as the second argument Monday is 1, which I find easier because the weekend is then anything above 5:

```
=WEEKDAY(A2,2)             6             a Saturday
=A2-WEEKDAY(A2,2)+1        01/26/2026    the Monday of that week
```

The second formula is handy for grouping orders by week.

`WEEKNUM` numbers the weeks of the year, but countries count them differently. For Sunday 01/04/2026, `=WEEKNUM(B2)` returns 2 and `=ISOWEEKNUM(B2)` returns 1. The ISO version is the usual one in Europe and needs Excel 2013 or later. Ask which one the other side uses before you send a weekly report.

Excel has no quarter function. `=ROUNDUP(MONTH(A2)/3,0)` does it.

## Working days and deadlines

`NETWORKDAYS` counts the working days between two dates, leaving out Saturdays and Sundays. Both the first and last day are counted. For a job that runs from 11/02/2026 to 11/30/2026:

```
=NETWORKDAYS(B2,B3)     21
```

Excel doesn't know your holidays, so give it a list. Type the dates in a column, here D2:D4, and add it as the third argument:

```
=NETWORKDAYS(B2,B3,$D$2:$D$4)     19
```

![Excel date formulas: NETWORKDAYS with a holiday list](/images/blog/excel-dates-and-times-03.webp)

Veterans Day and Thanksgiving are inside the period, so two days come off. Christmas is in the list too, but it's outside the dates and changes nothing. You can keep several years of holidays in one list. The entries have to be real dates, though.

`WORKDAY` goes the other way. Give it a start and a number of working days, and it returns a date:

```
=WORKDAY(B2,10,$D$2:$D$4)      11/17/2026    10 working days after the start
=WORKDAY(B3,-5,$D$2:$D$4)      11/20/2026    5 working days before the end
```

It doesn't count the start date, while `NETWORKDAYS` does. That difference of one day causes a lot of arguments, so agree what "within 10 working days" means before you build the sheet.

To move a due date that may fall on a weekend or holiday to the next working day, go back one day and ask for one working day. With 12/25/2026 in B4, this returns Monday 12/28/2026:

```
=WORKDAY(B4-1,1,$D$2:$D$4)
```

If your weekend isn't Saturday and Sunday, use the `.INTL` versions (Excel 2010 and later). The third argument says which days are off:

```
=NETWORKDAYS.INTL(B2,B3,7,$D$2:$D$4)            19    Friday and Saturday off
=NETWORKDAYS.INTL(B2,B3,"0000001",$D$2:$D$4)    23    only Sunday off
```

The text version has seven digits, starting from Monday, and 1 means a day off. It covers any pattern, so I'd rather use it than look up the codes. `WORKDAY.INTL` works the same way.

## Ages, tenure and differences

To count complete years or months, use `DATEDIF`. Excel doesn't suggest it as you type, so you have to write it in full. Mary Jones was hired on 08/17/2019 (B2), and C2 holds 12/29/2026:

```
=DATEDIF(B2,C2,"y")      7     complete years
=DATEDIF(B2,C2,"ym")     4     months left over after the years
=DATEDIF(B2,C2,"m")      88    complete months in total
```

Join two of them for a label:

```
=DATEDIF(B2,C2,"y")&" years, "&DATEDIF(B2,C2,"ym")&" months"
```

This gives `7 years, 4 months`. Use `TODAY()` in place of C2 and it stays current. For an age, put the date of birth in B2. The earlier date always goes first, or you get `#NUM!`.

There's also an `"md"` unit for the days left over. Don't use it. Microsoft's own [DATEDIF page](https://support.microsoft.com/en-au/office/datedif-function-25dba1a4-2812-480b-84dd-8b32a451b35c) warns that it can return a negative number, a zero or an inaccurate result. Take the last complete month away from the end date instead:

```
=C2-EDATE(B2,DATEDIF(B2,C2,"m"))     12
```

So Mary's full tenure is 7 years, 4 months and 12 days.

`YEARFRAC` returns the difference as a decimal, which suits calculations such as leave earned or interest:

```
=YEARFRAC(B2,C2,1)     7.37
```

Include the last argument. Without it, Excel assumes every month has 30 days. With 1, it uses the actual days. For someone's age, stay with `DATEDIF`, because rounding down a `YEARFRAC` result can be wrong on or near a birthday.

For plain days, subtract: `=C2-B2` returns 2,691.

## Times and durations

Because a time is part of a day, you can't add 2 to a time and get two hours later. You'd get two days. Use `TIME`, or divide the hours by 24. With 9:15 AM in A2:

```
=A2+TIME(2,30,0)     11:45 AM
=A2+2.5/24           11:45 AM
```

`TIME` starts again at 24 hours, so `=TIME(30,0,0)` is 6 hours, not 30. For long durations use `=30/24`.

The classic timesheet problem is the weekly total. Here each day is end minus start minus break, `=C2-B2-D2`, and the days add up to 41 hours 15 minutes. The total cell shows 17:15.

![Timesheet total shown wrongly and with [h]:mm](/images/blog/excel-dates-and-times-04.webp)

The sum is right. The `h:mm` format shows the time of day and drops the complete day, 24 hours, from the display. Press `Ctrl+1`, choose **Custom** and type `[h]:mm`. The square brackets tell Excel to keep counting past 24.

To calculate pay, turn the time into ordinary hours first by multiplying by 24. With the total in E8 and an hourly rate of 20.00 in E10:

```
=E8*24          41.25
=E8*24*E10      825.00
```

Format both results as numbers. If you skip the first `*24`, the pay comes out at 34.38, and it's easy to miss in a long list.

A night shift needs one more trick. From 22:00 to 6:00, end minus start is negative and Excel fills the cell with `#####`. `MOD` puts it right, and it works for day shifts too:

```
=MOD(C2-B2,1)     8:00
```

Times can arrive as text or as plain numbers. `=TIMEVALUE("2:30 PM")` returns the time 2:30 PM. If a system exports 1430 for 2:30 PM, use `=TIME(INT(E2/100),MOD(E2,100),0)`.

For a real example, see these [timesheets with pay-period summaries](/projects/employee-and-contractor-timesheets-with-automatic-pay-period-summaries/) I worked on for a US home-care business, where each person's hours and pay feed a summary sheet.

## Converting text dates to real dates

First find out what you have. Real dates sit on the right of the cell and text sits on the left, unless someone has changed the alignment. `=ISNUMBER(A2)` is a surer test: FALSE means text. Changing the cell format does nothing to a text date, which is how most people discover they have one.

**Text to Columns** is the quickest fix for one column, and you don't need a formula:

1. Select the column and go to **Data > Text to Columns**.
2. Click **Next** twice to reach step 3.
3. Choose **Date** and pick the order the text is in *now*. For 03/15/2026 that's MDY, and for 15/03/2026 it's DMY.
4. Click **Finish**, then format the column as you like.

![Text to Columns step 3 choosing MDY date format](/images/blog/excel-dates-and-times-05.webp)

People often choose the format they want to end up with, and that's how days and months get swapped.

**DATEVALUE** converts text in a formula. `=DATEVALUE("March 15, 2026")` works, and so does `"03/15/2026"` on a computer with US settings. On one set to dd/mm/yyyy, the second gives `#VALUE!`, and `"03/04/2026"` silently becomes April 3.

If other people will open the file, take the text apart yourself. These give the same answer on every computer:

| Text in A2 | Formula |
|---|---|
| 03/15/2026 | `=DATE(RIGHT(A2,4),LEFT(A2,2),MID(A2,4,2))` |
| 15/03/2026 | `=DATE(RIGHT(A2,4),MID(A2,4,2),LEFT(A2,2))` |
| 20260315 | `=DATE(LEFT(A2,4),MID(A2,5,2),RIGHT(A2,2))` |
| 2026-03-15T14:30:00Z | `=DATEVALUE(LEFT(A2,10))+TIMEVALUE(MID(A2,12,8))` |

The first two need two-digit days and months. For 3/5/2026, use Text to Columns. The Z in the last one means the time is UTC, so you may have to adjust it for your time zone. If a formula returns `#VALUE!` on text that looks right, there's probably a space in the cell, and `TRIM` will remove it. For other layouts, see my guide to [splitting columns](/blog/split-combine-columns-excel/).

**Power Query** (Excel 2016 and later) is best for a file that arrives every month. Load it with **Data > From Text/CSV** and choose **Transform Data**. Then:

1. If there's a **Changed Type** step in the list on the right, delete it. Excel may already have guessed the dates wrongly there.
2. Right-click the date column and choose **Change Type > Using Locale**.
3. Pick **Date** as the type, and the country the file came from as the locale, for example English (United Kingdom) for dd/mm/yyyy.

Next month you click Refresh and the dates are right.

What about a file that's already half converted, like the one in the regional settings table? Import it again if you can. If you no longer have the original, this repairs the column. B2 is what Excel shows on a computer with US settings:

```
=IF(ISNUMBER(B2),DATE(YEAR(B2),DAY(B2),MONTH(B2)),
 DATE(RIGHT(B2,4),MID(B2,4,2),LEFT(B2,2)))
```

It swaps the day and month in the real dates and builds the rest from the text. On the four rows in the table it returns 04/03/2026, 03/15/2026, 02/07/2026 and 01/28/2026. Use it only when you're sure the whole column came in as dd/mm/yyyy, because it would damage dates that are already right.

Dates are one step in a longer job. My [data cleaning checklist](/blog/excel-data-cleaning-checklist/) shows where they fit.

## Showing dates as text

When you join a date to some words, the format disappears. With 03/05/2026 in A2, `="Due "&A2` gives `Due 46086`. `TEXT` applies a format as it joins, using the same codes as before:

```
=TEXT(A2,"mm/dd/yyyy")                        03/05/2026
=TEXT(A2,"dddd")                              Thursday
="Sales report for "&TEXT(A2,"mmmm yyyy")     Sales report for March 2026
="orders_"&TEXT(A2,"yyyy-mm-dd")              orders_2026-03-05
```

The last one is good for file names, because names that start with the year sort in date order.

The result is text. It won't work in a date filter, it can't be used for counting days, and month names sort alphabetically, so April comes first. Keep the real date in its own column and use `TEXT` only for headings, labels and mail merge fields. If you just want a cell to show `March 2026`, use the custom format `mmmm yyyy` and leave the date as it is.

The codes also follow the computer's language. On a German system, for example, the year code is `JJJJ`, so a `TEXT` formula written in the US can show the wrong thing there.

## Excel date formulas FAQ

### Why does Excel show ##### instead of a date?

Usually the column is too narrow. Double-click the line between the column letters to widen it. If that doesn't help, the cell holds a negative date or time, such as an end time earlier than the start.

### How do I add months to a date in Excel?

Use `=EDATE(A2,3)` for three months later, or `-3` for three months earlier. If the day doesn't exist in the new month, you get the last day of that month.

### How do I stop Excel changing numbers into dates?

Format the cells as Text before you type or paste, or type an apostrophe first, as in `'3-4`. Once Excel has turned 3-4 into a date, going back to General only shows the serial number. You have to enter the value again.

### How do I enter today's date so it doesn't change?

Press `Ctrl+;`. `Ctrl+Shift+;` enters the current time. `=TODAY()` changes every day, so don't use it to record when something happened.

### Can I type a two-digit year?

You can, but Excel has to guess the century, and it can guess wrong for dates of birth and long contracts. Type all four digits.

## Check one date column today

Open a file you use often and put `=ISNUMBER()` next to its date column. If every row says TRUE, look at a few dates you know, to be sure the day and month aren't swapped. If some say FALSE, make a copy and try Text to Columns first.

If you have a file full of mixed or swapped dates and you're not sure which ones to trust, I can sort it out for you. See my [Excel data cleaning service](/services/#data-cleaning), or [send me a message](/contact/) with a sample and tell me where the file came from.
