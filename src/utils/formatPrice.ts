const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
});

export const formatPrice = (price: number): string => {
  return currencyFormatter.format(price);
};
