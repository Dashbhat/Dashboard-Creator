import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.get(api.readings.latest.path, async (req, res) => {
    const reading = await storage.getLatestReading();
    if (!reading) {
      // Seed if empty on first load attempt
      const newReading = await storage.addReading({
        indoorAqi: 25,
        outdoorAqi: 45,
        indoorTemp: 21,
        outdoorTemp: 23,
        indoorHumidity: 43,
        outdoorHumidity: 65,
        pm25: 4,
        pm10: 5,
        co2: 552,
        tvoc: 121
      });
      return res.json(newReading);
    }
    res.json(reading);
  });

  app.get(api.readings.list.path, async (req, res) => {
    const list = await storage.getAllReadings();
    res.json(list);
  });

  app.post(api.readings.create.path, async (req, res) => {
    try {
      const input = api.readings.create.input.parse(req.body);
      const reading = await storage.addReading(input);
      res.status(201).json(reading);
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Internal server error" });
      }
    }
  });

  return httpServer;
}
