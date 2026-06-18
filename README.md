# Sistema de Controle de Portaria

## Sobre o Projeto

Este projeto foi desenvolvido para substituir o controle manual de entrada e saída de pessoas realizado em uma portaria.

Com o sistema, é possível cadastrar pessoas, registrar entradas e saídas e consultar todo o histórico de acessos de forma simples e organizada. O objetivo principal foi criar uma aplicação funcional, fácil de entender e seguindo o padrão MVC estudado em aula.

Além disso, o sistema possui regras de negócio para evitar erros durante o registro dos acessos, garantindo maior controle e confiabilidade das informações.

---

## Funcionalidades

O sistema permite:

* Cadastrar pessoas com nome e documento (CPF ou RG);
* Visualizar a lista de pessoas cadastradas;
* Registrar a entrada de uma pessoa;
* Registrar a saída de uma pessoa;
* Consultar o histórico completo de acessos;
* Consultar o histórico individual de cada pessoa.

---

## Tecnologias Utilizadas

Para o desenvolvimento do projeto foram utilizadas as seguintes tecnologias:

* Node.js
* Express
* SQLite
* Handlebars
* HTML5
* CSS3
* JavaScript

A aplicação foi desenvolvida seguindo a arquitetura MVC (Model, View e Controller), separando a interface, as regras de negócio e o acesso aos dados.

---

## Instalação

Antes de começar, é necessário ter o Node.js instalado no computador.

Após baixar ou clonar o projeto, abra o terminal na pasta do sistema e execute:

```bash
npm install
```

Esse comando irá instalar todas as dependências necessárias para o funcionamento da aplicação.

---

## Executando o Projeto

Para iniciar o sistema, execute:

```bash
npm start
```

Após iniciar o servidor, abra o navegador e acesse:

```txt
http://localhost:3000
```

---

## Banco de Dados

O sistema utiliza SQLite como banco de dados.

O banco é criado automaticamente na primeira execução da aplicação.

O arquivo responsável pela criação das tabelas está localizado em:

```txt
database/schema.sql
```

Já o arquivo do banco será criado em:

```txt
database/portaria.db
```

---

## Estrutura do Projeto

A organização do sistema segue o padrão MVC:

### Models

Responsáveis pela comunicação com o banco de dados e pelas regras relacionadas aos dados.

### Views

Responsáveis pelas telas apresentadas ao usuário.

### Controllers

Recebem as requisições, processam as informações e fazem a comunicação entre as views e os models.

### Routes

Definem as rotas da aplicação.

### Public

Contém os arquivos estáticos, como CSS e JavaScript.

### Database

Contém os arquivos relacionados à conexão e estrutura do banco de dados.

---

## Regras de Negócio

O sistema foi desenvolvido respeitando as seguintes regras:

* Uma pessoa não pode registrar saída sem ter registrado entrada anteriormente;
* Uma pessoa não pode registrar duas entradas seguidas;
* Uma pessoa não pode registrar duas saídas seguidas;
* Toda entrada deve possuir uma saída correspondente.

---

## Objetivo do Projeto

O principal objetivo deste projeto foi aplicar na prática os conceitos aprendidos durante as aulas, especialmente:

* Arquitetura MVC;
* Desenvolvimento Web com Node.js;
* Manipulação de banco de dados relacional;
* Organização de código;
* Implementação de regras de negócio.

O foco do desenvolvimento foi criar uma solução simples, funcional e de fácil manutenção.
