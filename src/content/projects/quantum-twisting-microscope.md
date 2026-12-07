---
published: true
title: Quantum Twisting Microscope
shortTitle: Quantum Twisting Microscope
subtitle: I built the LabVIEW workflow for angle-resolved tunneling measurements.
summary: Developed LabVIEW automation for angle-resolved tunneling, XY mapping, and noise diagnostics on a home-built microscope at POSTECH.
institution: POSTECH
duration: February 2026 – July 2026
role: Graduate student researcher · instrument automation and electrical characterization
status: Instrument commissioning and preliminary measurements
categories: [src/content/data/categories/micro-nanoscale-engineering.yml, src/content/data/categories/control-systems.yml, src/content/data/categories/semiconductor-devices.yml]
tags: [src/content/data/tags/labview.yml, src/content/data/tags/feedback-control.yml, src/content/data/tags/two-dimensional-materials.yml, src/content/data/tags/electrical-characterization.yml]
featured: true
order: 10
cover:
  image: /uploads/projects/qtm-measurement-workflow.webp
  alt: Two parallel layers rotate relative to one another in the plane. At each angle, the controller lets the rotation stage settle, sweeps the bias, and records current and differential conductance.
  caption: At each twist angle, LabVIEW lets the stage settle, sweeps the bias, and records the electrical response.
references:
  - label: QTM operating principle · Inbar et al., Nature (2023)
    url: https://doi.org/10.1038/s41586-022-05685-y
---

## My Role

I developed and tested LabVIEW control and data acquisition for our lab’s home-built quantum twisting microscope at POSTECH. My work covered rotation and bias sequencing, XY scanning, and upgrades to the feedback and signal acquisition. I also assembled layered test junctions, took electrical measurements, and wrote a handoff manual for the LabVIEW modules.

## Why Twist Angle Matters

Rotating one two-dimensional layer relative to another changes how their electronic states align in momentum space. A quantum twisting microscope probes this alignment through tunneling as the twist angle and bias vary. The engineering challenge was to coordinate motion, contact, and readout so each measurement was tied to a programmed position, angle, and bias.

## How I Built the Measurement Workflow

**Rotation and bias sweeps.** I programmed the stage to move to a requested angle and settle before starting a bias sweep. The software recorded current (*I*) and differential conductance (*dI/dV*), displayed the curves and angle–bias maps during acquisition, and saved each run with a distinct filename. I added pause and resume controls and programmed interrupted repeat sweeps to return from the last angle reached.

**XY scanning and contact feedback.** I built a bidirectional raster scan that records forward and reverse maps, so I could check whether a feature depended on scan direction. For tip contact, I implemented proportional–integral (PI) feedback from the cantilever readout to the Z piezo. I reset the accumulated integral when the operator changed the setpoint or gains, so the old error would not carry into the new setting.

**Signal acquisition and noise diagnostics.** I added FPGA-based window averaging for current, differential conductance, and cantilever readout. I implemented numerical *dI/dV* from the current sweep to compare with the lock-in readout. A separate FFT module analyzed unaveraged signals so I could inspect frequency components during noise troubleshooting.

## Commissioning and Testing

I tested the workflow on layered junctions containing materials such as WSe₂ and graphene. One commissioning run was configured for **211 angular positions with 201 bias points per position**. The experiments produced preliminary angle–bias maps of current and differential conductance, along with forward and reverse XY scans. When a junction gave an ambiguous signal, I checked contact on a metal pad and used the electrical readout and noise spectra to troubleshoot the setup before interpreting the device response.
