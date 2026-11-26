# Registro de Usos de Inteligência Artificial

## Descrição

API REST para registrar e consultar aplicações de inteligência artificial em diferentes contextos, como empresas, escolas e outros ambientes.

Cada registro contém o sistema utilizado, tipo de aplicação, finalidade, tecnologia, nível de risco e indicação de revisão humana. O projeto também disponibiliza uma consulta que agrupa a quantidade de registros por nível de risco.

O sistema possui operações de cadastro, listagem, atualização e exclusão de usuários e registros de uso de IA.

## Diagrama de Classes

![Visão geral dos usos de IA](docs/usos_ia.png)

## Tecnologias

- Node.js
- JavaScript (CommonJS)
- Express 5
- MySQL
- mysql2
- CORS
- Insomnia (testes da API)

## Passo a passo para testar

### 1. Pré-requisitos

Instale o Node.js e o MySQL Server. Tenha o Insomnia ou Postman instalado.

### 2. Configurar o banco de dados

1. Abra o MySQL Workbench ou outro cliente MySQL.
2. Execute `db/schema.sql`.
3. O script cria o banco `usos_ia`, as tabelas `usuario` e `usoia` e insere dados de exemplo.

### 3. Instalar dependências

No terminal, entre na pasta `ex2` e execute:

```bash
npm install
```

### 4. Iniciar o servidor

```bash
npm run dev
```

O servidor será iniciado na porta `3000`:

```text
http://localhost:3000
```

### 5. Importar as requisições no Insomnia

O projeto inclui o arquivo `insomnia-crud.json`. No Insomnia, utilize a opção de importar e selecione esse arquivo para carregar as requisições configuradas.

Também é possível criar as requisições manualmente:

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/` | Verifica se o back-end está respondendo |
| GET | `/api/usuario/` | Lista usuários |
| POST | `/api/usuario/` | Cadastra usuário |
| PUT | `/api/usuario/:id` | Atualiza usuário |
| DELETE | `/api/usuario/:id` | Exclui usuário |
| GET | `/api/usuario/login` | Rota de login definida no projeto |
| GET | `/api/usoia/` | Lista registros de uso de IA |
| POST | `/api/usoia/` | Cadastra um uso de IA |
| PUT | `/api/usoia/:id` | Atualiza um registro |
| DELETE | `/api/usoia/:id` | Exclui um registro |
| GET | `/api/usoia/total` | Agrupa registros por nível de risco |

Exemplo de JSON para cadastrar um uso de IA:

```json
{
  "usuarioId": 1,
  "sistema": "Assistente virtual",
  "tipo": "Empresa",
  "finalidade": "Atendimento ao cliente",
  "tecnologia": "IA generativa",
  "nivelRisco": "Baixo",
  "revisaoHumana": true
}
```

Os valores aceitos para `tipo` são `Empresa`, `Escola` e `Outros`. Para `nivelRisco`, são `Baixo`, `Medio` e `Alto`.

> Observação: a rota de login está registrada como `GET` e o controller lê os dados de `req.body`. Para testá-la, confira o comportamento do cliente HTTP utilizado ao enviar corpo em uma requisição GET.

## Prints dos testes — Insomnia/Postman

As capturas abaixo estão disponíveis na pasta `docs` do projeto.

### Usos de IA

| Operação | Captura |
|---|---|
| GET — listar registros | ![GET usos de IA](docs/usoia_get.png) |
| POST — cadastrar registro | ![POST uso de IA](docs/usoia_post.png) |
| PUT — atualizar registro | ![PUT uso de IA](docs/usoia_put.png) |
| DELETE — excluir registro | ![DELETE uso de IA](docs/usoia_delete.png) |
| Total por nível de risco | ![Total por risco](docs/usoia_total.png) |

### Usuários

| Operação | Captura |
|---|---|
| GET — listar usuários | ![GET usuários](docs/usuario_get.png) |
| POST — cadastrar usuário | ![POST usuário](docs/usuario_post.png) |
| PUT — atualizar usuário | ![PUT usuário](docs/usuario_put.png) |
| DELETE — excluir usuário | ![DELETE usuário](docs/usuario_delete.png) |
| Login | ![Login](docs/usuario_login.png) |
