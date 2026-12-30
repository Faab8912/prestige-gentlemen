const bcrypt = require('bcrypt');
const { hashPassword } = require('./passwordHasher');

describe('hashPassword', () => {
  test('produit un hash different du mot de passe original', async () => {
    const password = 'MonMotDePasse123';
    const hash = await hashPassword(password);
    expect(hash).not.toBe(password);
  });

  test('produit un hash verifiable avec bcrypt.compare', async () => {
    const password = 'MonMotDePasse123';
    const hash = await hashPassword(password);
    const isValid = await bcrypt.compare(password, hash);
    expect(isValid).toBe(true);
  });
});
