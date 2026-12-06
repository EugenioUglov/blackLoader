import BlackLoaderBootstrapper from '../dist/black-loader.esm.js';

(async () => {
    // Pass the DOM element directly instead of targetId
    const domElem = document.getElementById('btn');

    const controller = await BlackLoaderBootstrapper.create({
        domElement: document.body,
    });

    const btn = document.getElementById('btn');
    btn.addEventListener('click', () => {
        // Show the loader exactly on the passed element
        controller.startLoading();

        // SIMULATED REQUEST (for testing): remove loader after 3 seconds.
        // In real code call this method in your Promise resolve or AJAX callback.
        setTimeout(() => {
            controller.stopLoading();
        }, 3000);
    });
})();