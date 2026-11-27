import { createServer } from './server/index.mjs';

const port = Number.parseInt(process.env.PORT || '3000', 10);
const host = process.env.HOST || '0.0.0.0';
const server = createServer();

server.listen(port, host, () => {
  console.log(`Nweriva listening on ${host}:${port}`);
});

const shutdown = () => server.close(() => process.exit(0));
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
