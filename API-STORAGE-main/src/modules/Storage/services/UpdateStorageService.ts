import AppError from "@shared/errors/AppError";
import { AppDataSource } from "@shared/typeorm/data-source";
import { Storage } from "@modules/Storage/typeorm/entities/Storage";

interface IRequest {
  id: string;
  name: string;
  address: string;
  city: string;
  description: string;
  status: string;
}

export default class UpdateStorageService {
  public async execute({
  id,
  name,
  address,
  city,
  description,
  status,
}: IRequest): Promise<Storage> {
  const repository = AppDataSource.getRepository(Storage);

  const storage = await repository.findOne({
    where: {
      id,
    },
  });

  if (!storage) {
    throw new AppError("Storage not found.");
  }

  storage.name = name;
  storage.address = address;
  storage.city = city;
  storage.description = description;
  storage.status = status;

  await repository.save(storage);

  return storage;
}
}