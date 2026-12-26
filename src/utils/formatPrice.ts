const currencyFormatter = new Intl.NumberFormat("en-IE", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 0,
});

export const formatPrice = (price: number): string => {
  return currencyFormatter.format(price);
};
