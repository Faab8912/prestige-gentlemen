const { isValidEmail } = require('./validators');

describe('isValidEmail', () => {
  test('retourne true pour un email valide', () => {
    expect(isValidEmail('fabrice.manho@example.com')).toBe(true);
  });

  test('retourne false pour un email sans @', () => {
    expect(isValidEmail('fabrice.example.com')).toBe(false);
  });

  test('retourne false pour un email avec caracteres interdits', () => {
    expect(isValidEmail('fabrice manho@example.com')).toBe(false);
  });
});
