# Edgefold

![Build](https://github.com/jesbinskariah7/eds-portfolio/actions/workflows/main.yaml/badge.svg)

A concept website exploring modern web engineering with Adobe Experience Manager Edge Delivery Services.

## Website

- [Live site](https://main--eds-portfolio--jesbinskariah7.aem.live/)
- [Preview](https://main--eds-portfolio--jesbinskariah7.aem.page/)
- [Block Library](https://main--eds-portfolio--jesbinskariah7.aem.live/block-library)

## Custom Blocks

| Block | Description | Demo |
|---|---|---|
| Accordion | Native HTML accordion with single-open behaviour. | [View demo](https://main--eds-portfolio--jesbinskariah7.aem.live/accordion) |

## Technology

- AEM Edge Delivery Services
- Document Authoring (DA)
- Vanilla JavaScript and CSS
- GitHub and AEM Code Sync

## Project Structure

| Directory | Purpose |
|---|---|
| `blocks/` | Reusable block implementations |
| `scripts/` | Page loading and decoration |
| `styles/` | Global styles and design tokens |
| `icons/` | Icons and brand assets |

## Local Development

```bash
npm install
npm install -g @adobe/aem-cli
aem up
```

Access the local instance at http://localhost:3000/.

## Code Quality

```bash
npm run lint
```

## Author

Developed by Jesbin Skariah.

Based on Adobe's [AEM Boilerplate](https://github.com/adobe/aem-boilerplate).