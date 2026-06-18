/**
 * app.js
 * Ponto de entrada da aplicação.
 * Configura o servidor Express, o motor de templates Handlebars,
 * os middlewares e registra todas as rotas.
 */

const express        = require('express');
const path           = require('path');
const methodOverride = require('method-override');
const { engine }     = require('express-handlebars');

// Inicializa o banco de dados ao carregar o módulo
require('./database/db');

// Importa as rotas
const rotasPessoas   = require('./routes/pessoas');
const rotasAcessos   = require('./routes/acessos');
const rotasHistorico = require('./routes/historico');
const RegistroController = require('./controllers/RegistroController');

const app  = express();
const PORT = process.env.PORT || 3000;

// -------------------------------------------------------
// Configuração do motor de templates: Handlebars
// -------------------------------------------------------
app.engine('handlebars', engine({
    defaultLayout: 'main',
    layoutsDir:    path.join(__dirname, 'views', 'layouts'),
    partialsDir:   path.join(__dirname, 'views', 'partials'),

    // Helpers personalizados para uso nas views
    helpers: {
        /**
         * Compara dois valores e renderiza o bloco se forem iguais.
         * Uso: {{#ifEqual valor1 valor2}} ... {{else}} ... {{/ifEqual}}
         */
        ifEqual(a, b, options) {
            // Converte para string para comparação segura
            if (String(a) === String(b)) {
                return options.fn(this);
            }
            return options.inverse(this);
        },

        /**
         * Converte um valor para string.
         * Uso: {{toString valor}}
         */
        toString(value) {
            return String(value);
        }
    }
}));

app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// -------------------------------------------------------
// Middlewares
// -------------------------------------------------------

// Serve arquivos estáticos da pasta public/ (CSS, JS, imagens)
app.use(express.static(path.join(__dirname, 'public')));

// Interpreta corpo de requisições com dados de formulários HTML
app.use(express.urlencoded({ extended: false }));

// Interpreta corpo de requisições JSON (para APIs futuras)
app.use(express.json());

// Permite simular métodos PUT e DELETE via formulários HTML
// usando o campo oculto: <input type="hidden" name="_method" value="PUT">
// ou via query string: action="/rota?_method=DELETE"
app.use(methodOverride('_method'));

// -------------------------------------------------------
// Rotas
// -------------------------------------------------------

// Página inicial: painel de controle
app.get('/', RegistroController.dashboard);

// Rotas de pessoas (/pessoas/...)
app.use('/pessoas', rotasPessoas);

// Rotas de acessos (/acessos/...)
app.use('/acessos', rotasAcessos);

// Rotas de histórico (/historico/...)
app.use('/historico', rotasHistorico);

// -------------------------------------------------------
// Tratamento de rotas não encontradas (404)
// -------------------------------------------------------
app.use((req, res) => {
    res.status(404).render('erro', {
        titulo:   'Página não encontrada',
        mensagem: `A página "${req.path}" não existe.`
    });
});

// -------------------------------------------------------
// Tratamento de erros internos (500)
// -------------------------------------------------------
app.use((err, req, res, next) => {
    console.error('Erro interno:', err);
    res.status(500).render('erro', {
        titulo:   'Erro interno',
        mensagem: 'Ocorreu um erro inesperado no servidor.'
    });
});

// -------------------------------------------------------
// Inicia o servidor
// -------------------------------------------------------
app.listen(PORT, () => {
    console.log(`\n✅ Servidor rodando em http://localhost:${PORT}`);
    console.log(`   Pressione Ctrl+C para encerrar.\n`);
});

module.exports = app;
