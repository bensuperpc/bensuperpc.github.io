# Bensuperpc's website

## _My new website (WIP)_

[![Zola on GitHub Pages](https://github.com/bensuperpc/bensuperpc.github.io/actions/workflows/base.yml/badge.svg)](https://github.com/bensuperpc/bensuperpc.github.io/actions/workflows/base.yml)

## About

This is my new website, I'm working on it, it's **not finished yet**.

## Features

- [x] Generate a website with Zola + abridge theme

## Screenshots

## Installation

### Requirements

- [Docker](https://docs.docker.com/get-docker/) with Docker Compose (used by the Makefile), or [Zola](https://www.getzola.org/) installed locally
- Make

### Clone the repository

Clone this repository to your local machine using:

```sh
git clone --recurse-submodules --remote-submodules https://github.com/bensuperpc/bensuperpc.github.io.git
```

Go to the folder

```sh
cd bensuperpc.github.io
```

### Start the server

```sh
make start-detached
```

Now you can visit the website at [http://localhost](http://localhost) (the Zola container publishes port 80).

## Source code

- [Zola](https://www.getzola.org/)
- [Abridge theme](https://github.com/bensuperpc/abridge)

## License

[License](LICENSE)
