const { Entity, PrimaryGeneratedColumn, Column } = require('typeorm');

@Entity()
class User {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar' })
  username;

  @Column({ type: 'varchar' })
  password;
}

module.exports = { User };
