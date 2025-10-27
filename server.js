const express = require('express');
const os = require('os');
const app = express();
const PORT = 3000;
app.get('/', (req, res) => {
  res.send('<h1>Bienvenue sur mon app Node.js !</h1>');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.get('/api/info', (req, res) => {
  res.json({
    message: 'Je tourne dans un conteneur Docker',
    hostname: os.hostname() 
  });
});
app.get('/api/time', (req, res) => {
  res.json({ heure: new Date().toISOString() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Serveur Node.js démarré et à l'écoute sur le port ${PORT}`);
});