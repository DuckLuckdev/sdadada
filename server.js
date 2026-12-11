const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Configura EJS como template engine
app.set('view engine', 'ejs');
app.set('views', './views');

// Arquivos estáticos (CSS)
app.use(express.static('public'));

// Rotas
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Página Inicial' });
});

app.get('/sobre', (req, res) => {
  res.render('sobre', { titulo: 'Sobre Nós' });
});

app.get('/servicos', (req, res) => {
  const servicos = [
    { nome: 'Desenvolvimento Web', descricao: 'Criação de sites e aplicações web modernas.' },
    { nome: 'Design UI/UX', descricao: 'Interfaces intuitivas e visualmente atraentes.' },
    { nome: 'Consultoria', descricao: 'Orientação especializada para o seu projeto.' },
  ];
  res.render('servicos', { titulo: 'Nossos Serviços', servicos });
});

app.get('/contato', (req, res) => {
  res.render('contato', { titulo: 'Contato' });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
