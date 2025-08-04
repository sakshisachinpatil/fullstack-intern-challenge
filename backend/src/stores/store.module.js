const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');
const { Store } = require('./store.entity');
const { StoreService } = require('./store.service');
const { StoreController } = require('./store.controller');

@Module({
  imports: [TypeOrmModule.forFeature([Store])],
  providers: [StoreService],
  controllers: [StoreController],
})
class StoresModule {}

module.exports = { StoresModule };
