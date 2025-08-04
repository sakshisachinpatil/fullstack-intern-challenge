const { Controller, Post, Get, Req, Res } = require('@nestjs/common');
const { StoreService } = require('./store.service');

@Controller('stores')
class StoreController {
  constructor(storeService) {
    this.storeService = storeService;
  }

  @Post()
  async create(req, res) {
    const store = await this.storeService.create(req.body);
    res.status(201).json(store);
  }

  @Get()
  async findAll(req, res) {
    const stores = await this.storeService.findAll();
    res.json(stores);
  }
}

module.exports = { StoreController };
