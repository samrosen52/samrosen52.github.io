---
title: "Project 1: Building Confidence"
layout: project
permalink: /projects/building-confidence/
---

# Project 1: Building Confidence

This R package depends on duckdb and DBI to navigate variables within data lakes. It also helps create confidence intervals for different types of variables.

## Features
- Data exploration arm grabs a number of rows to study outcomes.
- Parameterized SQL query arm creates weighted summaries of selected analysis variables.
- Statistical arm calculates confidence intervals and p-values for both numeric and categorical variables.


## Overview & Context
This collection of R scripts forms the core of my day-to-day research work. Helper functions automate SQL pulls and reduce memory strain in shared environments.

Required building a hive-partitioned data lake mirror of the SAS7bdat structure that the rest of my lab used.

Flipped files to long and compressed into parquet using zstd compression.


## Problem & Research

Write about problem here, and any background research I had to do for this project.

Coming from epidemiological survey work, I loved the ease with which I could use packages like `gtsummary()`. I built many custom wrappers for `gtsummary()` functions to generate tables with unweighted frequencies and weighted proportions and confidence intervals.

I had trouble adapting my previous R workflows to Medicare & Medicaid claims datasets. This data lake was thousands of times larger than my survey research work. I could not fit it all into my R memory. After attempts with `dbplyr`, `data.table`, `arrow`, and even trying to create smaller versions of our 100 GB `.sas7bdat` files, I could not use my regular workflows.

I started to pick up `SQL` and `.parquet` compression techniques.

## Approach & Process

While I had dabbled with `SQL` before in my `ArcGIS` days, I had never before written `SQL` scripts. I used `DBI` as my DataBase Interface and `duckdb` as my Database Management System (DBMS).

```r
sql_query <- "COPY(
  SELECT *
  FROM 'dataset.parquet'
)
TO 'dataset_v2.parquet'
(FORMAT PARQUET)
"

dbExecute(con, sql_query)

```

Write about my approach and process here.

## Solution & Deliverables



## Outcome & Reflection

### What do I like about this project?

### How does this project exhibit my work the best?

### What would I change about this project?

### What are my next steps with this project?

I would like to publish this as an official R package on CRAN, for use by epidemiologists and anyone who works with big data that needs to be presented with profile confidence intervals.


## Additional Notes

A part of me feels like this should be two separate projects. The dividing line between exploratory functions like `get_variable_names()` versus `auto_summary()` feels arbitrary. Functions like `get_var_type()` and its dependency `get_var_type_from_name()` are necessary for both of the prior functions to work.




[Check it out]([https://github.com/samrosen52/building-confidence](https://github.com/samrosen52/building_confidence))
