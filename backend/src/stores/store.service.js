const { Injectable } = require('@nestjs/common');
const { InjectRepository } = require('@nestjs/typeorm');
const { Store } = require('./store.entity');

@Injectable()
class StoreService {
  constructor(@InjectRepository(Store) storeRepo) {
    this.storeRepo = storeRepo;
  }

  async create(storeDto) {
    const newStore = this.storeRepo.create(storeDto);
    return this.storeRepo.save(newStore);
  }

  async findAll() {
    return this.storeRepo.find({ relations: ['ratings'] });
  }
}

module.exports = { StoreService };
