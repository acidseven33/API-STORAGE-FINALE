import { AppDataSource } from "@shared/typeorm/data-source";
import { User } from "../typeorm/entities/User";

export class ListUserService {
  public async execute(): Promise<User[]> {
    const repository = AppDataSource.getRepository(User);

    const users = await repository.find({
      relations: {
        boxes: true,
      },
    });

    return users;
  }
}