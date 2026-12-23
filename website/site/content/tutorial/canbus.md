+++
title = "CAN bus under Linux (WIP)"
description = "CAN bus"
date = 2025-02-01T00:00:00Z
draft = false
aliases = ["fr/tutorial/canbus"]

[taxonomies]
tags = ["Features","CAN", "bus"]
categories = ["Software", "Hardware"]
[extra]
keywords = "CAN, bus"
toc = true
series = "Features"
+++

This page provides a brief overview of the CAN bus protocol and how to use it under Linux.

## Install tools for CAN bus and setup

On debian/ubuntu based systems:

```bash
sudo apt install can-utils
```

On arch based systems (AUR package):

```bash
yay -S can-utils
```

From source: [can-utils](https://github.com/linux-can/can-utils)

### Setup virtual interfaces

Create a virtual CAN interface:

```bash
sudo ip link add dev vcan0 type vcan
```

Enable standard CAN interface:

```bash
sudo ip link set up vcan0
```

Or enable it as a CAN FD interface (the MTU can only be changed while the interface is down):

```bash
sudo ip link set down vcan0
sudo ip link set vcan0 mtu 72
sudo ip link set up vcan0
```

### Setup hardware interfaces

The bitrate must be configured before the interface is enabled.

Set standard CAN interface:

```bash
sudo ip link set can0 type can bitrate 125000
```

Or set CAN FD interface:

```bash
sudo ip link set can0 type can bitrate 125000 dbitrate 5000000 fd on
```

Then enable the hardware CAN interface:

```bash
sudo ip link set up can0
```

## Receiving data

To read received data from a CAN interface:

```bash
candump -cexdtA any
```

## Sending data

To send data to a CAN interface (replace `can0` with `vcan0` for the virtual interface):

```bash
cansend can0 217#1234567890ABCDEF
```

For CAN FD frames:

```bash
cansend can0 112##01234567890ABCDEF
```

Or with extended data:

```bash
cansend can0 112##01234567890ABCDEF1234567890ABCDEF
```

For CAN FD and BRS (Baud Rate Switch):

```bash
cansend can0 112##11234567890ABCDEF
```

You should see the sent frame in the `candump` output:

```bash
 (2026-01-31 14:51:04.623452)  can0  TX - -  217   [8]  12 34 56 78 90 AB CD EF
 (2026-01-31 14:51:12.489300)  can0  TX - -  112  [08]  12 34 56 78 90 AB CD EF
 (2026-01-31 14:51:19.698954)  can0  TX - -  112  [16]  12 34 56 78 90 AB CD EF 12 34 56 78 90 AB CD EF
 (2026-01-31 14:51:29.358900)  can0  TX B -  112  [08]  12 34 56 78 90 AB CD EF
```

## Remove interfaces

To disable the hardware CAN interface:

```bash
sudo ip link set down can0
```

To delete the virtual CAN interface:

```bash
sudo ip link delete vcan0
```

## Sources

- [CAN bus](https://en.wikipedia.org/wiki/CAN_bus)
- [can-utils](https://github.com/linux-can/can-utils)
- [SocketCAN](https://en.wikipedia.org/wiki/SocketCAN)
- [CAN FD](https://en.wikipedia.org/wiki/CAN_FD)
- [SocketCAN on Linux](https://www.kernel.org/doc/html/latest/networking/can.html)