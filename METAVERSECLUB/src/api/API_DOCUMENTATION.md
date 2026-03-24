# MetaverseClub API Documentation

## Swagger API Setup

The MetaverseClub API includes comprehensive Swagger/OpenAPI documentation that can be accessed at:

```
http://localhost:3000/api/docs
```

## Available Endpoints

### Health Check
- **GET** `/api/hello` - Verify API is running

### Simulation Control
- **GET** `/api/simulation/info` - Get available simulation models
- **POST** `/api/simulation/launch` - Launch a GAMA experiment
- **GET** `/api/simulation/status` - Get current simulation status
- **POST** `/api/simulation/stop` - Stop running experiment
- **POST** `/api/simulation/pause` - Pause experiment
- **POST** `/api/simulation/resume` - Resume paused experiment

### Player Management
- **GET** `/api/players` - List all connected players
- **GET** `/api/players/{playerId}` - Get player details
- **POST** `/api/players/{playerId}/remove` - Disconnect player

### GAMA Expression
- **POST** `/api/expression` - Send GAMA expression to simulation

## Running the API

```bash
npm run dev
```

The server will start on `http://localhost:3000` with Swagger UI at `http://localhost:3000/api/docs`

## Configuration

API settings can be configured via `.env` file:
- `PORT` - API server port (default: 3000)
- `GAMA_IP_ADDRESS` - GAMA server IP address
- `GAMA_WS_PORT` - GAMA WebSocket port
- `HEADSET_WS_PORT` - Metaquest WebSocket port

## API Features

✅ RESTful endpoints for Gama simulation control  
✅ Player connection management  
✅ Expression/command execution  
✅ Real-time status updates  
✅ Comprehensive Swagger documentation  
✅ Type definitions included  

## Testing

Open Swagger UI and use the "Try it out" feature to test endpoints directly from the browser.
