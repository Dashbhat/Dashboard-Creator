import { pgTable, text, serial, integer, real, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const readings = pgTable("readings", {
  id: serial("id").primaryKey(),
  indoorAqi: integer("indoor_aqi").notNull(),
  outdoorAqi: integer("outdoor_aqi").notNull(),
  indoorTemp: real("indoor_temp").notNull(),
  outdoorTemp: real("outdoor_temp").notNull(),
  indoorHumidity: integer("indoor_humidity").notNull(),
  outdoorHumidity: integer("outdoor_humidity").notNull(),
  pm25: real("pm25").notNull(),
  pm10: real("pm10").notNull(),
  co2: integer("co2").notNull(),
  tvoc: integer("tvoc").notNull(),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const insertReadingSchema = createInsertSchema(readings).omit({ 
  id: true, 
  timestamp: true 
});

export type Reading = typeof readings.$inferSelect;
export type InsertReading = z.infer<typeof insertReadingSchema>;
