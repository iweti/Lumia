# Dentista · Lumia Odontologia

Portfólio público e área administrativa privada para uma clínica. O visitante encontra informações sobre os tratamentos e entra em contato pelo WhatsApp. No menu em `/admin`, a equipe pode criar agendamentos, consultar o calendário mensal e acessar o catálogo de modelos de documentos em branco.

## Desenvolvimento local

Use Node.js 24, npm e Docker Compose.

1. Rode `npm ci` e copie `.env.example` para `.env.local`.
2. Defina uma senha local para `POSTGRES_PASSWORD` e use a mesma senha, codificada para URL, em `DATABASE_URL`. Para simplificar a configuração local, gere uma senha hexadecimal com `openssl rand -hex 24`. Gere um valor diferente de pelo menos 32 bytes para `SESSION_SECRET`.
3. Rode `docker compose --env-file .env.local up -d --wait db` e `npm run db:migrate`.
4. Provisione o administrador pelo procedimento abaixo e rode `npm run dev`. Abra o site na porta 3000. A origem da URL do navegador deve coincidir com `APP_ORIGIN`. A equipe pode salvar `/admin` nos favoritos para abrir o menu administrativo. Quando necessário, o site pede o login.

A marca vem do material de referência da Lumia. As imagens do consultório e da recepção são ilustrativas. Revise o texto dos tratamentos e confirme o número comercial antes da publicação.

### Primeiro administrador

As contas são provisionadas por ambiente. Para desenvolvimento, execute em um terminal Bash e digite uma senha de 12 a 72 bytes. A entrada não aparece no terminal.

```bash
read -r -s -p 'Senha inicial: ' dentista_initial_password
printf '\n'
printf '%s\n' "$dentista_initial_password" | npm run admin:create -- admin@exemplo.com
unset dentista_initial_password
```

O comando não substitui o hash de uma conta já existente. O login limita tentativas em janelas de 15 minutos definidas no banco. A sessão dura até 24 horas e o logout revoga o token no servidor. O acesso administrativo precisa ser removido no banco do ambiente correspondente quando a conta deixar de ser necessária. Excluir o administrador revoga suas sessões.

### Agenda e testes

A agenda usa o horário de São Paulo. Cada consulta tem nome, telefone opcional e um intervalo com início e fim no mesmo dia. Consultas consecutivas são permitidas. O cancelamento exclui o agendamento do banco e libera o intervalo. Use dados fictícios em máquinas de desenvolvimento e ambientes de preview.

Para verificar o código, rode `npm run lint`, `npm run typecheck` e `npm run build`. Para os testes de navegador, prepare um banco de teste recém-migrado, provisione o administrador de teste e exporte `TEST_ADMIN_EMAIL` e `TEST_ADMIN_PASSWORD`. Defina `CLINIC_WHATSAPP=5511999990000` ao rodar `npm run build` para que as páginas estáticas usem o número de teste. Rode `npx playwright install chromium` e `npm run test:e2e`. Para um Chromium local compatível, use `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`. A suíte grava consultas fictícias, verifica os modelos do catálogo e executa o build de produção na porta 3400.

Os PDFs aprovados ficam em `db/document-templates/` e entram no catálogo por migration. Para acrescentar ou substituir um modelo, revise o PDF em branco e crie uma nova migration.

## Neon, Vercel e GitHub Actions

A limpeza diária dos agendamentos usa o Vercel Cron em produção. Configure
`CRON_SECRET` com um segredo aleatório exclusivo antes do deploy. A tarefa roda
diariamente a partir de 03h UTC e exclui registros que completaram 30 dias
desde a data marcada, pelo calendário de São Paulo. A migração 011 também
remove os agendamentos antigos ao ser aplicada.

Crie um projeto Neon dedicado ao Dentista com as branches `production` e `dev`, e um projeto Next.js dedicado na Vercel. A publicação usa GitHub Actions. Os deploys automáticos da integração Git da Vercel ficam desabilitados em `vercel.json`, para as migrations rodarem antes da publicação.

| GitHub | Vercel     | Neon         |
| ------ | ---------- | ------------ |
| `dev`  | Preview    | `dev`        |
| `main` | Production | `production` |

**Na Vercel**, configure `DATABASE_URL` com a URL pooled da branch Neon em cada ambiente. Configure `SESSION_SECRET` diferente para cada ambiente e, se necessário, substitua `CLINIC_WHATSAPP` pelo número comercial com país e DDD, só dígitos. Sem essa variável, o portfólio usa o número informado pela clínica: `5511957555142`. `APP_ORIGIN` é opcional na Vercel. Em produção, defina a origem HTTPS canônica, sem barra final. Para previews com URLs variáveis, use a origem da implantação detectada pelo servidor.

**No GitHub**, crie os environments `preview` e `production`. Em cada um, configure `DATABASE_URL_DIRECT` com a conexão direta Neon da branch esperada, `VERCEL_TOKEN` como secret autorizado para o deploy e `VERCEL_ORG_ID` e `VERCEL_PROJECT_ID` como variáveis (o workflow também aceita esses dois IDs como secrets). Use os valores `orgId` e `projectId` do arquivo local `.vercel/project.json`, obtido com `npx vercel link` ao selecionar o projeto existente. As credenciais da aplicação são configuradas na Vercel. Habilite aprovação do environment de produção antes do primeiro deploy real.

O CI sempre testa em PostgreSQL descartável. No deploy, o workflow usa a conexão direta Neon para aplicar apenas migrations pendentes, sob bloqueio transacional. Depois publica o build na Vercel. Preserve as migrations já aplicadas. Se uma publicação falhar após a migration, investigue o deploy e corrija o código ou avance com uma nova migration compatível, pois a migration aplicada não é revertida com o deploy.

Após publicar `dev`, provisione um administrador de teste na branch Neon `dev` e confira `/api/healthz`, portfólio, WhatsApp, login e todo o fluxo da agenda com dados fictícios. Após aprovação do PR e configuração de produção, valide a publicação de `main` e provisione separadamente o administrador de produção.
