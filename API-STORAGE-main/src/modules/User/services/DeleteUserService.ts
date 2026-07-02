import { AppDataSource } from "@shared/typeorm/data-source";
import { User } from "../typeorm/entities/User";
import AppError from "@shared/errors/AppError";

export class DeleteUserService {
  public async execute(id: string): Promise<void> {
    const repository = AppDataSource.getRepository(User);

    const user = await repository.findOne({
      where: {
        id,
      },
    });

    if (!user) {
      throw new AppError("User not found.");
    }

    await repository.remove(user);
  }
}