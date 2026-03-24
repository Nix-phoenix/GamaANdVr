// @ts-nocheck
import express from 'express';
import routes from './routes';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';

const __dirname = path.resolve('.');

let swaggerDocument = {};

try {
  swaggerDocument = YAML.load(path.join(__dirname, 'src/swagger.yaml'));
} catch (error) {
  console.error('Failed to load Swagger file:', error);
  swaggerDocument = {
    openapi: '3.0.1',
    info: { title: 'MetaverseClub API', version: '1.0.0' },
    paths: {}
  };
}

const app = express();
app.use(express.json());

// API routes
app.use('/api', routes);

// Swagger UI
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`\n🚀 MetaverseClub API listening on http://localhost:${port}`);
  console.log(`📚 Swagger UI available at http://localhost:${port}/api/docs\n`);
});
