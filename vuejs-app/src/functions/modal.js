import { Modal } from "bootstrap";

/**
 * Show a Bootstrap 5 modal by selector or DOM element.
 */
export function showBsModal(selectorOrEl) {
    const el =
        typeof selectorOrEl === "string"
            ? document.querySelector(selectorOrEl)
            : selectorOrEl;
    if (el) {
        Modal.getOrCreateInstance(el).show();
    }
}

/**
 * Hide a Bootstrap 5 modal by selector or DOM element.
 */
export function hideBsModal(selectorOrEl) {
    const el =
        typeof selectorOrEl === "string"
            ? document.querySelector(selectorOrEl)
            : selectorOrEl;
    if (el) {
        Modal.getOrCreateInstance(el).hide();
    }
}
