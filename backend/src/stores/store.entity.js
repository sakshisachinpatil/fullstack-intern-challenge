const { Entity, PrimaryGeneratedColumn, Column, OneToMany } = require('typeorm');
const { Rating } = require('../ratings/rating.entity');

@Entity()
class Store {
  @PrimaryGeneratedColumn()
  id;

  @Column()
  name;

  @Column()
  location;

  @Column()
  ownerId;

  @OneToMany(() => Rating, (rating) => rating.store)
  ratings;
}

module.exports = { Store };
