import { db } from "@/data/db/database";
import { OrmContactRepository } from "@/data/repositories/OrmContactRepository";
import { ContactService } from "@/business/services/ContactService";

export const contactService = new ContactService(new OrmContactRepository(db));
