---
published: true
title: MEMS Air Velocity Sensor
subtitle: Which improves airspeed sensitivity more, a longer heater or a thinner membrane?
summary: In my COMSOL model of a hot-film sensor, a longer platinum heater increased sensitivity by 24% at the same power.
released: December 2026
institution: Columbia University
role: COMSOL modeling and thermal analysis
status: Simulation study
categories: [src/content/data/categories/mems.yml, src/content/data/categories/micro-nanoscale-engineering.yml]
tags: [src/content/data/tags/comsol-multiphysics.yml, src/content/data/tags/finite-element-analysis.yml, src/content/data/tags/device-modeling.yml]
featured: false
order: 5
cover:
  image: /uploads/projects/mems-hot-film.svg
  layout: centered
  alt: A serpentine platinum heater on a square membrane suspended by four narrow bridges over an etched silicon cavity.
  caption: Sensor schematic. The platinum trace serves as both a heater and a thermometer.
figures:
  - image: /uploads/projects/mems-temperature.svg
    layout: centered
    alt: COMSOL temperature maps at 0.5 and 5 m/s show cooling across the membrane and along its four supports.
    caption: With the 9.33 mm heater on a 200 nm membrane, increasing airspeed from 0.5 to 5 m/s lowered the simulated mean platinum temperature from 495 to 362 K. Both maps use the same temperature scale.
documents:
  - label: Team technical report · 5 pages
    file: /uploads/documents/mems-air-velocity-sensor-2026.pdf
---

Our hot-film sensor uses a heated platinum strip to sense airspeed. As air flows faster, it cools the metal and lowers its electrical resistance. We wanted a larger resistance change per unit of airspeed without increasing the 18.3 mW power budget.

## My COMSOL model

I modeled heat transfer in a 650 × 650 µm silicon nitride membrane suspended over a silicon cavity. Heat leaves through the four supports and by convection into the air. I used a speed-dependent convection coefficient to represent airflow and converted the average platinum temperature into resistance.

I compared three heater lengths on a 500 nm membrane at ten airspeeds from 0.5 to 5 m/s. I then kept the longest heater and swept nine membrane thicknesses from 200 to 1,000 nm. Across 30 cases shared by two thickness sweeps, the mean platinum temperatures agreed within 0.005 K.

## Choosing the heater and membrane

**A longer heater gave the largest sensitivity gain.** Extending the trace from 8.18 to 9.33 mm increased average sensitivity by 24% across the tested speed range. The longer trace had a higher initial resistance and cooled by 129 K across the sweep, compared with 118 K for the original length.

**A thinner membrane responded faster.** Reducing the thickness from 500 to 200 nm improved sensitivity by 3.5% and raised the peak temperature by 6 K at 0.5 m/s. The estimated thermal time constant fell from 9.9 to 5.8 ms. I estimated these times from heat capacity and steady-state temperatures.

Our team recommended the **9.33 mm heater on a 500 nm membrane**. It retained most of the sensitivity of the thinnest design while keeping a thicker support structure and a lower peak temperature. The model predicts an average sensitivity of **7.30 Ω/(m/s)** for this design. A prototype would be needed to verify the calibration and response time.
