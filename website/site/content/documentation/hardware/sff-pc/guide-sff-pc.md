+++
title = "A guide to SFF PCs (WIP)"
description = "A guide to SFF PCs"
date = 2025-12-27T00:00:00Z
draft = false

[taxonomies]
tags = ["Features","SFF","Tiny","Thinkcentre"]
categories = ["Hardware"]
[extra]
keywords = "SFF, Tiny, Embed, Embedded, Streamable"
toc = true
series = "Features"
+++

## Introduction to SFF PCs

In this article, we will explore different aspects of SFF PCs, including their components and software, with a focus on **Linux** and **open-source** solutions, for reasons of independence and software freedom.

### What is an SFF PC?

An SFF PC (**Small Form Factor PC**) is a small desktop computer (1 to 5 liters), often very power-efficient, that can be used for various purposes, they are commonly found in schools, offices and home labs.

### Why should I choose an SFF PC?

There are many reasons to choose an SFF PC:

- **Compact**: SFF PCs are very small and can fit almost anywhere (~1 to 5 liters).
- **Power-efficient**: They often consume less power, especially models with T or U series processors, or even mobile chips.
- **Affordable**: SFF PCs are often cheaper than traditional desktop PCs, especially on the second-hand market.

### Why shouldn't I choose an SFF PC?

There are also some drawbacks to consider:

- **Limited upgradeability**: SFF PCs offer few upgrade options, and some components can't even be replaced.
- **Fewer ports**: Compared to traditional desktop computers, SFF PCs usually have fewer connectivity options (USB, HDMI, DisplayPort, etc.).
- **Performance constraints**: Due to their small size and thermal limits, performance can be lower than that of standard-sized PCs.
- **Proprietary components**: Some models use proprietary parts, which makes repairs and upgrades more difficult.

### What are some examples of SFF PCs?

Here are some popular SFF PC brands and models:

- **Lenovo ThinkCentre**: M73 Tiny, M710q, M720q, M70q gen 1, M75q gen 1, M90q gen 3
- **Dell OptiPlex**: 3040, 3050, 3060, 3070, 5040, 5050, 5060, 5070
- **HP EliteDesk**: 800 G1 Mini, 800 G2 Mini
- **Intel NUC**: NUC6i3SYH, NUC6i5SYH, NUC6i7KYK, NUC7i3BNH, NUC7i5BNH, NUC7i7BNH
- **Zotac ZBOX**: CI660 Nano, CI640 Nano, CI620 Nano, CI540 Nano, CI520 Nano, CI327 Nano
- **Asus VivoMini**: UN65, UN65U, UN65U-M023M, UN65U-M021M, UN65U-M022M, UN65U-M020M

Many other brands and models are available on the market.

For second-hand, I recommend **Lenovo, Dell and HP**, these brands are regularly found in large quantities on the second-hand market, their models are often upgradable (RAM, SSD, CPU, PSU) and often offer excellent Linux compatibility.

### SFF PCs and ARM

We won't go into detail about ARM-based SFF PCs/barebones in this guide (Raspberry Pi, Orange Pi, etc.), they can be interesting for some specific applications.

## SFF PC Components

### CPU (Central Processing Unit)

I recommend using **socketed CPUs**, as they allow for future upgrades to more powerful models (within the same TDP range), for example on a ThinkCentre Tiny M720q, you can go from an **Intel Celeron G4900T** to an **Intel i9-9900T** without any problem (sometimes you just need to update the Intel ME and the BIOS).

Most SFF PCs ship with **35W or 65W CPUs**, **I strongly recommend avoiding CPUs with a higher TDP than what the system supports**, as this can cause overheating and potentially damage the motherboard or the PSU.

Many modern applications use **AVX2** instructions, which can considerably improve performance in tasks like video encoding/decoding, compression, encryption, etc. All CPUs since **Intel Haswell** (2013) and **AMD Zen** (2017) support AVX2, except for some entry-level models like **Intel Celeron/Pentium/Atom**.

#### Intel CPU generations

