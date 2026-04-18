// Utility helpers (you can add common functions here later)

// Example:
export const formatCurrency = (amount) => {
  return `₹${amount.toLocaleString()}`;
};

export const calculateTotal = (base, vhcCost, packages, discount = 1000) => {
  const pkgTotal = packages.reduce((sum, p) => sum + p.price, 0);
  return base + vhcCost + pkgTotal - discount;
};