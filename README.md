# Jesbin – EDS Portfolio

![Build](https://github.com/jesbinskariah7/eds-portfolio/actions/workflows/main.yaml/badge.svg)

A personal project built on **AEM Edge Delivery Services (EDS)**, used to learn the platform and build custom blocks from scratch.

**Live site:** https://main--eds-portfolio--jesbinskariah7.aem.live/

## Blocks

| Block | Description | Demo |
|---|---|---|
| Accordion | FAQ-style accordion using native `<details>`/`<summary>`. One item open at a time via the `name` attribute; keyboard accessible with no click handlers. | [/accordion](https://main--eds-portfolio--jesbinskariah7.aem.live/accordion) |

## Tech

- AEM Edge Delivery Services
- Document Authoring (da.live) as the content source
- Vanilla JavaScript and CSS (no frameworks, no build step)

## Project structure

- `blocks/` – one folder per block (`<name>.js` + `<name>.css`)
- `scripts/` – page loading and decoration logic
- `styles/` – global styles

## Local development

1. Install the AEM CLI: `npm install -g @adobe/aem-cli`
2. Start the local server: `aem up` (opens http://localhost:3000)

## Notes

- Fixed a nav dropdown alignment issue in the boilerplate header (`vertical-align: top` on the dropdown button).

Based on Adobe's [aem-boilerplate](https://github.com/adobe/aem-boilerplate).