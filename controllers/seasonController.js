import express, { Router } from "express";
const router = express.Router();

const seasons = [
  { id: 1, name: "Spring" },
  { id: 2, name: "Summer" },
  { id: 3, name: "Autumn" },
  { id: 4, name: "Winter" },
];

// Get all seasons
router.get("/",(req, res) => {
    try{
        res.status(200).json(seasons);
    }
    catch(error){
        res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get a season by ID
router.get("/:id",(req,res)=>{
    try{
        const season = seasons.find(s=>s.id === Number(req.params.id));
        if(season){ 
            res.status(200).json(season);
        }
        else{
            res.status(404).json({ error: "Season not found" });
        }
    }
    catch(error){
        res.status(500).json({ error: "Internal Server Error" });
    }
});
// Add a new season
router.post("/addSeason",(req,res)=>{
    try{
        const { name } = req.body;
        if(name){
            const newSeason = { id: seasons.length + 1, name };
            seasons.push(newSeason);
            res.status(201).json(newSeason);
        }
        else{
            res.status(400).json({ error: "Name is required" });
        }
    }
    catch(error){
        res.status(500).json({ error: "Internal Server Error" });
    }   
});

export default router;

