const express = require ('express');
const cors = require ('cors');
const dotenv = require ('dotenv');
const templateRoutes = require('./routes/templateRoutes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend/public'));

// Rotas
app.use('/api/templates', templateRoutes);

app.get('/', (req, res) => {
    res.sendFile('index.html', { root: '../frontend/public' });
});


app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Acesse: http://localhost:${PORT}`);
});