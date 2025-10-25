import express from "express";
import { graphqlHTTP } from "express-graphql";
import schema from "./schema.js";
import './database.js';

const app = express();

// Middleware básico
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} -> ${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ message: "GRAPHQL Empleados" });
});

app.use('/graphql', graphqlHTTP({
  graphiql: true,
  schema: schema
}));

let server = null;

async function startServer(port = process.env.PORT || 3000) {
  try {
    console.log('startServer: iniciando');
    process.on('uncaughtException', (err) => {
      console.error('uncaughtException ->', err && err.stack ? err.stack : err);
    });
    process.on('unhandledRejection', (reason) => {
      console.error('unhandledRejection ->', reason);
    });

    server = app.listen(port, () => {
      console.log(`Servidor corriendo en el puerto ${port}`);
      console.log("🗄️  Modo SAMPLE: usando datos locales (src/sample.js)");
    });

    const shutdown = (signal) => {
      console.log(`\nRecibido ${signal} - cerrando servidor...`);
      if (server) server.close(() => console.log('HTTP server cerrado'));
      process.exit(0);
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));

    return server;
  } catch (err) {
    console.error('Error arrancando el servidor:', err && err.message ? err.message : err);
    throw err;
  }
}

if (require.main === module) {
  startServer().catch(() => process.exit(1));
}

export default startServer;

