---
published: true
title: Germanium TFET
subtitle: How far could I pull the gate back from the drain without losing on-current?
summary: >-
  In TCAD, a dual-material gate and 10 nm underlap cut ambipolar
  current by about 2,800× at −0.5 V gate bias.
institution: Kyungpook National University
duration: September 2024 – December 2024
role: Sentaurus TCAD modeling, gate design, and transfer curve analysis
categories: [src/content/data/categories/semiconductor-devices.yml, src/content/data/categories/micro-nanoscale-engineering.yml]
tags: [src/content/data/tags/sentaurus-tcad.yml, src/content/data/tags/device-modeling.yml]
order: 40
cover:
  image: /uploads/projects/tfet-underlap.svg
  layout: centered
  alt: A germanium source and channel meet a polysilicon drain. The gate ends 10 nm before the drain junction.
  caption: >-
    The metal gate covers a doped polysilicon insert (teal) and ends 10 nm short of the drain.
figures:
  - image: /uploads/projects/tfet-transfer.svg
    layout: centered
    alt: >-
      Three simulated transfer curves overlap at positive gate bias and diverge at negative bias.
      The final design carries less current near −0.5 V and more at −2 V than the metal gate.
    caption: >-
      The three devices share a Ge source, Ge channel, and polysilicon drain.
      The teal curve combines the dual-material gate with a 10 nm underlap.
      The shaded region appears in detail below.
  - image: /uploads/projects/tfet-detail.svg
    layout: centered
    alt: >-
      At −0.50 V the interpolated drain currents per micrometer are 23.7 pA for the metal gate,
      48.2 fA for the dual-material gate, and 8.41 fA with the underlap added.
    caption: >-
      Circles mark the original Sentaurus samples. Diamonds mark estimates at −0.50 V
      obtained by interpolating the logarithm of current between adjacent samples.
documents:
  - label: Korean report with English summary
    file: /uploads/documents/ge-tfet-report-2024.pdf
---

## Two Tunneling Paths

In a tunnel field-effect transistor (TFET), electrons tunnel from the source into the channel when the device turns on. A negative gate voltage can open a second tunneling path at the drain. This unwanted current is called **ambipolar current**.

My teammate and I wanted to suppress tunneling at the drain while preserving it at the source. I used Synopsys Sentaurus TCAD to compare energy bands, band-to-band tunneling rates, and drain current as I varied the gate voltage.

## Choosing the Gate Geometry

We chose germanium for the source and channel to keep the on-current high. Replacing the germanium drain with polysilicon narrowed the energy window for tunneling at the drain. I used this structure with a single metal gate as the baseline.

I then varied the length and doping of a polysilicon segment on the drain side of the gate. Extending it across 37.5 or 50 nm of the 50 nm channel shifted the threshold voltage by about −0.1 V. We chose **25 nm** and a donor concentration of **10²⁰ cm⁻³** before testing the underlap.

I moved the gate edge away from the drain in 2.5 nm steps. At **10 nm**, the largest distance we tested, the band diagram showed a wider tunneling barrier near the drain.

## Comparing the Simulations

I compared all three designs at a drain bias of 0.1 V. Sentaurus sampled each curve at different gate voltages, so I interpolated on a logarithmic current scale to compare them at −0.50 V. The table shows drain current for a device **1 µm wide** at two gate voltages.

| Gate design | −0.50 V | +2 V |
| --- | ---: | ---: |
| Metal | 23.7 pA | 19.0 µA |
| Dual-material | 48.2 fA | 19.3 µA |
| Dual-material with underlap | 8.41 fA | 19.2 µA |

The dual-material gate accounted for most of the reduction. Adding the underlap cut the remaining current by another factor of **5.7**. The final design reached an **on/off ratio of 4.08 × 10⁹**, using the current at +2 V and the minimum current in the sweep.

The benefit depended on gate bias. At −0.50 V the final design carried about **1/2,800** of the baseline current. At −2 V it carried more. Subthreshold swing also increased from 29.4 to 34.4 mV/decade, so the device needed a larger voltage change for each tenfold change in current.
