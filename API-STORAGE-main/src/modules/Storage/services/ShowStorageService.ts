import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";

interface IRequest {
  id: string;
}

export default class ShowStorageService {
  public async execute({ id }: IRequest): Promise<Storage> {
    const storageRepository = AppDataSource.getRepository(Storage);

    const storage = await storageRepository.findOneBy({ id });

    if (!storage) {
      throw new AppError("Storage not found.");
    }

    return storage;
  }
}