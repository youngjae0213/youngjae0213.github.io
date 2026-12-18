---
published: true
title: Robotic 3D Print Removal
subtitle: I built a MATLAB simulator to evaluate a robot arm that removes finished 3D prints.
summary: Developed a four-joint scraper-arm simulation and tested 252 designs across nine build-plate locations.
released: December 2026
role: MATLAB simulation, robot kinematics, and design evaluation
status: Simulation study
categories: [src/content/data/categories/robotics.yml, src/content/data/categories/mechatronics.yml]
tags: [src/content/data/tags/matlab.yml, src/content/data/tags/robot-kinematics.yml, src/content/data/tags/trajectory-planning.yml]
featured: false
order: 10
cover:
  image: /uploads/projects/robotic-print-removal.webp
  alt: A four-joint arm reaches across a 3D printer build plate toward a yellow printed part in the removal simulation.
  caption: In this 11-second simulation, the scraper slides under the yellow print and pushes it off the build plate.
demoVideo: /uploads/videos/robotic-print-removal.mp4
figures:
  - image: /uploads/projects/robotic-print-removal-coverage.svg
    alt: Three nine-point build-plate maps compare four passing positions at one-inch spacing, zero at five-inch spacing, and six at five-inch spacing with longer links.
    caption: Coverage across the same nine bed locations at −14.54° entry pitch. The CAD underlay orients the viewer, and the simulation determines each pass or fail.
    source: https://github.com/youngjae0213/robotic-print-removal/blob/f547ab319d88ec5e137f4d4ef6367bfde2a0a33a/results/design-sweep/figures/04_cad_grid_layout_comparison.svg
  - image: /uploads/projects/robotic-print-removal-tradeoffs.svg
    alt: Scatter plots compare total link length, singularity margin, and estimated contact torque for designs passing six of nine locations.
    caption: Configurations with the same coverage have different trade-offs in link length, estimated contact torque, and distance from singularity.
    source: https://github.com/youngjae0213/robotic-print-removal/blob/f547ab319d88ec5e137f4d4ef6367bfde2a0a33a/results/design-sweep/figures/03_length_torque_singularity_tradeoffs.svg
github: https://github.com/youngjae0213/robotic-print-removal
documents:
  - label: Team technical report · 3 pages
    file: /uploads/documents/robotic-print-removal-report-2026.pdf
videos:
  - label: Original simulation video on GitHub (MP4)
    url: https://github.com/youngjae0213/robotic-print-removal/blob/main/assets/Removal-demo.mp4
links:
  - label: Model, assumptions, and evaluation criteria
    url: https://github.com/youngjae0213/robotic-print-removal/blob/main/docs/methodology.md
  - label: Sweep results and failure breakdown
    url: https://github.com/youngjae0213/robotic-print-removal/blob/main/results/design-sweep/Design_Results.md
  - label: Reproduce the MATLAB study
    url: https://github.com/youngjae0213/robotic-print-removal/blob/main/docs/reproduce.md
---

## My Role

I built the MATLAB simulator, implemented the robot kinematics and motion checks, and ran the design sweeps. Other contributors created the SolidWorks assembly. I used its reference dimensions to model the arm, the build plate, and the scraper’s blade, holder, and shaft. The study asked how printer placement, tool angle, and link lengths affect where the arm can complete a removal cycle.

## Motion and Clearance

The robot has one base yaw joint and three pitch joints. I planned a timed path for the scraper tip to approach, touch down, slide under a printed part, lift, push the part past the outlet edge, and retract. I used analytical inverse kinematics to map each tip pose to joint angles. A location passed only when the complete path met the modeled joint range, speed, singularity, contact torque, tool clearance, and outlet checks.

The blade tip needs to touch the plate during insertion while the shaft clears it. In the 1 in baseline, no grid locations passed at a −14.00° entry pitch. Setting the pitch to −14.54° gave the shaft about **0.34 mm of modeled clearance** during insertion at the center and yielded **4 of 9** passing locations.

## What Changed the Coverage

Moving the printer from 1 to 5 in from the arm’s base housing shifted all nine test locations **101.6 mm** farther away. At the same −14.54° entry pitch, longer links recovered coverage in the farther layout.

| Robot-to-printer spacing | Upper arm / forearm | Passing locations |
| --- | --- | --- |
| 1 in | 200 / 200 mm | 4 of 9 |
| 5 in | 200 / 200 mm | 0 of 9 |
| 5 in | 250 / 250 mm | 6 of 9 |

At 5 in, I evaluated **252 pitch-and-link combinations across nine locations**, for **2,268 simulated cycles**. The best designs passed six locations. The other three fell outside the modeled straight push corridor. Both the 250/250 mm and 300/200 mm designs reached 6 of 9 at −14.54°. The highest estimated contact torque relative to its joint’s reference limit was **45.4%** for the asymmetric design and **55.1%** for the symmetric design.

## Numerical Checks and Model Scope

I checked forward and inverse kinematics and verified the Jacobian against finite differences. Rechecking 45 selected cases at a 10 ms time step yielded the same pass/fail classifications as the 40 ms sweep. The model assumes the part releases and follows the scraper. The results describe sampled kinematic feasibility under those assumptions. A physical trial would measure release forces and check full-assembly clearance and part collection.
