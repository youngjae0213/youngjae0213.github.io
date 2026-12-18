---
title: AML Transaction Detection
subtitle: Can account history help a random forest detect more money laundering with fewer false alerts?
summary: >-
  On IBM’s synthetic data, my model detected 411 more laundering transactions
  with 995 fewer false alerts than the reference model.
role: Feature engineering, random forest training, and threshold selection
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
cover:
  image: /uploads/projects/aml-random-forest.webp
  layout: centered
  alt: A payment card and banknotes beside three branching decision trees representing a Random Forest.
  caption: The random forest averages predictions from 50 decision trees to score each transaction.
figures:
  - image: /uploads/projects/aml-test-metrics.png
    alt: >-
      Test precision 0.5308, recall 0.5016, and F1 score 0.5158 on the IBM
      HI-Small dataset.
    caption: >-
      Of 1,475 alerts, 783 matched a laundering label (53.1% precision).
      Those alerts covered 50.2% of the 1,561 labeled transactions (recall).
    source: https://github.com/youngjae0213/aml-transaction-feature-engineering/blob/063d8f685254874074c5caa7f7e878f8692355ba/results/test_results_60.csv
github: https://github.com/youngjae0213/aml-transaction-feature-engineering
links:
  - label: Python notebook with feature calculations and data leakage tests
    url: https://github.com/youngjae0213/aml-transaction-feature-engineering/blob/063d8f685254874074c5caa7f7e878f8692355ba/notebooks/aml_feature_engineering.ipynb
  - label: Test results for all eight configurations (CSV)
    url: https://github.com/youngjae0213/aml-transaction-feature-engineering/blob/063d8f685254874074c5caa7f7e878f8692355ba/results/final_comparison.csv
  - label: Feature definitions and examples
    url: https://github.com/youngjae0213/aml-transaction-feature-engineering#7-feature-engineering
---

## Detections and Alerts

On IBM’s synthetic HI-Small test set, a classifier could reach **99.8% accuracy by flagging nothing**. For this anti-money laundering (AML) project, I tested whether adding account history to a random forest could improve detection while reducing the number of payments flagged for review.

My 60-feature random forest detected **783 of 1,561 laundering transactions** in a test set of 762,099 payments. Compared with the 40-feature reference, it more than doubled detections while generating **28.4% fewer alerts**.

| Test metric | 40 features | 60 features |
| --- | ---: | ---: |
| Detections | 372 | 783 |
| False alerts | 1,687 | 692 |
| Total alerts | 2,059 | 1,475 |
| F1 score | 0.206 | 0.516 |
| Average precision | 0.117 | 0.515 |

I trained the 60-feature models and used the 40-feature results reported by Bingzhang (Jerry) Li. Both columns show unweighted random forests with matching settings and chronological split rules. Each experiment chose its own alert threshold by maximizing F1 on validation data.

The model also ranked suspicious payments more effectively. Average precision rose from 0.117 to 0.515. This metric evaluates the ranking across thresholds, so changing the cutoff alone cannot explain the gain.

## Account History

A \$10,000 transfer might match one sender’s average payment and be 100 times another’s. I captured that difference by dividing each payment by the sender’s average **prior payment in the same currency**.

I built **20 additional features** across 5.08 million transactions. I measured the time since the sender’s last payment, counted distinct recipients over the previous 24 hours, and checked for earlier transfers from the same sender to the same recipient.

I used NumPy and Numba to update rolling counts in time order. I computed features for all payments at a given timestamp before adding any of them to account history. In one test, a sender paid \$100, then sent \$200 and \$300 at the same time. I verified that both later payments used \$100 as the historical average.

## Threshold Selection

I split the transactions chronologically into training, validation, and test periods, keeping payments with the same timestamp together. I trained two 50-tree random forests in scikit-learn, one with balanced class weights and one without.

I evaluated each forest at the default cutoff of 0.5 and at a cutoff chosen to balance precision and recall. The unweighted forest achieved the highest validation F1 score (0.515) at a threshold of **0.1927**. I kept that threshold fixed for testing.

## What the Model Missed

The selected model missed **778 of the 1,561 labeled laundering transactions**. The class-weighted forest at the default cutoff caught 1,340, but it also raised 10,072 false alerts. My next test would give each model the same daily review budget and compare how many laundering transactions it could find.

These results cover one test period in synthetic data. I would retrain both feature sets under identical conditions and repeat the comparison across time periods before drawing conclusions about performance in a bank.
