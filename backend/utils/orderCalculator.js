// Calcule le total d'une commande a partir d'un tableau d'articles
function calculateOrderTotal(items) {
  if (!Array.isArray(items) || items.length === 0) return 0;
  return items.reduce((total, item) => {
    return total + (item.price * item.quantity);
  }, 0);
}

module.exports = { calculateOrderTotal };
