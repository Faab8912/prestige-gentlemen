const bcrypt = require('bcrypt');

// Hash un mot de passe en clair avec bcrypt (salt rounds 10)
async function hashPassword(plainPassword) {
  const saltRounds = 10;
  return await bcrypt.hash(plainPassword, saltRounds);
}

module.exports = { hashPassword };
