const { calculateOrderTotal } = require('./orderCalculator');

describe('calculateOrderTotal', () => {
  test('retourne 0 pour un panier vide', () => {
    expect(calculateOrderTotal([])).toBe(0);
  });

  test('calcule le total pour un article', () => {
    const items = [{ price: 599, quantity: 1 }];
    expect(calculateOrderTotal(items)).toBe(599);
  });

  test('calcule le total pour plusieurs articles', () => {
    const items = [
      { price: 599, quantity: 2 },
      { price: 149, quantity: 3 }
    ];
    expect(calculateOrderTotal(items)).toBe(1645);
  });
});
