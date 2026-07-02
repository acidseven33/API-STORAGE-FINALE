import { AppDataSource } from "@shared/typeorm/data-source";
import AppError from "@shared/errors/AppError";

import { Box } from "../typeorm/entities/Box";

export class DeleteBoxService {
  public async execute(id: string): Promise<void> {
    const repository = AppDataSource.getRepository(Box);

    const box = await repository.findOne({
      where: {
        id,
      },
    });

    if (!box) {
      throw new AppError("Box not found.");
    }

    await repository.remove(box);
  }
}