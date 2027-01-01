# Infrangible Catalog Product Qty Steps Hyvä

Replaces the quantity field with a drop-down of fixed quantities, for example 1, 5 and 10, in stores with a Hyvä theme,
like [Catalog Product Qty Steps](https://www.infrangible.dev/modules/catalog-product-qty-steps) in Luma.

## Features

- Drop-down on the product page, also for configurable products and bundles, and for each item on the cart page.
- A quantity in the cart that is not one of the steps is added to the drop-down. It only changes if the customer selects
  another one.
- Prices that depend on the quantity, for example tier prices, follow the selection.

## How it works

- The module replaces none of the templates of Hyvä: a script puts the drop-down in front of the quantity field, which
  stays in the page as a hidden field. It works with the CSP version of the theme, too.
- The mini cart of Hyvä has no quantity field, so there is no drop-down.

## Configuration

The module has no settings of its own, it uses the ones of the base module: Stores > Configuration > Infrangible
Solutions > Catalog Product Quantity Steps.

## Requirements

- Magento Open Source or Adobe Commerce 2.4.6 or newer
- PHP 8.1 or newer
- Hyvä Theme 1.3.11 or newer
- `infrangible/m2-catalog-product-qty-steps` 2.0

## Installation

```bash
composer require infrangible/m2-catalog-product-qty-steps-hyva
bin/magento module:enable Infrangible_CatalogProductQtyStepsHyva
bin/magento setup:upgrade
```

In production mode, also run `bin/magento setup:di:compile` and `bin/magento setup:static-content:deploy`.

Generate the styles of the Hyvä theme again afterwards (`bin/magento hyva:config:generate`, then `npm run build` in the
folder `web/tailwind` of the theme).

## License

Infrangible Catalog Product Qty Steps Hyvä is licensed under the MIT License - see the LICENSE file for details.
