/**
 * BlackLoaderController manages the loading state of the loader UI.
 * It delegates show/hide actions to the associated view instance.
 */
class BlackLoaderController {
  /**
   * @param {Object} dependencies - Injected dependencies.
   * @param {BlackLoaderView} dependencies.view - The view instance responsible for DOM updates.
   */
  constructor({ view }) {
    this.#view = view;
  }

  #view

  /**
   * Activates the loading state (shows the loader overlay and blocks interactions).
   */
  startLoading() {
    this.#view.startLoading();
  }

  /**
   * Deactivates the loading state (hides the loader overlay and restores interactions).
   */
  stopLoading() {
    this.#view.stopLoading();
  }
}

export default BlackLoaderController;