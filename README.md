# Portfolio — Gauss de Sousa Capemba

Portfolio profissional de **Gauss de Sousa Capemba**, Full Stack Developer em Luanda, Angola. Apresenta a sua experiência, competências e projectos a recrutadores, gestores, profissionais de RH e potenciais parceiros de trabalho.

## Tecnologias

- Vue 3
- JavaScript
- Vite
- CSS responsivo

O projecto requer Node.js `^22.18.0` ou `>=24.12.0`, conforme definido em `package.json`.

## Executar localmente

Instale as dependências:

```sh
npm install
```

Inicie o servidor de desenvolvimento:

```sh
npm run dev
```

## Build e pré-visualização

Crie a versão de produção em `dist/`:

```sh
npm run build
```

Para pré-visualizar localmente essa versão:

```sh
npm run preview
```

## Conteúdo e estrutura

Os dados do portfolio — perfil, competências, experiência, projectos, formação e contactos — estão centralizados em `src/data/portfolio.js`. Actualize esse ficheiro quando as informações do perfil mudarem. O CV apresentado no site está em `public/cv-gauss-capemba.pdf`.

```text
public/
  cv-gauss-capemba.pdf
  favicon.ico
src/
  App.vue
  components/       Componentes reutilizáveis da interface
  data/
    portfolio.js    Conteúdo do portfolio
```

O portfolio destaca projectos como FastCV, ToupeiraBooks e NomeSeguro. O link externo actualmente configurado é o do FastCV; adicione os URLs dos outros projectos em `src/data/portfolio.js` quando estiverem disponíveis.
