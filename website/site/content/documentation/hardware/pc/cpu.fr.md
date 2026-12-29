+++
title = "L'évolution des CPUs"
description = "L'évolution des processeurs Intel, AMD et ARM depuis 1979"
date = 2025-02-24T00:00:00Z
draft = false

[taxonomies]
tags = ["Features","x86","CPU","Processor"]
categories = ["Hardware"]
[extra]
keywords = "Processor, x86, CPU, Intel, AMD"
toc = true
series = "Features"
+++

## Introduction

Un aperçu des principales architectures de processeurs Intel, AMD et ARM, avec leurs principales fonctionnalités (instructions SIMD, AES-NI, exécution dans le désordre).

## CPU Intel

| **Sortie** | **Nom de code** | **Microarch**            | **Modèles/séries**                     | **Instructions SIMD**                       | **AES-NI**                              |
| ----------- | ------------ | ------------------------ | ----------------------------------------- | ------------------------------------------- | --------------------------------------- |
| 1979        | 8088/8086    | 8086                     | Intel 8088/8086                           | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1982        | 80286        | 80286                    | Intel 80286                               | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1985        | 80386        | 80386                    | Intel 80386                               | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1989        | 80486        | 80486                    | Intel 80486                               | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1993        | P5           | P5                       | Pentium                                   | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1995        | P6           | P6                       | Pentium Pro                               | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1997        | Klamath      | P6                       | Pentium II                                | <span style="color: #FF5645">MMX</span>     | <span style="color: #FF4136">Non</span>  |
| 1998        | Deschutes    | P6                       | Pentium II                                | <span style="color: #FF5645">MMX</span>     | <span style="color: #FF4136">Non</span>  |
| 1999        | Katmai       | P6                       | Pentium III                               | <span style="color: #FF6F61">SSE</span>     | <span style="color: #FF4136">Non</span>  |
| 1999        | Coppermine   | P6                       | Pentium III                               | <span style="color: #FF6F61">SSE</span>     | <span style="color: #FF4136">Non</span>  |
| 2000        | Willamette   | NetBurst                 | Pentium 4                                 | <span style="color: #FFB347">SSE2</span>    | <span style="color: #FF4136">Non</span>  |
| 2001        | Tualatin     | P6                       | Pentium III                               | <span style="color: #FF6F61">SSE</span>     | <span style="color: #FF4136">Non</span>  |
| 2002        | Northwood    | NetBurst                 | Pentium 4                                 | <span style="color: #FFB347">SSE2</span>    | <span style="color: #FF4136">Non</span>  |
| 2004        | Prescott     | NetBurst                 | Pentium 4/D                               | <span style="color: #FFD700">SSE3</span>    | <span style="color: #FF4136">Non</span>  |
| 2006        | Cedar Mill   | NetBurst                 | Pentium 4/D                               | <span style="color: #FFD700">SSE3</span>    | <span style="color: #FF4136">Non</span>  |
| 2006        | Conroe       | Core                     | Core 2 E6xxx, E1/E2xxx                    | <span style="color: #ADFF2F">SSSE3</span>   | <span style="color: #FF4136">Non</span>  |
| 2006        | Kentsfield   | Core                     | Core 2 Q6xxx                              | <span style="color: #ADFF2F">SSSE3</span>   | <span style="color: #FF4136">Non</span>  |
| 2007        | Penryn       | Penryn                   | Core 2 E7/E8/Q8/Q9xxx, E2/E5/E6xxx        | <span style="color: #2ECC40">SSE4.1</span>  | <span style="color: #FF4136">Non</span>  |
| 2008        | Nehalem      | Nehalem                  | Core i5 7xx, Core i7 8xx/9xx              | <span style="color: #00C49A">SSE4.2</span>  | <span style="color: #FF4136">Non</span>  |
| 2010        | Westmere     | Westmere                 | Core i3/i5/i7 xxx, Pentium G69xx          | <span style="color: #00C49A">SSE4.2</span>  | <span style="color: #1AC7FF">Oui</span> |
| 2011        | Sandy Bridge | Sandy Bridge             | Core i3/i5/i7 2xxx, Pentium G6xx/G8xx     | <span style="color: #00D100">AVX</span>     | <span style="color: #1AC7FF">Oui</span> |
| 2012        | Ivy Bridge   | Ivy Bridge               | Core i3/i5/i7 3xxx, Pentium G2xxx         | <span style="color: #00D100">AVX</span>     | <span style="color: #1AC7FF">Oui</span> |
| 2013-2014   | Haswell      | Haswell                  | Core i3/i5/i7 4xxx, Pentium G3xxx         | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2014        | Broadwell    | Broadwell                | Core i3/i5/i7 5xxx                        | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2015        | Skylake      | Skylake                  | Core i3/i5/i7 6xxx, Pentium G44xx         | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2016        | Kaby Lake    | Kaby Lake                | Core i3/i5/i7 7xxx, Pentium G45xx/G46xx   | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2017-2019   | Coffee Lake  | Coffee Lake              | Core i3/i5/i7/i9 8xxx/9xxx, Pentium G5xxx | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2019        | Ice Lake     | Ice Lake                 | Core i3/i5/i7 10xxxGx (mobile uniquement)       | <span style="color: #1AC7FF">AVX-512</span> | <span style="color: #1AC7FF">Oui</span> |
| 2020        | Comet Lake   | Comet Lake               | Core i3/i5/i7/i9 10xxx, Pentium G6xxx     | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2020        | Tiger Lake   | Willow Cove              | Core i3/i5/i7 11xxxGx (mobile uniquement)       | <span style="color: #1AC7FF">AVX-512</span> | <span style="color: #1AC7FF">Oui</span> |
| 2021        | Rocket Lake  | Cypress Cove             | Core i5/i7/i9 11xxx                       | <span style="color: #1AC7FF">AVX-512</span> | <span style="color: #1AC7FF">Oui</span> |
| 2021        | Alder Lake   | Golden Cove / Gracemont  | Core i3/i5/i7/i9 12xxx, Pentium G7xxx     | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2022        | Raptor Lake  | Raptor Cove / Gracemont  | Core i3/i5/i7/i9 13xxx/14xxx              | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2023        | Meteor Lake  | Redwood Cove / Crestmont | Core Ultra 3/5/7/9 1xx                    | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2024        | Lunar Lake   | Lion Cove / Skymont      | Core Ultra 3/5/7/9 2xx                    | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2024        | Arrow Lake   | Lion Cove / Skymont      | Core Ultra 3/5/7/9 2xx                    | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2026        | Panther Lake | Cougar Cove / Darkmont   | Core Ultra 3/5/7/9 3xx                    | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2027 ?      | Nova Lake    | Nova Lake                | Core Ultra 3/5/7/9 4xx ?                  | <span style="color: #009dff">AVX10.2</span> | <span style="color: #1AC7FF">Oui</span> |

