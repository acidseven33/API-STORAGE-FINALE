import { AppDataSource } from "@shared/typeorm/data-source";

import { Box } from "../typeorm/entities/Box";

export class ListBoxService {
  public async execute(): Promise<Box[]> {
    const repository = AppDataSource.getRepository(Box);

    const boxes = await repository.find({
      relations: {
        storage: true,
        user: true,
      },
    });

    return boxes;
  }
}