| Brand | CPU arch     | CPU Gen     | Socket  | RAM Type  | Max RAM | Year      | Example of SFF PC | Remarks                                                       |
| ----- | ------------ | ----------- | ------- | --------- | ------- | --------- | ----------------- | ------------------------------------------------------------- |
| intel | Core         | Core 2      | LGA775  | DDR2-DDR3 | 8GB     | 2006-2007 |                   | Huge performance improvement over Netburst                    |
| intel | Penryn       | Core 2      | LGA775  | DDR2-DDR3 | 8GB     | 2007-2008 |                   | Better perf efficiency                                        |
| intel | Nehalem      | 1st Gen     | LGA1156 | DDR3      | 16GB    | 2008-2009 |                   | SMT, Memory controller on CPU and monolithic quad-core        |
| intel | Westmere     | 1st Gen     | LGA1156 | DDR3      | 16GB    | 2010-2011 |                   | Better perf efficiency                                        |
| intel | Sandy Bridge | 2nd Gen     | LGA1155 | DDR3      | 32GB    | 2011-2012 | M72 tiny          | Add AVX support, good iGPU and greatly improve perf           |
| intel | Ivy Bridge   | 3rd Gen     | LGA1155 | DDR3      | 32GB    | 2012-2013 | M72 tiny          | Better perf efficiency                                        |
| intel | Haswell      | 4th Gen     | LGA1150 | DDR3      | 32GB    | 2013-2014 | M73 tiny          | Support AVX2 and FMA3, improve perf                           |
| intel | Broadwell    | 5th Gen     | LGA1150 | DDR3      | 32GB    | 2014-2015 |                   | Better perf efficiency                                        |
| intel | Skylake      | 6th Gen     | LGA1151 | DDR3-DDR4 | 64GB    | 2015-2016 | M700, M710q       | HEVC/VP9 8-bit hardware enc/dec, iGPU vulkan and NVMe support |
| intel | Kaby Lake    | 7th Gen     | LGA1151 | DDR4      | 64GB    | 2016-2017 | M710q             | HEVC/VP9 10-bit hardware enc/dec support                      |
| intel | Coffee Lake  | 8-9th Gen   | LGA1151 | DDR4      | 64GB    | 2017-2019 | M720q             | Increase core count and remove SMT on 9th gen CPUs            |
| intel | Comet Lake   | 10th Gen    | LGA1200 | DDR4      | 128GB   | 2020-2021 | M70q gen 1        | Re-add SMT on most CPUs                                       |
| intel | Rocket Lake  | 11th Gen    | LGA1200 | DDR4      | 128GB   | 2021-2022 | M70q gen 2        | Add AVX-512 support and better perf                           |
| intel | Alder Lake   | 12th Gen    | LGA1700 | DDR4-DDR5 | 128GB   | 2021-2022 | M70q gen 3        | Remove AVX-512, Pcore and ECore, AV1 hard dec and improve IPC |
| intel | Raptor Lake  | 13-14th Gen | LGA1700 | DDR4-DDR5 | 192GB   | 2022-2023 | M70q gen 4, 5     | More Ecores and cache                                         |
| intel | Arrow Lake   | ?           | LGA1851 | DDR5      | 256GB   | 2024-2025 | M70q gen 6        | Remove SMT, gain big perf per thread, AV1 encode, Ray Tracing |
| intel | Nova Lake    | ?           | LGA1954 | DDR5      | ?       | 2027 ?    |                   | (Re)add AVX10.2/AVX512 support                                |

#### AMD CPU generations

| Brand | CPU arch  | CPU Gen | Socket | RAM Type | Max RAM | Year      | Example of SFF PC | Remarks                                                           |
| ----- | --------- | ------- | ------ | -------- | ------- | --------- | ----------------- | ----------------------------------------------------------------- |
| AMD   | Excavator | 4th Gen | AM4    | DDR4     | 32GB    | 2015-2016 |                   |                                                                   |
| AMD   | Zen       | 1st Gen | AM4    | DDR4     | 64GB    | 2017-2018 | M715Q             | Huge performance improvement and on par with Intel Haswell/Broadwell CPUs|
| AMD   | Zen+      | 2nd Gen | AM4    | DDR4     | 64GB    | 2018-2019 | M75q gen 1        |                                                                   |
| AMD   | Zen 2     | 3rd Gen | AM4    | DDR4     | 128GB   | 2019-2020 | M75q gen 2        | On par with Intel Skylake CPUs and fix most of the issues of Zen |
| AMD   | Zen 3     | 4th Gen | AM4    | DDR4     | 128GB   | 2020-2021 | M75q gen 2        | Improve IPC and power efficiency                                  |
| AMD   | Zen 4     | 5th Gen | AM5    | DDR5     | 128GB   | 2022-2023 | M75q gen 5        | Add AVX-512 support, better IPC and RDNA iGPU                     |
| AMD   | Zen 5     | 6th Gen | AM5    | DDR5     | 192GB   | 2024-2025 |                   | Slightly improve IPC and AVX-512 support perf                     |

