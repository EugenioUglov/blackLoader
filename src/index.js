import ProjectAssetLoader from 'project-asset-loader';
import BlackLoaderController from './controller.js';
import BlackLoaderView from './view.js';

/**
 * BlackLoaderBootstrapper initializes and manages the black loader UI component.
 * It uses project-asset-loader internally to load CSS and HTML assets.
 */
class BlackLoaderBootstrapper {
  /**
   * Creates and initializes the BlackLoaderBootstrapper.
   *
   * The loader HTML is injected into the target element and the loading
   * overlay is scoped to exactly that element (it covers the target element).
   *
   * @param {Object} options - Configuration options.
   * @param {HTMLElement} [options.domElement] - Target element variant 1. The DOM element where the loader HTML
   *                                    is injected and on which the loader is displayed.
   * @param {string} [options.targetId] - Target element variant 2. The ID of the DOM element where the loader HTML
   *                                    is injected and on which the loader is displayed.
   *                                    Used only if domElement is not provided.
   * @returns {Promise<BlackLoaderController>} A promise that resolves to a BlackLoaderController instance.
   */
  static async create({ domElement, targetId }) {
    // Determine base path from the current script location for resolving asset URLs
    const FEATURE_BASE_PATH = document.currentScript
      ? document.currentScript.src.substring(0, document.currentScript.src.lastIndexOf('/') + 1)
      : '';

    // Initialize the asset loader as an internal dependency (not passed as a parameter)
    const assetLoader = new ProjectAssetLoader();
    assetLoader.setBasePath({ path: FEATURE_BASE_PATH });

    // Resolve the target element from either domElement or targetId
    let targetElement;
    if (domElement) {
      targetElement = domElement;
      // Ensure the element has an id so the asset loader can inject HTML into it
      if (!targetElement.id) {
        targetElement.id = `black-loader-${Math.random().toString(36).slice(2)}`;
      }
      targetId = targetElement.id;
    } else if (targetId) {
      targetElement = document.getElementById(targetId);
      if (!targetElement) {
        throw new Error(`BlackLoader: Element with id "${targetId}" not found.`);
      }
    } else {
      throw new Error('BlackLoader: Either domElement or targetId must be provided.');
    }

    // Preserve any existing content inside the target element so that
    // the loader overlay appears on top of it instead of replacing it.
    const existingHtml = targetElement.innerHTML;
    targetElement.innerHTML = '';

    // Load required assets in parallel: CSS styles and HTML template
    const cssPromise = assetLoader.loadStyle({ path: 'style.css' });
    const htmlPromise = assetLoader.loadMustacheHtmlToDomElementById({
      targetId,
      pathHtml: 'index.mustache',
    });

    await Promise.all([cssPromise, htmlPromise]);

    // Restore existing content as a sibling of the injected loader.
    if (existingHtml.trim()) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'black-loader-content';
      contentWrapper.innerHTML = existingHtml;
      targetElement.appendChild(contentWrapper);
    }

    // Instantiate view and controller from bundled classes
    const view = new BlackLoaderView({ domElement: targetElement });
    const controller = new BlackLoaderController({ view });

    return controller;
  }
}

export default BlackLoaderBootstrapper;