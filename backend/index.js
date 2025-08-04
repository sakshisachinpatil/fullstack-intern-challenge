const express = require('express');
const cors = require('cors');
require('reflect-metadata');
const { DataSource } = require('typeorm');
const { User } = require('./src/users/user.entity');
const { Store } = require('./src/stores/store.entity');
const { Rating } = require('./src/ratings/rating.entity');

const app = express();

app.use(cors());
app.use(express.json());

const AppDataSource = new DataSource({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root',
  password: 'root123',
  database: 'store_rating_app',
  synchronize: true,
  entities: [User, Store, Rating],
});

AppDataSource.initialize().then(() => {
  console.log('Connected to DB');

  app.post('/auth/register', async (req, res) => {
    try {
      const { name, email, password, address } = req.body;
      const userRepo = AppDataSource.getRepository(User);

      const existing = await userRepo.findOne({ where: { email } });
      if (existing) {
        return res.status(400).json({ success: false, message: 'User already exists' });
      }

      const newUser = userRepo.create({ name, email, password, address });
      await userRepo.save(newUser);
      res.status(201).json({ success: true, user: newUser });
    } catch (err) {
      console.error(err);
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });

  app.listen(5000, () => console.log('Backend running at http://localhost:5000'));
});
