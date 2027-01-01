/**
 * @author      Andreas Knollmann
 * @copyright   Copyright (c) 2014-2026 Softwareentwicklung Andreas Knollmann
 * @license     http://www.opensource.org/licenses/mit-license.php MIT
 */
/**
 * Replaces the quantity fields of the product and cart page with drop-downs of fixed quantities.
 *
 * The fields stay in the page as hidden fields with the selected quantity, so the components of Hyvä and the forms work
 * as before.
 */
(function () {
    'use strict';

    /**
     * Selects a quantity. One that is not one of the steps, for example of an older cart, is added to the drop-down, so
     * it only changes if the visitor selects another one.
     *
     * @param {HTMLSelectElement} select
     * @param {Number} qty
     */
    function selectQty(select, qty) {
        const options = Array.from(select.options);

        if (!(qty > 0)) {
            return;
        }

        if (!options.some((option) => Number(option.value) === qty)) {
            select.add(
                new Option(String(qty), String(qty)),
                options.find((option) => Number(option.value) > qty) || null
            );
        }

        select.value = String(qty);
    }

    /**
     * Gives the selected quantity to the field and reports it like an input of the visitor.
     *
     * @param {HTMLSelectElement} select
     * @param {HTMLInputElement} field
     */
    function updateField(select, field) {
        if (field.value !== select.value) {
            field.value = select.value;
            field.dispatchEvent(new Event('input', { bubbles: true }));
            field.dispatchEvent(new Event('change', { bubbles: true }));
        }
    }

    /**
     * Replaces a quantity field with a drop-down.
     *
     * @param {HTMLInputElement} field
     * @param {DOMStringMap} settings
     */
    function replaceField(field, settings) {
        const select = document.createElement('select');

        JSON.parse(settings.qtySteps).forEach(function (step) {
            select.add(new Option(String(step), String(step)));
        });

        select.className = 'form-select qty-steps';
        select.setAttribute('aria-label', settings.label);
        selectQty(select, Number(field.value));
        select.addEventListener('change', () => updateField(select, field));

        // the browser does not check hidden fields, it could not show a message at them
        field.type = 'hidden';
        field.before(select);
        updateField(select, field);

        if (settings.productId) {
            // Hyvä sets the quantity later when an item of the cart is edited
            window.addEventListener('update-qty-' + settings.productId, function (event) {
                selectQty(select, Number(event.detail));
            });
        }
    }

    /**
     * Replaces all quantity fields of the page that have steps and no drop-down yet.
     */
    function replaceFields() {
        document.querySelectorAll('[data-qty-steps]').forEach(function (element) {
            const settings = element.dataset;

            document.querySelectorAll('input[name="' + settings.field + '"]').forEach(function (field) {
                if (field.type !== 'hidden' && (!settings.form || field.form && field.form.id === settings.form)) {
                    replaceField(field, settings);
                }
            });
        });
    }

    replaceFields();

    // Hyvä replaces the content of the cart page after each change and triggers this event
    window.addEventListener('reload-customer-section-data', replaceFields);
}());
