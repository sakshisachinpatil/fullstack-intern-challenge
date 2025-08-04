const { Entity, PrimaryGeneratedColumn, Column } = require('typeorm');

@Entity()
class Rating {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'int' })
  userId;

  @Column({ type: 'int' })
  storeId;

  @Column({ type: 'int' })
  rating;

  @Column({ type: 'text', nullable: true })
  comment;
}

module.exports = { Rating };
