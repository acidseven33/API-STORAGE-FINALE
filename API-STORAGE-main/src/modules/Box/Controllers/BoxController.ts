import { Request, Response } from "express";

import { CreateBoxService } from "../services/CreateBoxService";
import { ListBoxService } from "../services/ListBoxService";
import { ShowBoxService } from "../services/ShowBoxService";
import { UpdateBoxService } from "../services/UpdateBoxService";
import { DeleteBoxService } from "../services/DeleteBoxService";

export class BoxController {
  public async create(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const {
      name,
      capacity_total,
      capacity_used,
      location,
      status,
      storage_id,
      user_id,
    } = request.body;

    const service = new CreateBoxService();

    const box = await service.execute({
      name,
      capacity_total,
      capacity_used,
      location,
      status,
      storage_id,
      user_id,
    });

    return response.json(box);
  }

  public async list(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const service = new ListBoxService();

    const boxes = await service.execute();

    return response.json(boxes);
  }

  public async show(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const service = new ShowBoxService();

    const box = await service.execute(id);

    return response.json(box);
  }

  public async update(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const {
      name,
      capacity_total,
      capacity_used,
      location,
      status,
      storage_id,
      user_id,
    } = request.body;

    const service = new UpdateBoxService();

    const box = await service.execute({
      id,
      name,
      capacity_total,
      capacity_used,
      location,
      status,
      storage_id,
      user_id,
    });

    return response.json(box);
  }

  public async delete(
    request: Request,
    response: Response,
  ): Promise<Response> {
    const id = request.params.id as string;

    const service = new DeleteBoxService();

    await service.execute(id);

    return response.status(204).send();
  }
}