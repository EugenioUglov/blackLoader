/**
 * BlackLoaderView handles DOM manipulation for the loader UI.
 * It toggles the 'is-loading' class on a target DOM element so that
 * the loader overlay appears exactly on that element.
 */
class BlackLoaderView {
  /**
   * @param {Object} [options]
   * @param {HTMLElement} [options.domElement] - Target element variant 1. The DOM element the loader is scoped to.
   * @param {string} [options.targetId] - Target element variant 2. ID of the DOM element the loader is scoped to.
   *                                      Used only if domElement is not provided.
   *                                      If both are omitted, falls back to <body> (fullscreen).
   */
  constructor({ domElement, targetId } = {}) {
    this.#domElement = domElement;
    this.#targetId = targetId;
  }

  #domElement
  #targetId

  #getTarget() {
    if (this.#domElement) return this.#domElement;
    if (this.#targetId) return document.getElementById(this.#targetId);
    return document.body;
  }

  /**
   * Starts the loading state on the target element.
   * Shows the loader overlay covering the target element and blocks its interactions.
   */
  startLoading() {
    const target = this.#getTarget();
    if (!target) return;

    // Make the target a positioning context so the absolutely-positioned loader covers it.
    // Setting position: relative on a static element keeps it in flow (no layout shift).
    if (target !== document.body && getComputedStyle(target).position === 'static') {
      target.style.position = 'relative';
    }

    target.classList.add('is-loading');
  }

  /**
   * Stops the loading state on the target element.
   * Hides the loader overlay and restores interactions.
   */
  stopLoading() {
    const target = this.#getTarget();
    if (!target) return;
    target.classList.remove('is-loading');
  }
}

export default BlackLoaderView;