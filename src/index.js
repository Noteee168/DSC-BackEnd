import express from 'express';
import router from './routes/course-route.js';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World from Express.js!');
});

app.use(express.json());
app.use('/api',router);

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});