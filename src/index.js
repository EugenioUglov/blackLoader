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
   * @param {Object} options - Configuration options.
   * @param {string} options.targetId - The ID of the DOM element where the loader HTML will be injected.
   * @returns {Promise<BlackLoaderController>} A promise that resolves to a BlackLoaderController instance.
   */
  static async create({ targetId }) {
    // Determine base path from the current script location for resolving asset URLs
    const FEATURE_BASE_PATH = document.currentScript
      ? document.currentScript.src.substring(0, document.currentScript.src.lastIndexOf('/') + 1)
      : '';

    // Initialize the asset loader as an internal dependency (not passed as a parameter)
    const assetLoader = new ProjectAssetLoader();
    assetLoader.setBasePath({ path: FEATURE_BASE_PATH });

    // Load required assets in parallel: CSS styles and HTML template
    const cssPromise = assetLoader.loadStyle({ path: 'style.css' });
    const htmlPromise = assetLoader.loadMustacheHtmlToDomElementById({
      targetId,
      pathHtml: 'index.mustache',
    });

    await Promise.all([cssPromise, htmlPromise]);

    // Instantiate view and controller from bundled classes
    const view = new BlackLoaderView();
    const controller = new BlackLoaderController({ view });

    return controller;
  }
}

export default BlackLoaderBootstrapper;