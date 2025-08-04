const { Module } = require('@nestjs/common');
const { TypeOrmModule } = require('@nestjs/typeorm');
const { User } = require('./user.entity');
const { UsersService } = require('./user.service');

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  providers: [
    {
      provide: UsersService,
      useFactory: (repo) => new UsersService(repo),
      inject: [User.name + 'Repository']
    }
  ],
  exports: [UsersService]
})
class UsersModule {}

module.exports = { UsersModule };