I recommend going for **Intel Alder Lake**, **AMD Zen 3** or newer CPUs, they offer great performance and support modern features like NVMe, Vulkan on the iGPU, HEVC 10-bit hardware encoding/decoding, AVX2, etc.

However, if you're on a tight budget, **Intel Coffee Lake** and **AMD Zen 2** remain a good option thanks to their low price and decent performance, older CPUs like **Intel Haswell** and **AMD Excavator** are often not worth it because of their low performance, the lack of modern features (NVMe, HEVC, Vulkan, etc.) and the lack of microcode and firmware updates.

### GPU (Graphics Processing Unit)

Most SFF PCs only have an integrated GPU, which is enough for light graphics tasks and very power-efficient, some SFF PCs can take a dedicated GPU (like the M720Q/M920Q), these cards are low-profile and use PCIe x4/x8 lanes, which can be useful for light gaming, networking, etc. **Make sure the PSU and the motherboard can handle the power consumption of the PCIe card.**

I recommend Intel iGPUs from **Skylake or newer** (Intel HD 500 series and newer) or AMD iGPUs from **Zen 2 or newer** (Vega or RDNA graphics), these GPUs support modern graphics APIs like Vulkan 1.4 and offer hardware acceleration for AVC/H.264, HEVC/H.265 and VP9.

AV1 hardware decoding is available on Intel 11th gen (Tiger Lake/Rocket Lake) or newer, and on AMD RDNA2-based iGPUs (Zen 3+ and Zen 4) or newer, for encoding, you need Intel Arc GPUs, Arrow Lake or AMD RDNA3-based GPUs (often Zen 4+).

Vulkan now makes it possible to decode and encode videos instead of using traditional APIs like VA-API or VDPAU.

### RAM (Random Access Memory)

SFF PCs usually have **two RAM slots**, supporting DDR3, DDR4 or DDR5 RAM **depending on the CPU and motherboard**, the maximum capacity usually ranges from 16GB to 256GB, I recommend using **two identical RAM sticks** to enable dual-channel (double the bandwidth).

**You can use RAM with a higher frequency than what the CPU/motherboard officially supports, the RAM will automatically run at the maximum frequency supported by the memory controller and the motherboard.**

Most SFF PCs support **SO-DIMM** (laptop RAM), which is smaller than standard DIMM RAM and performs similarly to classic DIMM modules.

One important thing to keep in mind: there are low-density and high-density RAM sticks, and depending on the memory controller, some systems may not support one or the other (e.g., Intel Arrow Lake with some DDR5 sticks).

Here are some general recommendations (in 2026):

- **4GB**: Minimal Linux server, light applications (small website hosting, router, NAS)
- **8GB**: Light to medium applications (web browsing, office work, small servers)
- **16GB**: Recommended for most use cases (light game server, CI build server, light development)
- **32GB+**: Optimal for multitasking (AAA gaming, video/photo editing, rendering)
- **64GB+**: Heavy multitasking (virtualization, machine learning/AI, scientific computing, CAD)

### Storage

SFF PCs have **five main storage options** depending on the model:

- **M.2 NVMe SSD**: Very fast and present in most SFF PCs since 2015, the best choice.
- **M.2 SATA SSD**: Uses the same connector as NVMe but runs on the SATA protocol (e.g., ThinkCentre M700).
- **2.5" SATA SSD**: Slower than M.2 NVMe, but a good alternative if M.2 isn't available.
- **2.5" SATA HDD**: Very slow, I only recommend it for bulk storage, it can be replaced later with a SATA SSD.
- **Onboard eMMC**: Storage soldered on the motherboard, **avoid it**: slow, limited and **non-replaceable**.

