# Sistema de Autenticação com JWT

Sistema de autenticação com JWT usando Node.js e Express, pronto para uso. [ Por FG DEVS ]

## Recursos
- Registro de usuário
- Login com geração de access token e refresh token
- Refresh de token
- Logout
- Proteção de rotas
- Estrutura modular e escalável

## Instalação

1. Clone o repositório:
   ```sh
   git clone <url-do-repo>
   cd "Sistema de Autenticação com JWT"
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Copie o arquivo `.env.example` para `.env` e configure as variáveis:
   ```sh
   cp .env.example .env
   ```

## Uso

Inicie o servidor em modo desenvolvimento:
```sh
npm run dev
```
Ou em modo produção:
```sh
npm start
```

## Rotas

- `POST /auth/register` — Registro de usuário `{ username, password }`
- `POST /auth/login` — Login `{ username, password }`
- `POST /auth/refresh` — Gera novo access token `{ refreshToken }`
- `POST /auth/logout` — Logout `{ refreshToken }`
- `GET /protected` — Rota protegida (necessário Bearer token)

## Observações
- Usuários são mantidos em memória (substitua por banco de dados para produção)
- Tokens e segredos devem ser configurados no arquivo `.env`

## Licença
MIT
