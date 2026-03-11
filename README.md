# Talking Rabbitt – Conversational Data Analytics MVP

## Overview

Talking Rabbitt is a prototype that demonstrates a **conversational analytics layer for business data**. Instead of navigating complex dashboards, users can upload a dataset and ask questions in natural language to instantly receive insights and visualizations.

This MVP replicates the **"Magic Moment"** described in the product challenge:
Upload data → Ask a question → Get instant insight + visualization.

---

## Problem

Business leaders often rely on tools like PowerBI, Tableau, or Excel to analyze operational data. These tools require manual filtering, dashboard navigation, and technical knowledge.

Talking Rabbitt simplifies this process by enabling users to **interact with their data using simple natural language queries**.

---

## Solution

The MVP demonstrates how conversational analytics can replace manual analysis by allowing users to:

1. Upload a sales dataset in CSV format.
2. Ask business questions about the data.
3. Receive instant insights and automated visualizations.

---

## Features

* Upload CSV datasets
* Natural language business queries
* Automated data insights
* Revenue visualization using charts

Supported queries include:

* Which region has the highest revenue?
* Which region has the lowest revenue?
* What is the total revenue?
* What is the average revenue?

---

## Technology Stack

* HTML
* CSS
* JavaScript
* Chart.js (visualization)
* PapaParse (CSV parsing)

---

## How to Run the Project

1. Clone the repository
2. Open the project folder
3. Open `index.html` in a browser
4. Upload the provided `sample_sales.csv`
5. Ask questions about the dataset

---

## Example Workflow

1. Upload dataset
2. Ask: *"Which region has the highest revenue?"*
3. System analyzes the data
4. Insight and chart are generated instantly

---

## Future Improvements

* Integration with Large Language Models for advanced query understanding
* Support for multiple datasets
* Real-time business dashboards
* Enterprise data integrations

---

## Repository Structure

```
talking-rabbitt-mvp
│
├── index.html
├── script.js
├── style.css
├── sample_sales.csv
└── README.md
```

---

## Author

Developed as part of the **Talking Rabbitt AI Product Manager Challenge**.
