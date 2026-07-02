import { AppDataSource } from "@shared/typeorm/data-source";
import AppError from "@shared/errors/AppError";

import { Box } from "../typeorm/entities/Box";
import { IBox } from "./IBox";

import { Storage } from "@modules/Storage/typeorm/entities/Storage";
import { User } from "@modules/User/typeorm/entities/User";

export class CreateBoxService {
  public async execute({
    name,
    capacity_total,
    capacity_used,
    location,
    status,
    storage_id,
    user_id,
  }: IBox): Promise<Box> {
    const boxRepository = AppDataSource.getRepository(Box);
    const storageRepository = AppDataSource.getRepository(Storage);
    const userRepository = AppDataSource.getRepository(User);

    const storage = await storageRepository.findOne({
      where: {
        id: storage_id,
      },
    });

    if (!storage) {
      throw new AppError("Storage not found.");
    }

    const user = await userRepository.findOne({
      where: {
        id: user_id,
      },
    });

    if (!user) {
      throw new AppError("User not found.");
    }

    if (capacity_used > capacity_total) {
      throw new AppError("Used capacity cannot be greater than total capacity.");
    }

    const box = boxRepository.create({
      name,
      capacity_total,
      capacity_used,
      location,
      status,
      storage,
      user,
    });

    await boxRepository.save(box);

    return box;
  }
}