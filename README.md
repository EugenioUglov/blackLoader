# BlackLoader

A loading screen component for web applications that blocks UI interactions during asynchronous operations.

## Installation

```bash
npm install black-loader
```

## Usage

### As an ES module

#### Passing a DOM element directly (recommended)
```javascript
import BlackLoaderBootstrapper from 'black-loader';

(async () => {
  const domElem = document.getElementById('blackLoader');

  const controller = await BlackLoaderBootstrapper.create({
    domElement: domElem, // loader will appear exactly on this element
  });

  // Show the loader on that element
  controller.startLoading();

  // Hide the loader after an async operation completes
  setTimeout(() => {
    controller.stopLoading();
  }, 3000);
})();
```

#### Passing targetId (alternative)
```javascript
import BlackLoaderBootstrapper from 'black-loader';

(async () => {
  const controller = await BlackLoaderBootstrapper.create({
    targetId: 'blackLoader',
  });

  controller.startLoading();
  setTimeout(() => controller.stopLoading(), 3000);
})();
```

### As a CommonJS module

```javascript
const BlackLoaderBootstrapper = require('black-loader').default;

(async () => {
  const controller = await BlackLoaderBootstrapper.create({
    targetId: 'blackLoader',
  });

  controller.startLoading();

  setTimeout(() => {
    controller.stopLoading();
  }, 3000);
})();
```

### In the browser via script tag

```html
<script type="module">
  import BlackLoaderBootstrapper from 'https://cdn.jsdelivr.net/npm/black-loader@latest/dist/black-loader.esm.js';

  const controller = await BlackLoaderBootstrapper.create({
    targetId: 'blackLoader',
  });
</script>
```

## API

### BlackLoaderBootstrapper.create({ domElement } | { targetId })

Initializes the loader component. Internally uses [project-asset-loader](https://www.npmjs.com/package/project-asset-loader) to load CSS and HTML assets.

The loader HTML is injected into the target element and the loading overlay is displayed **exactly on that element** (it covers the target element).

**Parameters:**

| Name | Type | Description |
|------|------|-------------|
| `domElement` | `HTMLElement` | The DOM element where the loader HTML is injected and on which the loader overlay is shown. |
| `targetId` | `string` | The ID of the DOM element where the loader HTML is injected and on which the loader overlay is shown. Used only if `domElement` is not provided. |

**Returns:**

`Promise<BlackLoaderController>` - A controller instance with the following methods:

- `startLoading()` - Shows the loader overlay and blocks page interactions.
- `stopLoading()` - Hides the loader overlay and restores page interactions.

## Requirements

- `project-asset-loader` (installed automatically as a dependency)
- A DOM environment (browser)


## Support ☕🤗

If you find this package useful, you can
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/eugeniouglb)

## License

MIT