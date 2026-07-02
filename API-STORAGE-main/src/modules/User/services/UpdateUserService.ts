import { AppDataSource } from "@shared/typeorm/data-source";
import { User } from "../typeorm/entities/User";
import AppError from "@shared/errors/AppError";

interface IRequest {
  id: string;
  name: string;
  cpf_cnpj: string;
  address: string;
  phone: string;
  date: Date;
}

export class UpdateUserService {
  public async execute({
    id,
    name,
    cpf_cnpj,
    address,
    phone,
    date,
  }: IRequest): Promise<User> {
    const repository = AppDataSource.getRepository(User);

    const user = await repository.findOne({
      where: {
        id,
      },
    });

    if (!user) {
      throw new AppError("User not found.");
    }

    user.name = name;
    user.cpf_cnpj = cpf_cnpj;
    user.address = address;
    user.phone = phone;
    user.date = date;

    await repository.save(user);

    return user;
  }
}