---
title: "Microsoft Excel and its use in office work"
description: "What offices actually use Excel for, the features worth learning first, and the habits that keep spreadsheets from turning into a mess."
date: "2026-12-14"
category: "Excel"
---

I started using Excel at work long before I became a freelancer. For twelve years I was a finance coordinator at PTCL, and after that I worked in accounts, ending up as an assistant manager. In every one of those jobs Excel was open on my screen from morning to evening. SAP and Oracle held the official numbers, but the real day-to-day work (checking, reconciling, reporting) happened in spreadsheets.

Since 2022 I've worked full time as a freelancer, and after more than 1,100 projects I can say the pattern is the same everywhere. Small shops, sales teams, accounts departments and large companies all run a surprising amount of their work through Excel. Here is what they use it for, and what's worth learning if you work in an office.

## What offices use Excel for

### Keeping lists and records

The most common use is also the simplest: a list. Customers, suppliers, stock items, staff, invoices, leads. Excel is where people keep a list when it's too big for a notebook and too small or too informal for a proper database. A well-kept list with one row per record and one column per detail is the base for almost everything else on this page.

### Calculations and budgets

Excel started as a calculator for accountants, and that's still a big part of its job. Budgets, expense claims, salary sheets, commission calculations, loan schedules and cost estimates are all formulas at heart. The value is that when one number changes, everything that depends on it updates by itself.

### Reports and summaries

Managers rarely want to see 5,000 rows. They want totals by month, by region or by product. Pivot tables do this in a few clicks, and functions like `SUMIFS` and `COUNTIFS` handle the cases where you need a fixed report layout that looks the same every month.

### Charts

A chart makes a trend obvious in a way a column of numbers never does. Most office charts are simple: sales by month, expenses by category, targets against actuals. A clean bar or line chart with a clear title is usually all a report needs. My guide to [Excel charts](/blog/excel-charts-guide/) shows how to choose one and tidy it up.

### Cleaning and merging data

This is the part most people underestimate, and it's where much of my client work comes from. Data arrives from different systems in different formats: names in capitals, dates written three different ways, phone numbers with and without dashes, the same customer listed twice. Before you can report on anything, it has to be made consistent. Excel's text functions, Remove Duplicates and Power Query exist for exactly this.

### Planning and tracking

Project timelines, delivery schedules, leave planners, attendance sheets and to-do trackers. Many offices run their planning on a shared workbook, because everyone already knows how to open it.

### Templates and forms

Invoices, quotations, purchase orders and order forms are often Excel templates. The layout stays fixed, someone fills in a few cells, and the formulas do the totals and tax.

## Features worth learning first

You don't need to know all of Excel. In my experience these cover most office work:

1. Tables (Ctrl + T). Turning a range into a table gives you filters, banded rows and formulas that extend automatically when you add data. It's the single easiest upgrade to most spreadsheets.
2. Sorting and filtering. Basic, but people still scroll through thousands of rows looking for something a filter would find in two seconds.
3. `XLOOKUP` or `VLOOKUP`. Pulling a value from another list, such as a price for a product code or a department for an employee ID. `XLOOKUP` is available in Excel 2021 and Microsoft 365 and is easier to use than `VLOOKUP`.
4. [`SUMIFS` and `COUNTIFS`](/blog/sumifs-countifs-averageifs-excel/). Totals and counts with conditions, like sales for one region in one month.
5. Pivot tables. The fastest way to summarise a large list in different ways.
6. Data validation. Drop-down lists and input rules that stop people typing "Lahore", "lahore" and "LHR" for the same city.
7. Conditional formatting. Highlighting overdue dates, negative balances or duplicates so problems stand out.
8. Power Query. Importing, cleaning and combining files with steps you can repeat next month with one click on Refresh.

## Habits that keep spreadsheets useful

Most spreadsheet problems I'm asked to fix aren't caused by missing skills. They come from small habits that add up over time.

Keep raw data and reports on separate sheets. When the data sheet holds only data, with one header row and no blank rows or merged cells, every formula, filter and pivot table works properly.

Avoid typing numbers into formulas. A formula like `=B2*0.17` hides the tax rate inside it. Put 17% in its own cell, label it, and refer to that cell. When the rate changes you update one cell instead of hunting through hundreds of formulas.

Don't merge cells inside data. It looks tidy but breaks sorting, filtering and copying. Use "Center Across Selection" for headings instead.

Write dates as real dates. A date typed as text ("12.03.2026") can't be sorted or calculated properly. Check that Excel recognises it, which you can see when it aligns to the right of the cell by default.

Save versions before big changes. A quick "Save As" with the date in the file name has saved me more than once.

## When Excel work should be automated

If you do the same steps in Excel every week, such as copying data from one file to another, cleaning the same columns or building the same report, that work can usually be automated. Power Query handles most repeated cleaning and merging without any code. VBA macros handle the rest: formatting reports, creating one file per branch, or emailing results. A job that takes a day by hand often comes down to a few minutes.

That's most of what I do for clients now, and it's also the reason I'd encourage anyone in an office job to learn a little more Excel than they need today. It's still the tool most offices reach for first.

---

*Have a spreadsheet task that takes too much of your week? [Send me a message](/contact/) with a sample file and I'll tell you how it can be simplified.*
