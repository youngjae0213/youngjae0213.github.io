---
published: true
title: WSe₂/MoS₂ Photodetector
shortTitle: 2D Heterostructure Photodetector
subtitle: Could we tune a light-sensitive junction with two independently biased gates?
summary: >-
  I fabricated WSe₂/MoS₂ devices and built LabVIEW tools to test them.
  Our second detector showed a 21 ms rise time under pulsed light.
institution: Kyungpook National University
duration: September 2024 – June 2025
role: Device fabrication, dual-gate design, and LabVIEW measurements
categories: [src/content/data/categories/semiconductor-devices.yml, src/content/data/categories/micro-nanoscale-engineering.yml, src/content/data/categories/optics-photonics.yml]
tags: [src/content/data/tags/two-dimensional-materials.yml, src/content/data/tags/device-fabrication.yml, src/content/data/tags/electrical-characterization.yml, src/content/data/tags/labview.yml]
featured: true
order: 30
cover:
  image: /uploads/projects/photodetector-stack.svg
  layout: centered
  alt: Violet and green beams point to the overlap of teal MoS₂ and purple WSe₂ between a graphene top gate and a gold bottom gate.
  caption: >-
    Dual-gate schematic. We illuminated the junction separately with violet (405 nm) and green (532 nm) light.
figures:
  - image: /uploads/projects/photodetector-pulse.svg
    layout: centered
    alt: The detector signal rises during a light pulse lasting about 0.2 seconds and returns to baseline when the pulse ends.
    caption: >-
      One pulse from our 1 Hz measurement. Shading marks the light pulse.
      The lower trace shows the recorded output voltage with its sign reversed for readability.
  - image: /uploads/projects/photodetector-gates.svg
    layout: centered
    alt: Six dark current curves nearly overlap. The largest difference between the highest and lowest currents is 15.9 pA at a drain bias of +2 V.
    caption: >-
      The six sweeps overlap closely on the left. Each bar on the right shows the highest
      minus the lowest drain current at the same drain bias across all six sweeps.
documents:
  - label: Dual-gate · 2025 poster
    file: /uploads/documents/knu-dual-gate-2025.pdf
  - label: First device · 2024 poster
    file: /uploads/documents/knu-photodetector-2024.pdf
---

## Two Generations of Photodetectors

Our first detector responded to light, but the signal was still rising when each pulse ended. A semester later, our team measured a **21 ms rise time and a 21.2 ms fall time** on the second device. It tracked the light pulses reliably, yet changing the voltage on either gate had little effect on the current.

## Building the Junction

I mechanically exfoliated WSe₂ and MoS₂ and used a PDMS stamp to align and transfer the flakes. Where the two semiconductors overlap, they form the light-sensitive junction.

We initially wanted to amplify the photocurrent through avalanche multiplication. In our first device, the reverse current rose sharply near **−65 V**. Tunneling could also explain that increase, so the measurement alone could not establish avalanche gain.

For the second device, I proposed using two gates to adjust the carrier density in the layers independently. I helped assemble a transparent graphene top gate and a gold bottom gate, with hexagonal boron nitride (h-BN) insulating each gate from the semiconductors.

## Measuring the Optical Response

I wrote LabVIEW routines to step the voltage on a Keithley source meter, record current, and plot current–voltage (I–V) curves. I also analyzed low-frequency current noise using a fast Fourier transform.

With both gates electrically disconnected, we compared dark and illuminated I–V curves at **405 nm and 532 nm**. I evaluated responsivity and detectivity as we varied the optical power. For the timing measurement, we held the drain bias at −0.5 V and pulsed the light at 1 Hz.

We also introduced nitrogen annealing and vacuum storage in the second semester. Several fabrication conditions changed together, so we could not isolate what improved the response.

## Testing the Gates

In the dark, we set one gate to −1, 0, or +1 V and left the other floating, then switched gates. Across 21 drain bias points, the largest spread among the six I–V curves was **15.9 pA at +2 V**. We saw no clear gate control of the current.

Part of the junction extended beyond the gate electrodes. In the next design, I would place the entire WSe₂/MoS₂ overlap inside both gate footprints and repeat the dark sweeps before testing with light.

We presented both devices at the [KNU Research Congress](/publications/) in December 2024 and June 2025.
