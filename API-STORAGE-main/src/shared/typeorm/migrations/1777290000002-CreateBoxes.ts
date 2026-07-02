import {
  MigrationInterface,
  QueryRunner,
  Table,
  TableForeignKey,
} from "typeorm";

export class CreateBoxes1777290000002 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: "boxes",
        columns: [
          {
            name: "id",
            type: "uuid",
            isPrimary: true,
            generationStrategy: "uuid",
            default: "uuid_generate_v4()",
          },
          {
            name: "name",
            type: "varchar",
          },
          {
            name: "capacity_total",
            type: "integer",
          },
          {
            name: "capacity_used",
            type: "integer",
          },
          {
            name: "location",
            type: "varchar",
          },
          {
            name: "status",
            type: "varchar",
          },
          {
            name: "storage_id",
            type: "uuid",
          },
          {
            name: "user_id",
            type: "uuid",
          },
          {
            name: "created_at",
            type: "timestamp",
            default: "now()",
          },
          {
            name: "updated_at",
            type: "timestamp",
            default: "now()",
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      "boxes",
      new TableForeignKey({
        columnNames: ["storage_id"],
        referencedTableName: "storages",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      }),
    );

    await queryRunner.createForeignKey(
      "boxes",
      new TableForeignKey({
        columnNames: ["user_id"],
        referencedTableName: "users",
        referencedColumnNames: ["id"],
        onDelete: "CASCADE",
        onUpdate: "CASCADE",
      }),
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable("boxes");

    if (table) {
      const storageFK = table.foreignKeys.find(
        fk => fk.columnNames.indexOf("storage_id") !== -1,
      );

      const userFK = table.foreignKeys.find(
        fk => fk.columnNames.indexOf("user_id") !== -1,
      );

      if (storageFK) {
        await queryRunner.dropForeignKey("boxes", storageFK);
      }

      if (userFK) {
        await queryRunner.dropForeignKey("boxes", userFK);
      }
    }

    await queryRunner.dropTable("boxes");
  }
}