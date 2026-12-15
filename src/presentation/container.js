import { db } from "@/data/db/database";
import { SqliteContactRepository } from "@/data/repositories/SqliteContactRepository";
import { ContactService } from "@/business/services/ContactService";

export const contactService = new ContactService(
  new SqliteContactRepository(db),
);
