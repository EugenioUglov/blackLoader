class BlackLoaderView {
    startLoading() {
        // Enable loader and block interactions
        document.body.classList.add('is-loading');
    }

    stopLoading() {
        document.body.classList.remove('is-loading');
    }
}