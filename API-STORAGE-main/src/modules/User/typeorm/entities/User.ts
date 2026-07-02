import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from "typeorm";

import { Box } from "@modules/Box/typeorm/entities/Box";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column({ unique: true })
  cpf_cnpj: string;

  @Column()
  address: string;

  @Column()
  phone: string;

  @Column({
    type: "date",
  })
  date: Date;

 @OneToMany(() => Box, box => box.user)
 boxes: Box[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}