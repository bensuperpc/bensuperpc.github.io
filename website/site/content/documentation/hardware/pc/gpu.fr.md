+++
title = "Les pilotes GPU Mesa"
description = "Liste des architectures GPU et leurs pilotes Mesa"
date = 2025-03-21T00:00:00Z
draft = false

[taxonomies]
tags = ["Features","GPU","Mesa","Drivers","AMD","Intel","Nvidia"]
categories = ["Hardware","Software"]
[extra]
keywords = "Mesa, GPU, Drivers, AMD, Intel, Nvidia"
toc = true
series = "Features"
+++


## Introduction

Vous trouverez ci-dessous une liste des architectures GPU et de leurs pilotes Mesa et support API correspondants.

## AMD Graphics

| **Release** | **GFX Core** | **Architecture**  | **GPU Models/Series**                                                          | **OpenGL** | **OpenCL** | **Vulkan** |
| ----------- | ------------ | ----------------- | ------------------------------------------------------------------------------ | ---------- | ---------- | ---------- |
| 2000-2002   | GFX1         | -                 | Radeon 7xxx                                                                    | 1.3        | N/A        | N/A        |
| 2002-2004   | GFX1         | -                 | Radeon 8xxx, Radeon 9000, Radeon 9200, Radeon 9250                             | 1.4        | N/A        | N/A        |
| 2002-2005   | GFX2         | -                 | Radeon 9500, Radeon 9600, Radeon 9700, Radeon 9800, Radeon X300-X600           | 2.1        | N/A        | N/A        |
| 2004-2005   | GFX2         | -                 | Radeon X700, Radeon X800, Radeon X850, Radeon Xpress 200-1250                  | 2.1        | N/A        | N/A        |
| 2005-2006   | GFX2         | -                 | Radeon X1300, Radeon X1600, Radeon X1800, Radeon X1900, Radeon X1950           | 2.1        | N/A        | N/A        |
| 2007-2008   | GFX3         | TeraScale 1       | Radeon HD 2xxx, Radeon HD 3xxx                                                 | 3.3        | N/A        | N/A        |
| 2008-2009   | GFX3         | TeraScale 1       | Radeon HD 4xxx                                                                 | 3.3        | 1.1        | N/A        |
| 2009-2011   | GFX4         | TeraScale 2       | Radeon HD 5xxx, Radeon HD 6xxx/73xx-76xx, Radeon HD 8450-8490                  | 4.x        | 1.2        | N/A        |
| 2010-2012   | GFX5         | TeraScale 3       | Radeon HD 69xx, Trinity/Richland APUs                                          | 4.x        | 1.2        | N/A        |
| 2012-2013   | GFX6         | GCN 1.0           | Radeon HD 7xxx-8xxx, Radeon R7 240/250, Radeon R9 280                          | 4.x        | 2.1        | 1.3        |
| 2013-2014   | GFX7         | GCN 2.0           | Radeon R7 260, Radeon R9 290/290X, Radeon R9 295X2, Radeon R9 390, Kaveri APUs | 4.6        | 2.1        | 1.3        |
| 2014-2016   | GFX8         | GCN 3.0           | Radeon R9 285, Radeon R9 380, Radeon R9 Fury series, Stoney Ridge APUs         | 4.6        | 2.1        | 1.4        |
| 2016-2017   | GFX8         | GCN 4.0           | Radeon RX 4xx/5xx                                                              | 4.6        | 2.1        | 1.4        |
| 2017-2019   | GFX9         | GCN 5.0           | Radeon RX Vega 56/64, Radeon VII, Raven Ridge/Renoir APUs                      | 4.6        | 2.1        | 1.4        |
| 2019-2020   | GFX10        | RDNA 1.0          | Radeon RX 5xxx (Navi 10, Navi 12, Navi 14)                                     | 4.6        | 2.1        | 1.4        |
| 2020-2022   | GFX10.3      | RDNA 2.0          | Radeon RX 6xxx (Navi 21, Navi 22, Navi 23, Navi 24), Van Gogh, Raphael APUs    | 4.6        | 2.1        | 1.4        |
| 2022-2024   | GFX11        | RDNA 3.0          | Radeon RX 7xxx (Navi 31, Navi 32, Navi 33), Phoenix APUs (780M, 760M)          | 4.6        | 2.1        | 1.4        |
| 2024        | GFX11.5      | RDNA 3.5          | Radeon 880M/890M (Strix Point APUs)                                            | 4.6        | 2.1        | 1.4        |
| 2025        | GFX12        | RDNA 4.0          | Radeon RX 9xxx                                                                 | 4.6        | 2.1        | 1.4        |

### Mesa drivers

