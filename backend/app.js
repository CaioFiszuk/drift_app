const express = require('express');
const cors = require("cors");
const app = express();
const tasksRoutes = require('./routes/tasks');

app.use(cors());
app.use(express.json());

app.use('/tasks', tasksRoutes);

app.use((err, req, res, next) => {
   console.log("err:" + err)

  res.status(err.statusCode).send({ message: err.message });
});

app.listen(3000, () => console.log(`Server is running`));