I recommend using **M.2 NVMe SSDs**, pay attention to the size (2242, 2260, 2280), the connector type (B, M, B+M) and whether the SSD is single or double-sided (chips on both sides).

You can use **PCIe 4.0 x4** SSDs in **PCIe 3.0 x2** or **x4** slots and vice versa, **the SSD will automatically adjust to the maximum speed supported by both.**

### Ports

All SFF PCs have a limited number of ports, make sure the SFF PC you choose has enough ports for your needs, some models let you add extra ports (most Lenovo ThinkCentre Tiny).

Common ports include:

- **USB type A**: For peripherals, storage, mouse, keyboard, etc.
- **USB type C**: Like USB type A, sometimes with video output and/or Thunderbolt 3/4 support.
- **HDMI/DisplayPort/VGA**: For displays.
- **Ethernet**: For networking.
- **Audio jacks**: For headphones, microphones and speakers.

### PSU (Power Supply Unit)

Most SFF PCs use an **external power supply**, often with a proprietary connector.

Here are some general guidelines:

- **45W**: 15W CPU
- **65W**: 35W CPU
- **90W**: 65W CPU or 35W CPU + DVD drive/expansion
- **135W**: 65W CPU + 45W GPU etc...

You can get **small performance gains** by using an oversized PSU, especially since Intel **i5/i7 Comet Lake** and newer CPUs.

### Motherboard

As with the PSU, most SFF PCs have a **proprietary motherboard**, it is sometimes possible to replace it with another model from the same brand (e.g., an M920Q motherboard in an M720Q), but in most cases, it is better to keep the original motherboard model.

### Operating System

All x86-based SFF PCs are compatible with most operating systems (Linux, Windows, FreeBSD, even macOS x86, etc.), I strongly recommend using **Linux** or **FreeBSD** because of their low resource usage, their security and their compatibility with older hardware.

Here are some Linux distributions I recommend for SFF PCs:

Standard Linux distributions:

- **Debian**: Stable, well-supported, huge software repository, update cycle of about 2 years.
- **Ubuntu**: Large community, based on Debian with the GNOME desktop.
- **Arch Linux**: Rolling release and cutting-edge software, highly customizable but with a steep learning curve.
- **NixOS**: Fully declarative and reproducible configuration, unique package management system, hard to learn but very powerful.

Lightweight Linux distributions:

- **Lubuntu**: Ubuntu with the LXQt interface.
- **Xubuntu**: Ubuntu with the XFCE interface.
- **SliTaz**: Extremely lightweight, can run on very old hardware but with old kernels and software.
- **Tiny Core Linux**: Extremely lightweight, but requires some knowledge to install and configure.

Multimedia-focused Linux distributions:

- **OSMC**: Lightweight media center distribution based on Debian.

## Lenovo ThinkCentre SFF PCs

In this section, we will look at the different models of Lenovo ThinkCentre SFF PCs.

