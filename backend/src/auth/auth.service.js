const { Injectable } = require('@nestjs/common');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

@Injectable()
class AuthService {
  constructor(usersService) {
    this.usersService = usersService;
  }

  async validateUser(username, password) {
    const user = await this.usersService.findByUsername(username);
    if (user && await bcrypt.compare(password, user.password)) {
      return user;
    }
    return null;
  }

  generateToken(user) {
    return jwt.sign({ username: user.username, id: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  }
}

module.exports = { AuthService };
