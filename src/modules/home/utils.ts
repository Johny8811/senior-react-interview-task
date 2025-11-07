import { type Product } from "../../queries/productQueries";

export const getProductsCount = (products: Product[]) =>
  products.reduce(
    (acc, product) => {
      return {
        active: product.active ? acc.active + 1 : acc.active,
        inactive: !product.active ? acc.active + 1 : acc.active,
      };
    },
    { active: 0, inactive: 0 },
  );
