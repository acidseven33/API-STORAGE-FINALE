import { Request, Response } from "express";

import { CreateUserService } from "../services/CreateUserService";
import { ListUserService } from "../services/ListUserService";
import { ShowUserService } from "../services/ShowUserService";
import { UpdateUserService } from "../services/UpdateUserService";
import { DeleteUserService } from "../services/DeleteUserService";

export class UserController {
  public async create(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const { name, cpf_cnpj, address, phone, date } = request.body;

    const service = new CreateUserService();

    const user = await service.execute({
      name,
      cpf_cnpj,
      address,
      phone,
      date,
    });

    return response.json(user);
  }

  public async list(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const service = new ListUserService();

    const users = await service.execute();

    return response.json(users);
  }

  public async show(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const service = new ShowUserService();

    const user = await service.execute(id);

    return response.json(user);
  }

  public async update(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const { name, cpf_cnpj, address, phone, date } = request.body;

    const service = new UpdateUserService();

    const user = await service.execute({
      id,
      name,
      cpf_cnpj,
      address,
      phone,
      date,
    });

    return response.json(user);
  }

  public async delete(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const service = new DeleteUserService();

    await service.execute(id);

    return response.status(204).send();
  }
}