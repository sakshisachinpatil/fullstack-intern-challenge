const { Controller, Post, Req, Res } = require('@nestjs/common');
const { AuthService } = require('./auth.service');

@Controller('auth')
class AuthController {
  constructor(authService) {
    this.authService = authService;
  }

  @Post('login')
  async login(req, res) {
    const { username, password } = req.body;
    const result = await this.authService.validateUser(username, password);
    if (!result) return res.status(401).json({ message: 'Invalid credentials' });

    const token = this.authService.generateToken(result);
    res.json({ token });
  }
}

module.exports = { AuthController };
