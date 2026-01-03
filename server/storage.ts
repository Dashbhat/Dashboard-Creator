import { readings, type Reading, type InsertReading } from "@shared/schema";
import { db } from "./db";
import { desc } from "drizzle-orm";

export interface IStorage {
  getLatestReading(): Promise<Reading | undefined>;
  addReading(reading: InsertReading): Promise<Reading>;
  getAllReadings(): Promise<Reading[]>;
}

export class DatabaseStorage implements IStorage {
  async getLatestReading(): Promise<Reading | undefined> {
    const [reading] = await db
      .select()
      .from(readings)
      .orderBy(desc(readings.timestamp))
      .limit(1);
    return reading;
  }

  async getAllReadings(): Promise<Reading[]> {
    return await db.select().from(readings).orderBy(desc(readings.timestamp));
  }

  async addReading(insertReading: InsertReading): Promise<Reading> {
    const [reading] = await db
      .insert(readings)
      .values(insertReading)
      .returning();
    return reading;
  }
}

export const storage = new DatabaseStorage();
