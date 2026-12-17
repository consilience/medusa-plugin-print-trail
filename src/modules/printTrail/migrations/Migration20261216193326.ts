import { Migration } from "@medusajs/framework/mikro-orm/migrations";

export class Migration20261216193326 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`alter table if exists "print_trail_order" add column if not exists "phone_withheld" boolean not null default false;`);
  }

  override async down(): Promise<void> {
    this.addSql(`alter table if exists "print_trail_order" drop column if exists "phone_withheld";`);
  }

}
