require('dotenv').config();
const config = require('./config');
const express = require('express');
const app = express();
const {logger, morganMiddleware} = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const postRoutes = require('./routes/postRoutes');
const swaggerUi = require('swagger-ui-express');
const yaml = require('js-yaml');
const fs = require('fs');
const path = require('path');
const swaggerDocument = yaml.load(fs.readFileSync(path.join(__dirname, 'docs/openapi.yaml'), 'utf8'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(express.json());
app.use(morganMiddleware);

app.use('/posts', postRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to the Blog API!');
});



app.use(errorHandler);
app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
});