import { Request, Response } from "express";
import { City } from "../../src/types/city";

let cities: City[] = [
  { id: 1, name: "New York", country: "USA", population: 8336000 },
  { id: 2, name: "London", country: "UK", population: 9002000 },
  { id: 3, name: "Tokyo", country: "Japan", population: 13960000 },
];

let nextId = 4;

export const cityController = {
  getAllCities: (req: Request, res: Response): void => {
    res.json(cities);
  },

  getCityById: (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    const city = cities.find((c) => c.id === id);

    if (!city) {
      res.status(404).json({ message: "City not found" });
      return;
    }

    res.json(city);
  },

  createCity: (req: Request, res: Response): void => {
    const { name, country, population } = req.body;

    if (!name || !country || !population) {
      res
        .status(400)
        .json({ message: "Name, country, and population are required" });
      return;
    }

    const newCity: City = {
      id: nextId++,
      name,
      country,
      population: parseInt(population),
    };

    cities.push(newCity);
    res.status(201).json(newCity);
  },

  updateCity: (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    const cityIndex = cities.findIndex((c) => c.id === id);

    if (cityIndex === -1) {
      res.status(404).json({ message: "City not found" });
      return;
    }

    const { name, country, population } = req.body;

    cities[cityIndex] = {
      ...cities[cityIndex],
      ...(name && { name }),
      ...(country && { country }),
      ...(population && { population: parseInt(population) }),
    };

    res.json(cities[cityIndex]);
  },

  deleteCity: (req: Request, res: Response): void => {
    const id = parseInt(req.params.id);
    const cityIndex = cities.findIndex((c) => c.id === id);

    if (cityIndex === -1) {
      res.status(404).json({ message: "City not found" });
      return;
    }

    const deletedCity = cities.splice(cityIndex, 1)[0];
    res.json({ message: "City deleted successfully", city: deletedCity });
  },
};
