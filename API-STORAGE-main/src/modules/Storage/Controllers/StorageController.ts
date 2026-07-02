import { Request, Response, NextFunction } from "express";
import CreateStorageService from '@modules/Storage/services/CreateStorageService';
import ListStorageService from '@modules/Storage/services/ListStorageService';
import ShowStorageService from '@modules/Storage/services/ShowStorageService';
import UpdateStorageService from '@modules/Storage/services/UpdateStorageService';
import DeleteStorageService from '@modules/Storage/services/DeleteStorageService';


export default class StorageController {
  list(arg0: string, list: any) {
      throw new Error("Method not implemented.");
  }
  public async index(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const service = new ListStorageService();
      const storages = await service.execute();

      return response.status(200).json(storages);
    } catch (err) {
      next(err);
    }
  }

  public async show(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;

      const service = new ShowStorageService();
      const storage = await service.execute({ id });

      return response.status(200).json(storage);
    } catch (err) {
      next(err);
    }
  }

  public async create(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const {
  name,
  address,
  city,
  description,
  status,
} = request.body;

      const service = new CreateStorageService();

      const storage = await service.execute({
  name,
  address,
  city,
  description,
  status,
});

      return response.status(201).json(storage);
    } catch (err) {
      next(err);
    }
  }

  public async update(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;

      const {
  name,
  address,
  city,
  description,
  status,
} = request.body;

      const service = new UpdateStorageService();

      const storage = await service.execute({
  id,
  name,
  address,
  city,
  description,
  status,
});

      return response.status(200).json(storage);
    } catch (err) {
      next(err);
    }
  }

  public async delete(
    request: Request,
    response: Response,
    next: NextFunction,
  ): Promise<Response | void> {
    try {
      const id = request.params.id as string;

      const service = new DeleteStorageService();

      await service.execute({ id });

      return response.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}