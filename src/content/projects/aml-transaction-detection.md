---
title: AML Transaction Detection
subtitle: Account-history features for imbalanced transaction classification
summary: >-
  Evaluated whether account-history features improve Random Forest detection of
  money laundering on IBM’s synthetic HI-Small transaction dataset.
role: Feature engineering and model evaluation
released: November 2026
team: []
categories:
  - src/content/data/categories/machine-learning-ai.yml
  - src/content/data/categories/other-engineering.yml
tags:
  - src/content/data/tags/python.yml
  - src/content/data/tags/random-forest.yml
  - src/content/data/tags/feature-engineering.yml
  - src/content/data/tags/imbalanced-classification.yml
order: 50
featured: false
published: true
cardImage:
  image: /uploads/projects/aml-alerts.svg
  alt: With 40 versus 60 features, detected laundering transactions rose from 372 to 783 and false alerts fell from 1,687 to 692.
  credit: IBM HI-Small test set · Random Forest with thresholds selected separately on validation data
cover:
  image: /uploads/projects/aml.webp
  alt: Illustration of transaction nodes linked across a network
  caption: Concept illustration of account-to-account transactions.
figures:
  - image: /uploads/projects/aml-test-metrics.png
    alt: >-
      Test precision 0.5308, recall 0.5016, and F1 score 0.5158 on the IBM
      HI-Small dataset.
    caption: >-
      Reported test metrics for the selected 60-feature threshold Random Forest.
      The decision threshold was selected on the validation set.
    credit: "Data: project repository, final model selection."
    source: https://github.com/youngjae0213/aml-transaction-feature-engineering#16-final-model-selection
gallery: []
videos: []
documents: []
github: https://github.com/youngjae0213/aml-transaction-feature-engineering
references: []
links: []
---
## Overview

This project evaluated whether account history improves detection of labeled money-laundering transactions in the synthetic IBM HI-Small dataset.

## My Contributions

I implemented time-aware account and account-pair features, used chronological data splits, and evaluated Random Forest classifiers under class imbalance. The analysis considered precision, recall, average precision, and alert volume.

## Evaluation

The repository documents the 60-feature runs and compares them with previously reported 40-feature results under a matched design. The notebook, exported tables, and graphs are available through the GitHub link.
