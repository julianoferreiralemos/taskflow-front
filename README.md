# TaskFlow Front-End

Interface React do TaskFlow. Para ver o serviço que ela consome, abra o [repositório da API (Node.js e Express)](https://github.com/julianoferreiralemos/taskflow-back).

## Como rodar

```bash
npm install
npm run dev
```

O projeto usa Vite. A URL da API usada pela interface está configurada no código em `src/App.jsx`.

## Deploy e CI/CD

O workflow **Deploy Vercel** roda no GitHub Actions a partir de tags SemVer, como `v1.0.1`. Consulte [o histórico de execuções](https://github.com/julianoferreiralemos/taskflow-front/actions).
