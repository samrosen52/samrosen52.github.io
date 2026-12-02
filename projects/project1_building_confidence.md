---
title: "Project 1: Building Confidence"
layout: project
permalink: /projects/building-confidence/
---

# Project 1: Building Confidence

This R package depends on duckdb and DBI to navigate variables within data lakes. It also helps create confidence intervals for different types of variables.

## Overview
This collection of R scripts forms the core of my day-to-day research work. Helper functions automate SQL pulls and reduce memory strain in shared environments.

Required building a hive-partitioned data lake mirror of the SAS7bdat structure that the rest of my lab used.

Flipped files to long and compressed into parquet using zstd compression.

## Features
- Data exploration arm grabs a number of rows to study outcome.
- Parameterized SQL queries pull, weight, and summarize important analysis variables.
- Creating confidence intervals for both numeric and categorical variables.

[Check it out]([https://github.com/samrosen52/building-confidence](https://github.com/samrosen52/building_confidence))
