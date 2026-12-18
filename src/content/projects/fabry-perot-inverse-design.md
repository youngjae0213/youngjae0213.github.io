---
published: true
title: Inverse Design of Nanoporous Color Filters
shortTitle: Inverse Design of Fabry–Pérot Cavities
subtitle: I built MIDAS, a framework that proposes and screens Fabry–Pérot cavity designs for a target optical spectrum.
summary: Built the MIDAS inverse-design framework and its neural networks, and generated 22,491 simulated spectra for training and evaluation.
institution: Kyungpook National University
duration: March 2025 – February 2026
role: Undergraduate researcher · framework, simulation and neural network development
categories: [src/content/data/categories/optics-photonics.yml, src/content/data/categories/machine-learning-ai.yml, src/content/data/categories/micro-nanoscale-engineering.yml]
tags: [src/content/data/tags/fdtd.yml, src/content/data/tags/python.yml, src/content/data/tags/inverse-design.yml, src/content/data/tags/structural-color.yml]
featured: true
order: 20
cover:
  image: /uploads/projects/aao-structure.png
  alt: A nanoporous alumina cavity between two silver films on a glass substrate.
  caption: Two silver films enclose a nanoporous alumina cavity on glass.
  credit: H. J. Cho, Y. Lee et al., ACS Applied Optical Materials (2026), Fig. 1a
  source: https://doi.org/10.1021/acsaom.6c00260
  layout: diagram
figures:
  - image: /uploads/projects/aao-color-filter-inverse-design.webp
    alt: Two filter cross-sections with different pore sizes and cavity thicknesses lead to two nearly overlapping illustrative transmittance spectra.
    caption: Different nanoporous cavities can transmit similar spectra. The two curves and cross-sections are schematic.
references:
  - label: Journal article and Supporting Information · ACS Applied Optical Materials
    url: https://doi.org/10.1021/acsaom.6c00260
documents:
  - label: KMiD 2026 slides
    file: /uploads/documents/kmid-color-filter-2026.pdf
  - label: KNU-EE 2025 poster
    file: /uploads/documents/knu-eerc-color-filter-2025.pdf
links:
  - label: Forward spectrum prediction · GitHub
    url: https://github.com/youngjae0213/AAO-Color-Filter-Forward-Neural-Network
  - label: Probabilistic inverse design and synthetic demo · GitHub
    url: https://github.com/youngjae0213/AAO-Color-Filter-Inverse-Neural-Network
---

## My contributions

- **Designed and implemented the MIDAS framework.** I connected the inverse model, forward surrogate and color-difference calculation so a target spectrum could be used to generate and screen candidate filter geometries.
- **Generated 22,491 transmittance spectra** using finite-difference time-domain (FDTD) simulations in Ansys Lumerical. I varied pore radius, pore spacing and cavity thickness, with the silver layers held fixed. Each simulation supplied a transmittance curve from 400 to 700 nm.
- **Developed the neural networks in PyTorch.** I built the forward neural network (FNN) for predicting spectra, the deterministic inverse neural network (INN) for predicting one geometry, and the mixture density network (MDN) for generating multiple geometries for a target spectrum.

I presented this work at the Korea Meeting on Information Display (KMiD) in January 2026. Hyo Jong Cho and I contributed equally to the journal article in *ACS Applied Optical Materials*.

## Why the design has multiple answers

The filter uses a nanoporous anodic aluminum oxide cavity between two silver layers. Changing the pore size and spacing changes how light travels through the cavity, and changing the cavity thickness can compensate for those effects. Two different geometries can therefore transmit very similar spectra. A model trained to predict one geometry can average across possible designs and return a structure whose spectrum misses the target.

## How candidate filters were evaluated

The MDN started with a target spectrum and proposed candidate geometries. The FNN screened candidates quickly by predicting their spectra from their geometry. Target and predicted spectra were converted to CIE Lab to compare perceived color using **ΔE<sub>2000</sub>**. FDTD re-simulations checked the optical response of the proposed structures.

## Published validation

The article’s Supporting Information reports that **71.8% of 3,374 independent test targets** met the color-match criterion of ΔE<sub>2000</sub> ≤ 2 when the proposed structures were evaluated with FDTD. The median ΔE<sub>2000</sub> was **0.88**. These are the study’s simulation results for the sampled geometry range. [Supporting Information, Table S2](https://doi.org/10.1021/acsaom.6c00260)
