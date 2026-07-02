import "reflect-metadata";
import path from "path";
import { DataSource } from "typeorm";

import { Storage } from "@modules/Storage/typeorm/entities/Storage";
import { User } from "@modules/User/typeorm/entities/User";
import { Box } from "@modules/Box/typeorm/entities/Box";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5433,
  username: "postgres",
  password: "postgres",
  database: "storage",

  synchronize: false,
  logging: true,

  entities: [
    Storage,
    User,
    Box,
  ],

  migrations: [
    path.join(__dirname, "migrations", "*.ts"),
  ],
});