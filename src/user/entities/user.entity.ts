import { Exclude } from 'class-transformer';
import { IsUUID } from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn('uuid')
  @IsUUID()
  id: string;

  @Column('varchar')
  fullname: string;

  @Column('varchar', { unique: true })
  email: string;

  @Exclude()
  @Column('varchar')
  password: string;

  @CreateDateColumn()
  created_at: Date;
}
