const { Controller, Get } = require('@nestjs/common');
const { UsersService } = require('./user.service');

@Controller('users')
class UsersController {
  constructor(usersService) {
    this.usersService = usersService;
  }

  @Get()
  findAll() {
    return this.usersService.findAll();
  }
}

module.exports = { UsersController };
