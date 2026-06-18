# Sistema de Controle de Portaria

Um sistema web monolítico simples e funcional para registrar a entrada e saída de pessoas em uma portaria. Desenvolvido com foco na clareza do código, arquitetura MVC e sem o uso de frameworks complexos no frontend.

## 📋 Descrição do Projeto

Este projeto substitui o controle manual de portaria por um sistema web. Ele permite cadastrar pessoas (com nome e documento), registrar suas entradas e saídas, e consultar o histórico completo de acessos. O sistema implementa regras de negócio importantes, como impedir que uma pessoa saia sem ter entrado, ou que entre duas vezes seguidas.

## 🛠️ Tecnologias Usadas

*   **Backend:** Node.js com Express
*   **Banco de Dados:** SQLite (via `better-sqlite3`)
*   **Frontend:** HTML5, CSS3 e JavaScript puro (Vanilla JS)
*   **Template Engine:** Handlebars (`express-handlebars`)
*   **Arquitetura:** MVC (Models, Views, Controllers)

## ⚙️ Como Instalar

1.  Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.
2.  Clone ou baixe este repositório.
3.  Abra o terminal na pasta do projeto e instale as dependências:

```bash
npm install
```

## 🚀 Como Rodar o Sistema

Para iniciar o servidor, execute o seguinte comando na raiz do projeto:

```bash
npm start
```

O servidor será iniciado na porta 3000. Abra o seu navegador e acesse:
**http://localhost:3000**

## 🗄️ Como Criar o Banco de Dados

O banco de dados SQLite é **criado automaticamente** na primeira vez que você roda o sistema. 

O script SQL completo com a criação das tabelas e relacionamentos está localizado em `database/schema.sql`. O arquivo do banco de dados será gerado em `database/portaria.db`.

### Estrutura do Banco de Dados (Resumo)

*   **Tabela `pessoas`**: Armazena os dados de cadastro (id, nome, documento, tipo_doc, criado_em).
*   **Tabela `registros`**: Armazena o histórico de acessos (id, pessoa_id, tipo, data_hora, observacao). Possui chave estrangeira referenciando a tabela `pessoas`.

## 📂 Estrutura do Projeto (MVC)

O projeto está organizado de forma clara seguindo o padrão MVC:

*   `/models`: Lógica de banco de dados e regras de negócio (`PessoaModel.js`, `RegistroModel.js`).
*   `/views`: Templates HTML usando Handlebars, organizados por funcionalidade.
*   `/controllers`: Intermediários que recebem as requisições, chamam os models e renderizam as views.
*   `/routes`: Definição das rotas HTTP (URLs) do sistema.
*   `/database`: Configuração da conexão SQLite e script de criação das tabelas.
*   `/public`: Arquivos estáticos do frontend (CSS e JavaScript puro).
*   `app.js`: Ponto de entrada da aplicação e configuração do servidor Express.

---
*Desenvolvido com foco em simplicidade e funcionalidade.*