| Model      | CPU                      | Chipset         | SODIMM RAM²          | PCIe      | SSD/HDD ports         | PSREF                                                                                                               |
| ---------- | ------------------------ | --------------- | -------------------- | --------- | --------------------- | ------------------------------------------------------------------------------------------------------------------- |
| M72 tiny   | Sandy Bridge/Ivy Bridge | Intel H61       | 2x 8GB 1600MHz DDR3  | -         | 1x SATA               | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/withdrawnbook/M72e.pdf)                                              |
| M92 tiny   | Sandy Bridge/Ivy Bridge | Intel Q77       | 2x 8GB 1600MHz DDR3  | -         | 1x SATA               | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/withdrawnbook/M92&M92p.pdf)                                          |
| M73 tiny   | Haswell                  | Intel H81       | 2x 8GB 1600MHz DDR3  | -         | 1x SATA               | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M73_Tiny/ThinkCentre_M73_Tiny_Spec.pdf)      |
| M83 tiny   | Haswell                  | Intel Q85       | 2x 8GB 1600MHz DDR3  | -         | 1x SATA               | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M83_Tiny/ThinkCentre_M83_Tiny_Spec.pdf)      |
| M700q      | Skylake                  | Intel B150      | 2x 16GB 2133MHz DDR4 | -         | 1x SATA & 1x M.2 SATA | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M700_Tiny/ThinkCentre_M700_Tiny_Spec.pdf)    |
| M900q      | Skylake                  | Intel Q170      | 2x 16GB 2133MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M900_Tiny/ThinkCentre_M900_Tiny_Spec.pdf)    |
| M710q      | Skylake/Kaby Lake        | Intel B250      | 2x 16GB 2400MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M710_Tiny/ThinkCentre_M710_Tiny_Spec.pdf)    |
| M910q      | Skylake/Kaby Lake        | Intel Q270      | 2x 16GB 2400MHz DDR4 | -         | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M910_Tiny/ThinkCentre_M910_Tiny_Spec.pdf)    |
| M720q      | Coffee Lake              | Intel B360      | 2x 32GB 2666MHz DDR4³ | x8 Gen 3¹ | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M720_Tiny/ThinkCentre_M720_Tiny_Spec.pdf)    |
| M920q      | Coffee Lake              | Intel Q370      | 2x 32GB 2666MHz DDR4³ | x8 Gen 3¹ | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M920_Tiny/ThinkCentre_M920_Tiny_Spec.pdf)    |
| M920x      | Coffee Lake              | Intel Q370      | 2x 32GB 2666MHz DDR4³ | x8 Gen 3¹ | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M920x_Tiny/ThinkCentre_M920x_Tiny_Spec.pdf)  |
| P330       | Coffee Lake              | Intel Q370      | 2x 32GB 2666MHz DDR4 | x8 Gen 3¹ | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkStation/ThinkStation_P330_Tiny/ThinkStation_P330_Tiny_Spec.pdf) |
| M75q       | AMD Zen+                 | AMD Pro 500     | 2x 16GB 2666MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Tiny/ThinkCentre_M75q_Tiny_Spec.PDF)    |
| M75q Gen 2 | AMD Zen 2/Zen 3          | AMD Pro 500     | 2x 32GB 3200MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Gen_2/ThinkCentre_M75q_Gen_2_Spec.pdf)  |
| M70q       | Comet Lake               | Intel H470      | 2x 32GB 2933MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q/ThinkCentre_M70q_Spec.pdf)              |
| M80q       | Comet Lake               | Intel Q470      | 2x 32GB 2933MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M80q/ThinkCentre_M80q_Spec.pdf)              |
| M90q       | Comet Lake               | Intel Q470      | 2x 32GB 2933MHz DDR4 | x8 Gen 3  | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q/ThinkCentre_M90q_Spec.pdf)              |
| P340       | Comet Lake               | Intel Q470      | 2x 32GB 2933MHz DDR4 | x8 Gen 3  | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkStation/ThinkStation_P340_Tiny/ThinkStation_P340_Tiny_Spec.pdf) |
| M70q Gen 2 | Rocket Lake/Comet Lake   | Intel B560      | 2x 32GB 2933MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q_Gen_2/ThinkCentre_M70q_Gen_2_Spec.pdf)  |
| M90q Gen 2 | Rocket Lake/Comet Lake   | Intel Q570      | 2x 32GB 3200MHz DDR4 | x8 Gen 3  | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_2/ThinkCentre_M90q_Gen_2_Spec.pdf)  |
| P350       | Rocket Lake              | Intel Q570      | 2x 32GB 3200MHz DDR4 | x8 Gen 3  | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkStation/ThinkStation_P350_Tiny/ThinkStation_P350_Tiny_Spec.pdf) |
| M80q Gen 3 | Alder Lake               | Intel Q670      | 2x 32GB 4800MHz DDR5 | -         | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M80q_Gen_3/ThinkCentre_M80q_Gen_3_Spec.pdf)  |
| M90q Gen 3 | Alder Lake               | Intel Q670      | 2x 32GB 4800MHz DDR5 | x8 Gen 4  | 1x SATA & 2x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M90q_Gen_3/ThinkCentre_M90q_Gen_3_Spec.pdf)  |
| P360       | Alder Lake               | Intel Q670      | 2x 32GB 4800MHz DDR5 | x8 Gen 4  | 2x M.2 NVMe           | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkStation/ThinkStation_P360_Tiny/ThinkStation_P360_Tiny_Spec.pdf) |
| M70q Gen 3 | Alder Lake               | Intel Q670      | 2x 32GB 3200MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q_Gen_3/ThinkCentre_M70q_Gen_3_Spec.pdf)  |
| M75q Gen 5 | AMD Zen 4                | AMD Pro 600     | 2x 32GB 5200MHz DDR5 | -         | 2x M.2 NVMe           | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M75q_Gen_5/ThinkCentre_M75q_Gen_5_Spec.pdf)  |
| M70q Gen 4 | Raptor Lake              | Intel Q670      | 2x 32GB 3200MHz DDR4 | -         | 1x SATA & 1x M.2 NVMe | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q_Gen_4/ThinkCentre_M70q_Gen_4_Spec.pdf)  |
| M70q Gen 5 | Raptor Lake              | Intel Q670      | 2x 32GB 5600MHz DDR5 | -         | 2x M.2 NVMe           | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q_Gen_5/ThinkCentre_M70q_Gen_5_Spec.pdf)  |
| M70q Gen 6 | Arrow Lake               | Intel B860/Q870 | 2x 32GB 5600MHz DDR5 | -         | 2x M.2 NVMe           | [PDF](https://psref.lenovo.com/syspool/Sys/PDF/ThinkCentre/ThinkCentre_M70q_Gen_6/ThinkCentre_M70q_Gen_6_Spec.pdf)  |

**¹**: You need a proprietary riser card to use the PCIe slot.

**²**: The maximum supported RAM is determined by the CPU (memory controller) and the BIOS, some configurations may support more RAM than the official specifications.

**³**: Lenovo only lists 32GB (2x 16GB) officially.

### Tools

Lenovo BIOS/UEFI simulator: [Simulator](https://download.lenovo.com/bsco/index.html#/)

### M710q and M910q

#### Ports

{{<img src="/images/articles/SSF-PC/lenovo-thinkcentre-m710q-front.webp" class="" alt="Front of M710q" caption="Front of M710q" link="" page={page} config={config} />}}

On the front:

- 2x USB 3.1 Gen 1
- 1x Audio headphone jack
- 1x Audio microphone jack

{{<img src="/images/articles/SSF-PC/lenovo-thinkcentre-m710q-back.webp" class="" alt="Back of M710q" caption="Back of M710q" link="" page={page} config={config} />}}

On the back:

- 4x USB 3.1 Gen 1
- 2x DisplayPort 1.2a
- 1x Ethernet RJ45
- 1x Lenovo proprietary power connector
- 2x proprietary ports for accessories (VGA, HDMI, DP, USB-C, etc.)

The M710q/M910q does not support HDR over DisplayPort (1.2a), but supports 10-bit color.

#### CPU

The M710q/M910q supports all **6th** and **7th** gen Intel 35W CPUs (models with the **T** suffix), I recommend **7xxx** processors for HEVC 10-bit hardware encoding/decoding support.

#### RAM

The M710q/M910q has **two DDR4 SODIMM slots** with a maximum capacity of **32GB** (2x16GB), the maximum frequency is **2133MHz**, or **2400MHz** on **7xxx** CPUs.

#### BIOS

You **should** update your BIOS to improve compatibility with recent hardware, older BIOS versions sometimes have issues with some NVMe SSDs: [reddit](https://www.reddit.com/r/Lenovo/comments/1jzxnp4/m710q_tiny_what_nvme_ssd_works/?show=original)

<!-- #### Troubleshooting -->

### M720q, M920q and M920x

#### Ports

{{<img src="/images/articles/SSF-PC/lenovo-thinkcentre-m720q-front.webp" class="" alt="Front of M720q" caption="Front of M720q" link="" page={page} config={config} />}}

On the front:

- The power button
- 1x Audio microphone jack
- 1x Audio headphone jack
- 1x USB-C 3.1 Gen 1
- 1x USB 3.1 Gen 1

{{<img src="/images/articles/SSF-PC/lenovo-thinkcentre-m720q-back.webp" class="" alt="Back of M720q" caption="Back of M720q" link="" page={page} config={config} />}}

On the back:

- 1x Lenovo proprietary power connector
- 1x DisplayPort 1.2a
- 2x USB 3.1 Gen 1
- 1x HDMI 1.4
- 2x USB 3.1 Gen 2
- 1x Ethernet RJ45
- 2x ports for proprietary accessories (VGA, HDMI, DP, USB-C, etc.)

The M720q/M920q does not support HDR over HDMI (1.4) or DisplayPort (1.2a), but supports 10-bit color.

#### CPU

The M720q/M920q supports all **8th** and **9th** gen Intel 35W CPUs (models with the **T** suffix), the **i9-9900T** is the most powerful CPU available for this model, but it is very expensive and hard to find, the i3-8100T, i3-9100T, i5-8500T, i5-8600T, i5-9500T, i5-9600T, i7-8700T and i7-9700T are much more common, affordable and offer good performance.

Avoid Celeron and Pentium, they are quite slow (no AVX2, FMA3, etc.), **do not use CPUs with a TDP higher than 35W (65W on the M920x)**, this can cause overheating and potentially damage your motherboard (like the VRMs) or the PSU.

#### RAM

The M720q/M920q/M920x has **two DDR4 SODIMM slots** with a maximum capacity of **64GB** (2x32GB, Lenovo only lists 32GB officially), the maximum frequency is **2400MHz**, or **2666MHz** on i5/i7 CPUs.

#### Storage

You have **two** storage options:

- **M.2 NVMe PCIe 3.0**: A single slot, running at PCIe x4 Gen 3.
- **2.5" SATA**: Slower, but a good alternative if you need more storage or don't have an M.2 NVMe SSD.

The **second M.2 slot** of the M720q/M920q is not wired; you can solder the missing components to get a working M.2 slot (NVMe on the M920q, SATA only on the M720q): [https://github.com/badger707/m920q-dual-NVME](https://github.com/badger707/m920q-dual-NVME)

#### GPU

All compatible CPUs have an integrated GPU, you can add a **low-profile** GPU via a **proprietary PCIe riser card**; you are limited to PCIe 3.0 x8 and a 45W TDP (you also need a 135W PSU).

#### PSU

The proprietary PSU used for the M720q comes in **65W**, **90W** and **135W**; **90W** is the minimum when you use expansion cards or a powerful CPU (i7 or i9).

#### Expansion and accessories

The M720q supports several expansion options:

| Type                     | Model      | Description                       |
| ------------------------ | ---------- | --------------------------------- |
| VGA port card            | 01AJ935    | Adds 1 VGA output                 |
| VGA port card            | 5C50W00881 | Adds 1 VGA output                 |
| DisplayPort card         | 01AJ937    | Adds 1 DisplayPort output         |
| HDMI port card           | 01AJ938    | Adds 1 HDMI output                |
| USB-C port card          | 01AJ939    | Adds 1 USB-C output               |
| PCIe x8 riser            | 01AJ940    | Adds 1 PCIe x8 slot               |
| COM RS232 port card      | 04X2733    | Adds 1 COM RS232 port             |
| VESA mount               | 4XF0N03161 | VESA mount + screws               |
| VESA mount               | SM10U47670 | VESA mount + screws               |
| VESA mount               | 01EF310    | VESA mount + screws               |
| VESA mount               | 01EF645    | VESA mount + screws               |
| VESA mount               | 5M10U49625 | VESA mount + screws               |
| USB hub                  | 01EF647    | USB hub with RS232                |
| Wifi antenna             | 00XJ126    | Internal Wifi antenna             |
| Radiator with fan        | 01MN633    | Radiator with fan                 |
| Radiator with fan        | 01MN632    | Radiator with fan                 |

#### BIOS

To update the BIOS, you **must** first update the **Intel Management Engine**, then update the BIOS, otherwise you risk a boot loop with older BIOS versions.

<!-- #### Troubleshooting -->

## Sources

- [Project TinyMiniMicro](https://forums.servethehome.com/index.php?threads/lenovo-thinkcentre-thinkstation-tiny-project-tinyminimicro-reference-thread.34925/)
- [Tiny/Mini/Micro PC experiences](https://forums.servethehome.com/index.php?threads/tiny-mini-micro-pc-experiences.30230/)
- [Wikipedia](https://en.wikipedia.org/wiki/Small_form_factor)
- [cpu-world](https://www.cpu-world.com/)
