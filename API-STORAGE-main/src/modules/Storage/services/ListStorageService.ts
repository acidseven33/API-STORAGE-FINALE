import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";

export default class ListStorageService {
  public async execute(): Promise<Storage[]> {
    const storageRepository = AppDataSource.getRepository(Storage);

    return await storageRepository.find();
  }
}