import express from 'express';
import { EnvVar } from './config/EnvVar';
import router from './routes/routes';


const app = express();

app.use(express.json());
app.use('/', router);

const PORT = EnvVar.SERVER_PORT;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
