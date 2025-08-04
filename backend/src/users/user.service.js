const { Injectable } = require('@nestjs/common');

@Injectable()
class UsersService {
  constructor(userRepo) {
    this.userRepo = userRepo;
  }

  async findByUsername(username) {
    return await this.userRepo.findOneBy({ username });
  }

  async create(user) {
    return await this.userRepo.save(user);
  }
}

module.exports = { UsersService };
