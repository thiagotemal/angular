# Organo

## Descrição

Organo é uma aplicação em Angular para exibir gêneros literários e seus livros. O projeto demonstra o uso de componentes, templates e renderização de listas dinâmicas.

## Instalação

1. Clone o repositório ou baixe o projeto.
2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor de desenvolvimento:

```bash
ng serve
```

4. Abra o navegador em:

```text
http://localhost:4200/
```

## Compilação

Para compilar o projeto em modo de produção, execute:

```bash
ng build --configuration production
```

A versão compilada será gerada em `dist/organo`.

Para compilar em modo de desenvolvimento, use:

```bash
ng build
```

## Deploy

Depois de compilar, publique os arquivos gerados na pasta `dist/organo` em um servidor web ou serviço de hospedagem estática.

Exemplos de deploy:

- GitHub Pages: copie os arquivos para o branch `gh-pages`.
- Vercel/Netlify: configure o diretório de saída como `dist/organo`.
- Servidor próprio: aponte o root do servidor para `dist/organo`.

## Versões

- Angular CLI: 19.2.24
- Angular: compatível com a versão gerada pelo Angular CLI 19
- Node.js: recomendado 18 ou superior
- npm: recomendado 10 ou superior

## Comandos úteis

```bash
npm install      # instalar dependências
ng serve         # iniciar servidor local
ng build         # compilar projeto
ng test          # executar testes unitários
```
