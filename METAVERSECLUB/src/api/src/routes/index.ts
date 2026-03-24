// @ts-nocheck
import express from 'express';

const router = express?.Router?.() || { get: () => {}, post: () => {}, use: () => {} };

// Health check
router.get('/hello', (req, res) => {
  res.json({ message: 'Hello from MetaverseClub API' });
});

// Simulation endpoints
router.get('/simulation/info', (req, res) => {
  res.json({ 
    models: [],
    message: 'Simulation info endpoint'
  });
});

router.post('/simulation/launch', (req, res) => {
  res.json({ 
    experimentId: 'exp-001',
    status: 'RUNNING'
  });
});

router.get('/simulation/status', (req, res) => {
  res.json({
    connected: false,
    experimentState: 'NONE',
    loading: false,
    error: null
  });
});

router.post('/simulation/stop', (req, res) => {
  res.json({ message: 'Experiment stopped' });
});

router.post('/simulation/pause', (req, res) => {
  res.json({ message: 'Experiment paused' });
});

router.post('/simulation/resume', (req, res) => {
  res.json({ message: 'Experiment resumed' });
});

// Player endpoints
router.get('/players', (req, res) => {
  res.json({});
});

router.get('/players/:playerId', (req, res) => {
  res.json({
    id: req.params.playerId,
    connected: false,
    inGame: false,
    connectionTime: new Date().toISOString()
  });
});

router.post('/players/:playerId/remove', (req, res) => {
  res.json({ message: `Player ${req.params.playerId} removed` });
});

// Expression endpoint
router.post('/expression', (req, res) => {
  const { playerId, expression } = req.body;
  res.json({ 
    playerId,
    expression,
    message: 'Expression sent successfully'
  });
});

export default router;
