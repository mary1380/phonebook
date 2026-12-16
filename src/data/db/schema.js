import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const contacts = sqliteTable("contacts", {
  contactId: integer("contactId").primaryKey({ autoIncrement: true }),
  firstName: text("firstName").notNull(),
  lastName: text("lastName"),
  phoneNumber: text("phoneNumber").notNull().unique(),
  alternativePhone: text("alternativePhone"),
  email: text("email"),
  address: text("address"),
  description: text("description"),
});
