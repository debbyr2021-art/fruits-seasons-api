import express from "express";
import Joi from "joi";
const router = express.Router();

const fruits = [
  { id: 1, name: "Apple", season: "Autumn", color: "Red", price: 1.5 },
  { id: 2, name: "Banana", season: "Summer", color: "Yellow", price: 0.8 },
  { id: 3, name: "Orange", season: "Winter", color: "Orange", price: 2.0 },
];

const fruitSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  season: Joi.string().valid("Spring", "Summer", "Autumn", "Winter").required(),
  color: Joi.string().min(2).max(100).required(),
  price: Joi.number().min(0).required(),
});

// Get all fruits
router.get("/", (req, res) => {
  try {
    res.status(200).json(fruits);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Get a fruit by ID
router.get("/:id", (req, res) => {
  try {
    const fruit = fruits.find((f) => f.id === Number(req.params.id));
    if (fruit) {
      res.status(200).json(fruit);
    } else {
      res.status(404).json({ error: "Fruit not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
// Add a new fruit
router.post("/addFruit", (req, res) => {
  try {
    const { error, value } = fruitSchema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }
    const { name, season, color, price } = value;
    const newFruit = { id: fruits.length + 1, name, season, color, price };
    fruits.push(newFruit);
    res.status(201).json(newFruit);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
// Delete a fruit by ID
router.delete("/:id", (req, res) => {
  try {
    const fruitIndex = fruits.findIndex((f) => f.id === Number(req.params.id));
    if (fruitIndex !== -1) {
      const deleteFruite = fruits.splice(fruitIndex, 1);
      res.status(200).json(deleteFruite[0]);
    } else {
      res.status(404).json({ error: "Fruit not found" });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
// Get fruits by season
router.get("/getBySeason/:season", (req, res) => {
  try {
    const validSeasons = ["spring", "summer", "autumn", "winter"];
    if (!validSeasons.includes(req.params.season.toLowerCase())) {
      return res.status(400).json({ error: "Invalid season" });
    }
    const seasonFruits = fruits.filter(
      (f) => f.season.toLowerCase() === req.params.season.toLowerCase(),
    );
    if (seasonFruits.length > 0) {
      res.status(200).json(seasonFruits);
    } else {
      res.status(404).json({ error: "No fruits found for this season" });
    }
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});
export default router;
