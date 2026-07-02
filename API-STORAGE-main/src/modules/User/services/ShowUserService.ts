import { AppDataSource } from "@shared/typeorm/data-source";
import { User } from "../typeorm/entities/User";
import AppError from "@shared/errors/AppError";

export class ShowUserService {
  public async execute(id: string): Promise<User> {
    const repository = AppDataSource.getRepository(User);

    const user = await repository.findOne({
      where: {
        id,
      },
      relations: {
        boxes: true,
      },
    });

    if (!user) {
      throw new AppError("User not found.");
    }

    return user;
  }
}