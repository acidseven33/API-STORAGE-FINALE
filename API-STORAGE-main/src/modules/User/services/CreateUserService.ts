import { AppDataSource } from "@shared/typeorm/data-source";
import { User } from "../typeorm/entities/User";
import { IUser } from "./IUser";
import AppError from "@shared/errors/AppError";

export class CreateUserService {
  public async execute({
    name,
    cpf_cnpj,
    address,
    phone,
    date,
  }: IUser): Promise<User> {
    const repository = AppDataSource.getRepository(User);

    const userExists = await repository.findOne({
      where: {
        cpf_cnpj,
      },
    });

    if (userExists) {
      throw new AppError("CPF/CNPJ already exists.");
    }

    const user = repository.create({
      name,
      cpf_cnpj,
      address,
      phone,
      date,
    });

    await repository.save(user);

    return user;
  }
}