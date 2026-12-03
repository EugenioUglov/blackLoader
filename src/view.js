/**
 * BlackLoaderView handles DOM manipulation for the loader UI.
 * It toggles the 'is-loading' class on the <body> element to show/hide the loader.
 */
class BlackLoaderView {
  /**
   * Starts the loading state by adding the 'is-loading' class to the body.
   * This displays the loader overlay and disables pointer events on the page.
   */
  startLoading() {
    document.body.classList.add('is-loading');
  }

  /**
   * Stops the loading state by removing the 'is-loading' class from the body.
   * This hides the loader overlay and re-enables pointer events on the page.
   */
  stopLoading() {
    document.body.classList.remove('is-loading');
  }
}

export default BlackLoaderView;