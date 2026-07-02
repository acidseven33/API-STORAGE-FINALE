import { AppDataSource } from "@shared/typeorm/data-source";
import AppError from "@shared/errors/AppError";

import { Box } from "../typeorm/entities/Box";

export class ShowBoxService {
  public async execute(id: string): Promise<Box> {
    const repository = AppDataSource.getRepository(Box);

    const box = await repository.findOne({
      where: {
        id,
      },
      relations: {
        storage: true,
        user: true,
      },
    });

    if (!box) {
      throw new AppError("Box not found.");
    }

    return box;
  }
}