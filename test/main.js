import BlackLoaderBootstrapper from '../dist/black-loader.esm.js';

(async () => {
    const controller = await BlackLoaderBootstrapper.create({
        targetId: 'blackLoader',
    });

    document.body.addEventListener('click', (event) => {
        // Check if the click was on an interactive element
        const target = event.target.closest('button, a');

        if (target) {
            // Enable loader and block interactions
            controller.startLoading();

            // SIMULATED REQUEST (for testing): remove loader after 3 seconds.
            // In real code call this method in your Promise resolve or AJAX callback.
            setTimeout(() => {
                controller.stopLoading();
            }, 3000);
        }
    });
})();