import { Exclude } from 'class-transformer';
import { IsUUID } from 'class-validator';
import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum USER_ROLE_ENUM {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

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

  @Column({ type: 'enum', enum: USER_ROLE_ENUM, default: USER_ROLE_ENUM.USER })
  role: USER_ROLE_ENUM;

  @CreateDateColumn()
  created_at: Date;
}
