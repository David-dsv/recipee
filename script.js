/* ============================================
   Coooook — Recalcul dynamique des portions
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
    const selector = document.querySelector('.portions-selector');
    if (!selector) return;

    const defaultPortions = parseInt(selector.dataset.defaultPortions, 10);
    const countDisplay = selector.querySelector('.portions-selector__count');
    const btnMinus = selector.querySelector('.portions-selector__btn--minus');
    const btnPlus = selector.querySelector('.portions-selector__btn--plus');
    const ingredients = document.querySelectorAll('.ingredient[data-base-quantity]');

    let currentPortions = defaultPortions;

    function formatQuantity(value, unit) {
        if (value === 0) return '0';

        // Pour les oeufs et unités entières, arrondir au quart
        if (unit === 'unité' || unit === 'unités' || unit === '') {
            if (value % 1 === 0) return value.toString();
            const quarters = Math.round(value * 4) / 4;
            if (quarters % 1 === 0) return quarters.toString();
            const whole = Math.floor(quarters);
            const frac = quarters - whole;
            let fracStr = '';
            if (Math.abs(frac - 0.25) < 0.01) fracStr = '¼';
            else if (Math.abs(frac - 0.5) < 0.01) fracStr = '½';
            else if (Math.abs(frac - 0.75) < 0.01) fracStr = '¾';
            else fracStr = frac.toFixed(1);
            return whole > 0 ? whole + ' ' + fracStr : fracStr;
        }

        // Pour les grammes et ml >= 10, arrondir à l'entier
        if ((unit === 'g' || unit === 'ml') && value >= 10) {
            return Math.round(value).toString();
        }

        // Pour les petites quantités, 1 décimale
        if (value < 10) {
            const rounded = Math.round(value * 10) / 10;
            return rounded % 1 === 0 ? rounded.toString() : rounded.toFixed(1);
        }

        return Math.round(value).toString();
    }

    function updateQuantities() {
        const ratio = currentPortions / defaultPortions;

        ingredients.forEach(function (el) {
            const baseQty = parseFloat(el.dataset.baseQuantity);
            const unit = el.dataset.unit || '';
            const newQty = baseQty * ratio;

            const qtySpan = el.querySelector('.ingredient__quantity');
            if (qtySpan) {
                qtySpan.textContent = formatQuantity(newQty, unit);
            }
        });

        countDisplay.textContent = currentPortions;
    }

    btnMinus.addEventListener('click', function () {
        if (currentPortions > 1) {
            currentPortions--;
            updateQuantities();
        }
    });

    btnPlus.addEventListener('click', function () {
        if (currentPortions < 50) {
            currentPortions++;
            updateQuantities();
        }
    });
});
