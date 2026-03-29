import express from 'express';
import cors from 'cors';
import medicoRoutes from './routes/medicoRoutes';
import pacienteRoutes from './routes/pacienteRoutes';
import consultaRoutes from './routes/consultaRoutes';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Clínica API funcionando! 🏥' });
});

app.use('/medicos', medicoRoutes);
app.use('/pacientes', pacienteRoutes);
app.use('/consultas', consultaRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});