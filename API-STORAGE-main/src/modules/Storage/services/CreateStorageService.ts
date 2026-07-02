import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";
import { IStorage } from "./IStorage";

interface IRequest {
  name: string;
  type: string;
  capacity_total: number;
  capacity_used: number;
  location: string;
  status: string;
}

export default class CreateStorageService {
  public async execute({
  name,
  address,
  city,
  description,
  status,
}: IStorage): Promise<Storage> {
  const repository = AppDataSource.getRepository(Storage);

  const storageExists = await repository.findOne({
    where: {
      name,
    },
  });

  if (storageExists) {
    throw new AppError("Storage already exists.");
  }

  const storage = repository.create({
    name,
    address,
    city,
    description,
    status,
  });

  await repository.save(storage);

  return storage;
}
}