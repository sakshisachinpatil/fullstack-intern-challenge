const { Module } = require('@nestjs/common');
const { AuthService } = require('./auth.service');
const { AuthController } = require('./auth.controller');

const { UsersModule } = require('../users/user.module'); // ✅ Import UsersModule

@Module({
  imports: [UsersModule], // ✅ Add UsersModule here
  controllers: [AuthController],
  providers: [AuthService],
})
class AuthModule {}

module.exports = { AuthModule };
