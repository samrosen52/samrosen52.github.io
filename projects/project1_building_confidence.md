---
title: "Project 1: Building Confidence"
layout: project
permalink: /projects/building-confidence/
---

# Project 1: Building Confidence

This R package depends on duckdb and DBI to navigate variables within data lakes. It also helps create confidence intervals for different types of variables.

## Features
- Data exploration arm grabs a number of rows to study outcome.
- Parameterized SQL queries pull, weight, and summarize important analysis variables.
- Creating confidence intervals for both numeric and categorical variables.


## Overview & Context
This collection of R scripts forms the core of my day-to-day research work. Helper functions automate SQL pulls and reduce memory strain in shared environments.

Required building a hive-partitioned data lake mirror of the SAS7bdat structure that the rest of my lab used.

Flipped files to long and compressed into parquet using zstd compression.


## Problem & Research



## Approach & Process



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