| **Nom du driver**                                     | **Type** | **Version** | **GFX Core** |
| ----------------------------------------------------- | -------- | ----------- | ------------ |
| r200 [mesa-amber](https://docs.mesa3d.org/amber.html) | OpenGL   | 1.5         | GFX1         |
| r300                                                  | OpenGL   | 2.1         | GFX2         |
| r600                                                  | OpenGL   | 3.3-4.6¹    | GFX3-GFX5    |
| radeonsi                                              | OpenGL   | 4.6         | GFX6-GFX12   |
| radv                                                  | Vulkan   | 1.4         | GFX6-GFX12   |

**¹**: Peut varier en fonction du matériel.

## Intel Graphics

| **Release** | **GFX Core** | **Architecture**      | **GPU Models/Series**                             | **OpenGL** | **OpenCL** | **Vulkan**  |
| ----------- | ------------ | --------------------- | ------------------------------------------------- | ---------- | ---------- | ----------- |
| 1998-2000   | Gen1         | 3D Accelerator        | i740, i752, i754, 82810, 82815                    | 1.1        | N/A        | N/A         |
| 2001-2003   | Gen2         | Extreme Graphics 1/2  | 82845G, 82852GM, 82855GM, 82865G                  | 1.3        | N/A        | N/A         |
| 2004-2007   | Gen3         | GMA 900/950/3100      | 82915G, 82945G, G31, G33, Q33, Q35                | 2.1        | N/A        | N/A         |
| 2006-2007   | Gen4         | GMA 3000/X3000/X3500  | G965, Q965, GM965 (X3100), G35                    | 2.1        | N/A        | N/A         |
| 2007-2009   | Gen4.5       | GMA X4500             | G41, G43, G45, Q43, Q45, B43                      | 2.1        | N/A        | N/A         |
| 2010        | Gen5         | Ironlake              | HD Graphics (Arrandale, Clarkdale)                | 2.1        | N/A        | N/A         |
| 2011        | Gen6         | Sandy Bridge          | HD Graphics 2000/3000                             | 3.3        | 1.1        | N/A         |
| 2012        | Gen7         | Ivy Bridge            | HD Graphics 2500/4000                             | 4.2        | 1.2        | Partial 1.2 |
| 2013        | Gen7.5       | Haswell               | HD Graphics 4200/4400/4600/5000/5100/5200         | 4.6        | 1.2        | Partial 1.2 |
| 2014-2015   | Gen8         | Broadwell             | HD Graphics 5300/5500/6000, Iris 6100             | 4.6        | 2.0        | 1.3         |
| 2015-2017   | Gen9         | Skylake               | HD Graphics 5xx, Iris 5xx                         | 4.6        | 2.1        | 1.4         |
| 2017-2019   | Gen9.5       | Kaby Lake/Coffee Lake | UHD Graphics 6xx, Iris Plus 6xx                   | 4.6        | 2.1        | 1.4         |
| 2019-2020   | Gen11        | Ice Lake              | Iris Plus Graphics (G4, G7)                       | 4.6        | 2.1        | 1.4         |
| 2020-2021   | Gen12        | Xe-LP                 | UHD Graphics 7x0 Iris Xe, DG1                     | 4.6        | 2.1        | 1.4         |
| 2022        | Gen12.5      | Xe-HPG/Xe-HPC         | Arc Alchemist (A7xx A3x0)                         | 4.6        | 3.0        | 1.4         |
| 2024-2025   | Gen20        | Xe2-HPG/Xe2-LPG       | Battlemage (B5x0)                                 | 4.6        | 3.0        | 1.4         |
| 2026        | Gen30        | Xe3-LPG               | Arc B390 (Panther Lake iGPU)                      | 4.6        | 3.0        | 1.4         |

### Mesa drivers

| **Nom du driver**                                            | **Type** | **Version** | **GFX Core** |
| ------------------------------------------------------------ | -------- | ----------- | ------------ |
| i915 classic ([mesa-amber](https://docs.mesa3d.org/amber.html)) | OpenGL   | 1.3         | Gen2         |
| i915                                                         | OpenGL   | 2.1         | Gen3         |
| crocus                                                       | OpenGL   | 4.6¹        | Gen4-Gen7.5  |
| iris                                                         | OpenGL   | 4.6         | Gen8-Gen30   |
| hasvk                                                        | Vulkan   | 1.2-1.3¹    | Gen7-Gen8    |
| anv                                                          | Vulkan   | 1.4         | Gen9-Gen30   |

**¹**: Peut varier en fonction du matériel.

## Nvidia Graphics

| **Release** | **GFX Core** | **Architecture**  | **GPU Models/Series**                         | **OpenGL** | **OpenCL** | **Vulkan** |
| ----------- | ------------ | ----------------- | --------------------------------------------- | ---------- | ---------- | ---------- |
| 1995        | NV1          | ?                 | NV1 (Diamond Edge 3D)                         | 1.1        | N/A        | N/A        |
| Cancelled   | NV2          | ?                 | Cancelled                                     | N/A        | N/A        | N/A        |
| 1997        | NV3          | ?                 | NV3, RIVA 128, RIVA 128ZX                     | 1.1        | N/A        | N/A        |
| 1998-1999   | NV4          | ?                 | RIVA TNT, TNT2, TNT2 Ultra, Vanta, M64        | 1.2        | N/A        | N/A        |
| 1999-2000   | NV10         | Celsius¹          | GeForce 256, GeForce 2, Quadro                | 1.3        | N/A        | N/A        |
| 2001-2002   | NV20         | Kelvin¹           | GeForce 3, GeForce 4 Ti                       | 1.4        | N/A        | N/A        |
| 2003-2004   | NV30         | Rankine¹          | GeForce FX 5xx Series                         | 2.1        | N/A        | N/A        |
| 2004-2006   | NV40         | Curie¹            | GeForce 6000/7000, Quadro FX                  | 2.1        | N/A        | N/A        |
| 2006-2008   | G80          | Tesla (1st Gen)   | GeForce 8000, 9000, 100, GTS 250              | 3.3        | 1.1        | N/A        |
| 2008-2009   | GT200        | Tesla (2nd Gen)   | GeForce GTX 260, 280, 295                     | 3.3        | 1.1        | N/A        |
| 2010-2011   | GF100        | Fermi             | GeForce GT/GTX 4xx/5xx, Quadro 4000/5000/6000 | 4.x        | 1.1        | N/A        |
| 2012-2013   | GK100        | Kepler            | GeForce GT/GTX 6xx/7xx, Quadro K-series       | 4.x        | 1.1        | 1.x ?      |
| 2014        | GM100        | Maxwell (1st Gen) | GeForce GTX 750/750 Ti, 8xx                   | 4.x        | 1.2        | 1.x ?      |
| 2014-2015   | GM200        | Maxwell (2nd Gen) | GeForce GT/GTX 9xx, Quadro M-series           | 4.6        | 1.2        | 1.x ?      |
| 2016-2017   | GP100        | Pascal            | GeForce GTX 10xx, Titan Xp, Quadro P-series   | 4.6        | 2.0        | 1.3 ?      |
| 2017-2018   | GV100        | Volta             | Titan V, Quadro GV100                         | 4.6        | 1.2        | 1.3 ?      |
| 2018-2019   | TU100        | Turing            | GeForce GTX 16xx, RTX 2xxx, Quadro RTX                  | 4.6        | 2.0        | 1.4        |
| 2020-2021   | GA100        | Ampere            | GeForce RTX 3xxx, Quadro RTX A-series         | 4.6        | 3.0        | 1.4        |
| 2022-2023   | AD100        | Ada Lovelace      | GeForce RTX 4xxx                              | 4.6        | 3.0        | 1.4        |
| 2025        | GB100        | Blackwell         | GeForce RTX 5xxx                              | 4.6        | 3.0        | 1.4        |

¹: Les noms de code étaient d'abord utilisés par le driver kernel Nouveau.

### Mesa drivers

| **Nom du driver** | **Type** | **Version** | **GFX Core** |
| ----------------- | -------- | ----------- | ------------ |
| nv50              | OpenGL   | 3.3         | G80-GT200    |
| nvc0              | OpenGL   | 4.5         | GF100-?      |
| nvk               | Vulkan   | 1.4¹        | GK100-GB100  |

**¹**: Peut varier en fonction du matériel.

## Broadcom VideoCore

Il est principalement utilisé dans les Raspberry Pi.

| **Release** | **GFX Core**  | **Architecture** | **SOC Models/Series** | **OpenGL** | **OpenCL** | **Vulkan** |
| ----------- | ------------- | ---------------- | --------------------- | ---------- | ---------- | ---------- |
| 2012-2016   | VideoCore IV  | -                | BCM2835-BCM2837       | 2.x        | N/A        | N/A        |
| 2019        | VideoCore VI  | -                | BCM2711B0             | 3.1        | N/A        | 1.3        |
| 2023        | VideoCore VII | -                | BCM2712               | 3.1        | N/A        | 1.3        |

### Mesa drivers


| **Nom du driver** | **Type** | **Version** | **GFX Core**     |
| --------------- | -------- | ----------- | ---------------- |
| vc4             | OpenGL   | 2.1         | VideoCore IV     |
| v3d             | OpenGL   | 3.1         | VideoCore VI-VII |
| v3dv            | Vulkan   | 1.3         | VideoCore VI-VII |

## Source

- [RadeonFeature](https://www.x.org/wiki/RadeonFeature/)
- [IntelGraphics](https://en.wikipedia.org/wiki/Intel_Graphics_Technology)
- [NvidiaGraphics](https://en.wikipedia.org/wiki/List_of_Nvidia_graphics_processing_units)
- [AMDGraphics](https://en.wikipedia.org/wiki/List_of_AMD_graphics_processing_units)
- [Mesa Matrix](https://mesamatrix.net/)
- [Vulkan Hardware Database](https://vulkan.gpuinfo.org/)
- [Crocus](https://airlied.blogspot.com/2021/04/crocus-gallium-for-gen4-7-generation.html)
- [OpenGL Archlinux](https://wiki.archlinux.org/title/OpenGL)
- [Nvk Vulkan Driver](https://www.collabora.com/news-and-blog/news-and-events/mesa-25.2-brings-new-hardware-support-for-nouveau-users.html)
- [Vulkan conformance](https://www.khronos.org/conformance/adopters/conformant-products/vulkan)
