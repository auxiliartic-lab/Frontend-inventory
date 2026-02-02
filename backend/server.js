import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

const PORT = 8000;

// Respuestas mock para desarrollo; cambia este archivo y verás los cambios en vivo (nodemon)
app.post('/api/login', (req, res) => {
  res.json({ token: 'mock-token', user: { id: 1, name: 'Dev', email: req.body?.email || 'dev@test.com' } });
});

app.post('/api/logout', (req, res) => res.json({ message: 'ok' }));

app.get('/api/user', (req, res) => {
  res.json({ id: 1, name: 'Dev', email: 'dev@test.com' });
});

const emptyData = (key) => ({ data: [] });
app.get('/api/equipment', (_, res) => res.json(emptyData('equipment')));
app.get('/api/equipment/:id', (req, res) => res.status(404).json({ message: 'Not found' }));
app.post('/api/equipment', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/equipment/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.delete('/api/equipment/:id', (_, res) => res.status(204).send());

app.get('/api/collaborators', (_, res) => res.json(emptyData('collaborators')));
app.post('/api/collaborators', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/collaborators/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.delete('/api/collaborators/:id', (_, res) => res.status(204).send());
app.patch('/api/collaborators/:id/toggle-status', (req, res) => res.json({ id: req.params.id, status: 'active' }));
app.post('/api/collaborators/bulk', (req, res) => res.status(201).json({ imported: (req.body.collaborators || []).length }));

app.get('/api/licenses', (_, res) => res.json(emptyData('licenses')));
app.post('/api/licenses', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/licenses/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.delete('/api/licenses/:id', (_, res) => res.status(204).send());

app.get('/api/maintenance', (_, res) => res.json(emptyData('maintenance')));
app.post('/api/maintenance', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/maintenance/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.patch('/api/maintenance/:id/toggle-delivery', (req, res) => res.json({ id: req.params.id }));

app.get('/api/credentials', (_, res) => res.json(emptyData('credentials')));
app.post('/api/credentials', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/credentials/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.delete('/api/credentials/:id', (_, res) => res.status(204).send());

app.get('/api/users', (_, res) => res.json(emptyData('users')));
app.post('/api/users', (req, res) => res.status(201).json({ id: 1, ...req.body }));
app.put('/api/users/:id', (req, res) => res.json({ id: req.params.id, ...req.body }));
app.delete('/api/users/:id', (_, res) => res.status(204).send());

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend mock escuchando en http://0.0.0.0:${PORT}/api`);
});
