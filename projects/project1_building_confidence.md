---
title: "Building Confidence"
layout: project
permalink: /projects/building-confidence/
---

# Building Confidence

This R package depends on duckdb, DBI, and [`auto_summary`](/projects/auto-summary/) to create weighted sums and confidence intervals for any selected variable in a dataset.

## Features
- Parameterized SQL query arm creates weighted summaries of selected analysis variables.
- Statistical arm calculates confidence intervals and p-values for both numeric and categorical variables.


---
title: "Building Confidence"
layout: project
permalink: "/projects/building-confidence/"
summary: "Building confidence intervals without loading in large datasets."
tags: ["R", "SQL"]
role: "Creator; Analyst"
timeline: "Oct 2026 to Dec 2026"
tools: ["R", "SQL", "DuckDB"]
repo: "https://github.com/samrosen52/building-confidence"
# demo: "https://example.com"          # optional second button
# image: "/assets/images/profile.jpg"
# image_alt: "Describe the image"
---

## Overview

The `building_confidence` package in R forms the core of my day-to-day research work. Helper functions automate SQL pulls and reduce memory strain in shared environments. This project required building a zstd-compressed, hive-partitioned data lake mirror of the SAS7bdat structure that the rest of my lab used. With this package, I can easily create unweighted or weighted descriptive tables for any project.

## The problem

After creating my [`auto_summary`](/projects/auto-summary/) package, I needed a way to incorporate weighting into my dataset. Weights come in many names. Survey weights match the sample distribution to a population of interest. Inverse probability of treatment weights (IPTW) use propensity score weighting to construct pseudo-populations and counterfactual worlds. It's hard to do this kind of weighting, and quickly create different types of confidence intervals on large datasets.

## Approach

Many of my past survey projects used the `gtsummary` package. I love its style, but I could not use it with the terabytes of files that I work with now.

First, I created a base function to calculate weighted statistics across many variables. Like the [`auto_summary`](/projects/auto-summary/) package, I had to find ways to pull quick summaries of chosen variables. This time, I decided that it would be better to pull all the variables at once instead of through loops.

<figure>
  <img src="/assets/images/projects/project-name/figure-1.png" alt="Describe the figure">
  <figcaption>Caption for the figure.</figcaption>
</figure>

Second, I performed statistics on these variables, calculating weighted proportions, variances, and design effects.

Third, I created a way to apply profile confidence intervals to the weighted summary table.

Fourth, I created a way to apply the profile confidence intervals across all the variables in the weighted summary table at once.

Finally, I created a way to calculate p-values for both categorical and numeric variables. I selected second-degree Rao-Scott Chi-square with a Satterwaithe saddle for categorical variables and a weighted t-test for numeric variables.


## Results

What came out of it: findings, a tool, or something people can use.

<div class="image-row">
  <figure>
    <img src="/assets/images/projects/project-name/result-1.png" alt="Describe the image">
    <figcaption>First result</figcaption>
  </figure>
  <figure>
    <img src="/assets/images/projects/project-name/result-2.png" alt="Describe the image">
    <figcaption>Second result</figcaption>
  </figure>
</div>

## Reflection

What worked, what you would change, and what comes next.



## Overview & Context
This collection of R scripts forms the core of my day-to-day research work. Helper functions automate SQL pulls and reduce memory strain in shared environments.

Required building a hive-partitioned data lake mirror of the SAS7bdat structure that the rest of my lab used.

Flipped files to long and compressed into parquet using zstd compression.


## Problem & Research

Write about problem here, and any background research I had to do for this project.

Coming from epidemiological survey work, I loved the ease with which I could use packages like `gtsummary`. I built many custom wrappers for `gtsummary` functions to generate tables with unweighted frequencies and weighted proportions and confidence intervals.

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
