const express = require('express');
const app = express();
const bookRoutes = require('./routes/bookRoutes');

app.use(express.json());
app.use('/', bookRoutes);

app.listen(4000,()=> {
    console.log('Server is running on port 4000');
})