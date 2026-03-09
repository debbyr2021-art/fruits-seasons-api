
import express from 'express';
import seasonController from './controllers/seasonController.js';
import fruitController from './controllers/fruitControllers.js';    

const app = express();
app.use(express.json());
app.use('/seasons', seasonController);
app.use('/fruits', fruitController);

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});