*Note: Les processeurs **Pentium** et **Celeron** jusqu'aux **Comet Lake** ne supportent pas AVX, AVX2 et AVX-512. Les **Pentium** Penryn n'ont pas SSE4.1. AES-NI est absent des **Core i3** de Westmere à Ivy Bridge, ainsi que des **Pentium** et **Celeron** jusqu'à Haswell.*

## CPU AMD

| **Sortie** | **Nom de code** | **Microarch** | **Modèles/séries**            | **Instructions SIMD**                       | **AES-NI**                              |
| ----------- | ------------ | ------------- | -------------------------------- | ------------------------------------------- | --------------------------------------- |
| 1996        | K5           | K5            | AMD K5                           | <span style="color: #FF4136">Non</span>      | <span style="color: #FF4136">Non</span>  |
| 1997        | K6           | K6            | AMD K6, K6-II, K6-III            | <span style="color: #FF5645">MMX</span>     | <span style="color: #FF4136">Non</span>  |
| 1999        | K7           | K7            | AMD Athlon, Duron                | <span style="color: #FF6F61">SSE (2001+)</span> | <span style="color: #FF4136">Non</span>  |
| 2003        | K8           | K8            | AMD Athlon 64, Opteron           | <span style="color: #FFD700">SSE3 (2005+)</span> | <span style="color: #FF4136">Non</span>  |
| 2007        | K10          | K10           | AMD Phenom, Phenom II, Athlon II | <span style="color: #ADFF2F">SSE4a</span>   | <span style="color: #FF4136">Non</span>  |
| 2011        | Bulldozer    | Bulldozer     | AMD FX x1xx, Opteron (Bulldozer) | <span style="color: #00D100">AVX</span>     | <span style="color: #1AC7FF">Oui</span> |
| 2014        | Steamroller  | Steamroller   | APU AMD (Steamroller)           | <span style="color: #00D100">AVX</span>     | <span style="color: #1AC7FF">Oui</span> |
| 2015        | Excavator    | Excavator     | APU AMD (Excavator)             | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2017        | Zen          | Zen           | AMD Ryzen 1xxx, EPYC 7xx1        | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2018        | Zen+         | Zen+          | AMD Ryzen 2xxx                   | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2019        | Zen 2        | Zen 2         | AMD Ryzen 3xxx, EPYC 7xx2        | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2020        | Zen 3        | Zen 3         | AMD Ryzen 5xxx, EPYC 7xx3        | <span style="color: #00CED1">AVX2</span>    | <span style="color: #1AC7FF">Oui</span> |
| 2022        | Zen 4        | Zen 4         | AMD Ryzen 7xxx, EPYC 4/8/9xx4    | <span style="color: #1AC7FF">AVX-512</span> | <span style="color: #1AC7FF">Oui</span> |
| 2024        | Zen 5        | Zen 5         | AMD Ryzen 9xxx, EPYC 9xx5        | <span style="color: #1AC7FF">AVX-512</span> | <span style="color: #1AC7FF">Oui</span> |

