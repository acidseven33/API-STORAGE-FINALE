import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { Storage } from "@modules/Storage/typeorm/entities/Storage";
import { User } from "@modules/User/typeorm/entities/User";

@Entity("boxes")
export class Box {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @Column()
  name: string;

  @Column("int")
  capacity_total: number;

  @Column("int")
  capacity_used: number;

  @Column()
  location: string;

  @Column()
  status: string;

  @Column()
  storage_id: string;

  @Column()
  user_id: string;

  @ManyToOne(() => Storage, storage => storage.boxes)
  @JoinColumn({
    name: "storage_id",
  })
  storage: Storage;

  @ManyToOne(() => User, user => user.boxes)
  @JoinColumn({
    name: "user_id",
  })
  user: User;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}