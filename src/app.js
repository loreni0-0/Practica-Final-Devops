const express = require('express');

/**
 * Crea y configura la aplicacion Express.
 * @returns {import('express').Express} Instancia configurada de Express.
 */
function createApp() {
  const app = express();

  app.get('/', (_req, res) => {
    res.status(200).send(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Practica Final DevOps</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      background: #0f172a;
      color: #f8fafc;
    }
    main {
      text-align: center;
      padding: 2rem 3rem;
      border-radius: 1rem;
      background: #1e293b;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
    }
    h1 { margin: 0 0 0.5rem; color: #38bdf8; }
    p { margin: 0; color: #cbd5e1; }
  </style>
</head>
<body>
  <main>
    <h1>Hola Mundo</h1>
    <p>Aplicacion web desplegada con Docker y GitHub Actions.</p>
  </main>
</body>
</html>`);
  });

  app.get('/health', (_req, res) => {
    res.status(200).json({ status: 'ok', message: 'Hola Mundo' });
  });

  return app;
}

module.exports = { createApp };