## CPU ARM

| **Sortie** | **Microarch** | **Modèles/séries** | **Taille d'instr.** | **Instructions SIMD**                               | **Out-of-order**                        |
| ----------- | ------------- | --------------------- | ---------------- | --------------------------------------------------- | --------------------------------------- |
| ?           | ARMv1         | ARM1                  |                  | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| ?           | ARMv2         | ARM2                  |                  | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| ?           | ARMv3         | ARM6                  | 32-bit           | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| 1993        | ARMv4         | ARM7                  | 32-bit           | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| 1998        | ARMv5         | ARM9                  | 32-bit           | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| 2002        | ARMv6         | ARM11                 | 32-bit           | <span style="color: #FF4136">Non</span>              | <span style="color: #FF4136">Non</span>  |
| 2005        | ARMv7         | Cortex-A8             | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2007        | ARMv7         | Cortex-A9             | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2009        | ARMv7         | Cortex-A5             | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2011        | ARMv7         | Cortex-A7             | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2011        | ARMv7         | Cortex-A15            | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2012        | ARMv8         | Cortex-A53            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2012        | ARMv8         | Cortex-A57            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2013        | ARMv7         | Cortex-A12            | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2014        | ARMv7         | Cortex-A17            | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2016        | ARMv8         | Cortex-A72            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2016        | ARMv8         | Cortex-A73            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2016        | ARMv8         | Cortex-A32            | 32-bit           | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2016        | ARMv8         | Cortex-A35            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2017        | ARMv8.2       | Cortex-A75            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2017        | ARMv8.2       | Cortex-A55            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #FF4136">Non</span>  |
| 2018        | ARMv8.2       | Cortex-A76            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2019        | ARMv8.2       | Cortex-A77            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2019        | ARMv8.2       | Cortex-A65            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2020        | ARMv8.2       | Cortex-A78            | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2020        | ARMv8.2       | Cortex-X1             | 32-bit/64-bit    | <span style="color: #FFD700">NEON</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2021        | ARMv9         | Cortex-A710           | 32-bit/64-bit    | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2021        | ARMv9         | Cortex-A510           | 32-bit/64-bit    | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #FF4136">Non</span>  |
| 2021        | ARMv9         | Cortex-X2             | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2022        | ARMv9         | Cortex-A715           | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2022        | ARMv9         | Cortex-X3             | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2023        | ARMv9.2       | Cortex-A520           | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #FF4136">Non</span>  |
| 2023        | ARMv9.2       | Cortex-A720           | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2023        | ARMv9.2       | Cortex-X4             | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2024        | ARMv9.2       | Cortex-A725           | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2024        | ARMv9.2       | Cortex-X925           | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |
| 2025        | ARMv9.3       | C1-Ultra              | 64-bit           | <span style="color: #1AC7FF">SVE2</span>            | <span style="color: #1AC7FF">Oui</span> |

*Note : l'implémentation peut varier selon le fabricant, certaines ajoutent des fonctionnalités ou des optimisations.*

## Benchmark

### PassMark

{{<img src="/images/articles/benchmark/cpu_performance_st.webp" class="b1" alt="" caption="Score PassMark de 2000 à 2025 en monocœur" link="" page={page} config={config} />}}

{{<img src="/images/articles/benchmark/cpu_performance_mt.webp" class="b1" alt="" caption="Score PassMark de 2000 à 2025 en multicœur" link="" page={page} config={config} />}}
