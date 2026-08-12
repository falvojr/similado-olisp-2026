# Treino OLISP 2026

Simulado de treino pra Fase 2 da Olimpíada Interpreta SP (OLISP), nível 1 (6º e 7º anos).

```
simulado-olisp-2026/
├── index.html        estrutura da página
├── styles.css        visual
├── banco-treino.js   textos e perguntas do Treino rápido
├── banco-prova.js    textos e perguntas do Modo Prova
├── script.js         lógica, telas, cronômetro e histórico
└── README.md
```

Página estática, sem build e sem dependências além das fontes do Google. É só abrir o `index.html`.

## Os dois modos

| | Treino rápido | Modo Prova |
|---|---|---|
| Questões | 10, em 3 textos | 20, em 7 textos |
| Gêneros | notícia, anúncio, fábula | reportagem, tirinha, poema, crônica, infográfico, texto de opinião e verbete/regulamento |
| Tempo | livre | 1h20 no cronômetro, com entrega automática |
| Resposta | trava na hora, com explicação imediata | dá pra trocar e voltar até entregar |
| No fim | acertos por gênero | acertos por gênero, desempenho por habilidade e gabarito comentado |

O **Modo Prova** copia o formato oficial da Fase 2: 20 questões de múltipla escolha com resposta
única, 1h20 de duração, sobre compreensão de diferentes linguagens e gêneros textuais. A prova real
do nível 1 é on-line, feita na própria escola, em **27/08** — a tela inicial mostra a contagem
regressiva.

Ele aparece desbloqueado a partir de 5 treinos com média 8 (`REGRA_DESBLOQUEIO`, no `script.js`),
com o card explicando quais números abriram o nível.

A cada rodada, os dois modos sorteiam uma combinação diferente de textos e embaralham a ordem das
alternativas, pra evitar decorar respostas. São 64 combinações possíveis no treino e 128 na prova.

## Adicionar textos

No `banco-treino.js`, é só acrescentar um objeto ao gênero desejado, no mesmo formato dos que já
estão lá (com `certo` e `errado` por pergunta, que viram o feedback na hora).

No `banco-prova.js` a estrutura da prova é fixa pelo `BLUEPRINT_PROVA`, que define quantas questões
cada grupo contribui e sempre soma 20:

```js
const BLUEPRINT_PROVA = [
  { pool:'reportagem', questoes:3 },
  { pool:'tirinha',    questoes:2 },
  ...
];
```

Um texto novo precisa ter **exatamente** o número de perguntas que o grupo dele pede, cada uma com:

- `habilidade` — uma das chaves de `HABILIDADES`, que alimenta o relatório do fim
- `comentario` — a explicação que aparece no gabarito
- `correta:0` — a alternativa certa vem sempre primeiro, a ordem é embaralhada na hora

Se a conta não fechar, o console avisa ao montar a prova.

Textos podem usar `corpo` (lista de parágrafos) ou `html`, para os gêneros visuais. As classes
`.tirinha`, `.poema`, `.infografico`, `.carta`, `.verbete` e `.regulamento` já estão estilizadas.

## Sincronizar histórico (opcional)

Por padrão, o histórico fica salvo só no navegador de quem estiver treinando. Pra sincronizar com o
Supabase:

1. Cria a tabela, no SQL Editor do projeto:

```sql
create table tentativas (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz default now(),
  nome text,
  acertos int,
  total int,
  tempo_segundos int,
  por_genero jsonb,
  modo text
);

alter table tentativas enable row level security;

create policy "permite inserir"
  on tentativas for insert
  to anon
  with check (true);
```

Sem política de leitura pro `anon` de propósito: a página consegue gravar, mas ninguém que só tenha
o link consegue ler pela API. Pra ver os dados, é só abrir o Table Editor do projeto, autenticado.

Se a tabela já existe sem a coluna `modo`, dá pra acrescentar com
`alter table tentativas add column modo text;` — mas não é obrigatório: a página tenta gravar com a
coluna e, se o Postgrest recusar, reenvia no formato antigo.

2. Na aba **Publishable and secret API keys** (não a "Legacy"), pega a URL do projeto e a
   **Publishable key** (prefixo `sb_publishable_...`). É o substituto atual da antiga chave anon,
   mesmo nível de acesso, mesma política de RLS.
3. Cola as duas nas constantes `SUPABASE_URL` e `SUPABASE_PUBLISHABLE_KEY`, no início do `script.js`.

### Histórico que veio do banco

Como a página grava mas não lê do Supabase, as tentativas antigas ficariam invisíveis num aparelho
novo. Por isso o `HISTORICO_SEMENTE`, no `script.js`, guarda as tentativas já sincronizadas: elas
entram no histórico e nas conquistas em qualquer navegador, sem duplicar as que também estão salvas
localmente. Pra atualizar, é só exportar a tabela `tentativas` e acrescentar as linhas novas.
