import { AppDataSource } from "@shared/typeorm/data-source";
import AppError from "@shared/errors/AppError";

import { Box } from "../typeorm/entities/Box";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";
import { User } from "@modules/User/typeorm/entities/User";

interface IRequest {
  id: string;
  name: string;
  capacity_total: number;
  capacity_used: number;
  location: string;
  status: string;
  storage_id: string;
  user_id: string;
}

export class UpdateBoxService {
  public async execute({
    id,
    name,
    capacity_total,
    capacity_used,
    location,
    status,
    storage_id,
    user_id,
  }: IRequest): Promise<Box> {
    const boxRepository = AppDataSource.getRepository(Box);
    const storageRepository = AppDataSource.getRepository(Storage);
    const userRepository = AppDataSource.getRepository(User);

    const box = await boxRepository.findOne({
      where: {
        id,
      },
    });

    if (!box) {
      throw new AppError("Box not found.");
    }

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

    box.name = name;
    box.capacity_total = capacity_total;
    box.capacity_used = capacity_used;
    box.location = location;
    box.status = status;
    box.storage = storage;
    box.user = user;

    await boxRepository.save(box);

    return box;
}
}