# 📊 Client Dashboard

Uma aplicação web para gestão de clientes e visualização de estatísticas de vendas, construída com Next.js 15 e Material UI.

O projeto simula um painel administrativo onde é possível:

- Listar clientes
- Adicionar e excluir clientes
- Visualizar métricas de vendas com gráficos interativos
- Destacar clientes de maior relevância (volume total, ticket médio, frequência de compras)
- Obter a primeira letra do alfabeto que ainda não apareceu no nome completo do cliente

## 🚀 Tecnologias e bibliotecas utilizadas

A escolha de cada dependência foi guiada pelo equilíbrio entre produtividade, performance e clareza de manutenção.

## Next.js 15

- Framework React para SSR, SSG e rotas App Router
- Performance otimizada, roteamento nativo, suporte a recursos modernos

## Material UI (MUI)

- Componentes prontos e estilização
- Consistência visual, acessibilidade, produtividade

## MUI X Charts

- Gráficos de vendas por dia
- Integração nativa com MUI, performance e facilidade de customização

## React Hook Form + Zod

- Formulários com validação tipada
- Performance (menos re-renderizações) e validação declarativa

## React Query (TanStack Query)

- Cache e controle de requisições
- Sincronização de dados entre servidor e UI, invalidação de cache simples

## Axios

- Cliente HTTP
- Sintaxe mais limpa e interceptores prontos

## React Toastify

- Notificações
- Feedback visual rápido e acessível

## Json-server

- Mock de API REST
- Rápido para prototipar sem backend real

## Prettier + ESLint

- Padronização de código
- Consistência e legibilidade

# 📂 Estrutura de pastas

- O projeto segue uma organização modular para isolar responsabilidades, mas sem exageros que atrapalhem a produtividade (evitando overengineering).

```
├──mock/
├────db.json                # Mock de dados para simular a API
├──src/
├────app/                   # Rotas do Next.js (App Router)
├──────dashboard/           # Tela de gestão de clientes
├──────estatisticas/        # Tela de estatísticas e gráficos
├──────layout.tsx           # Layout raiz (Sidebar, Header, etc.)
├──────page.tsx             # Página inicial (Login/Home)

├──components/            # Componentes reutilizáveis e específicos de UI
├────AddClientModal/      # Modal para adicionar clientes
├────Button/              # Botão customizado
├────ClientCard/          # Card com informações do cliente
├────ContainerDefault/    # Layout padrão com Header e Sidebar
├────DeleteClientModal/   # Modal de confirmação de exclusão
├────SalesByDayChart/     # Gráfico de vendas por dia
├────SignIn/              # Tela de login
├────Spinner/             # Loader

├──config/                # Configurações globais
├──const/                 # Constantes de chaves e configs
├──context/               # Context API para estados globais
├──hoc/                   # High Order Components (ex: rotas protegidas)
├──hooks/                 # Hooks customizados (useClients, etc.)
├──interface/             # Interfaces TypeScript
├──lib/                   # Instâncias e configs externas (queryClient, etc.)
├──modules/               # Features organizadas por domínio (Dashboard, Estatísticas, etc.)
├──providers/             # Providers globais (Auth, Query, Theme)
├──services/              # Chamadas à API (get, post, delete)
├──storage/               # Manipulação de storage (localStorage/sessionStorage)
├──styles/                # Estilos globais
├──theme/                 # Tema do Material UI
├──types/                 # Tipos globais
├──utils/                 # Funções utilitárias
├──validators/            # Schemas de validação (Zod)
```

## Por que essa estrutura?

- Separação por domínio (modules/) quando a funcionalidade é complexa (ex: Dashboard, Estatísticas)
- Camadas de serviço, hooks e contexto isolados para facilitar manutenção e testes
- Evita criar pastas desnecessárias para elementos pequenos (sem overengineering)

## Por que não usar outras arquiteturas mais complexas?

- Arquiteturas como Clean Architecture ou DDD podem ser ótimas, mas aqui trariam complexidade desnecessária para um projeto de dashboard de porte médio e sem backend real.
- O foco foi clareza + velocidade de desenvolvimento mantendo um nível de organização profissional.

🛠️ Scripts disponíveis

```bash
## Inicia o projeto com Turbopack (Next.js rápido)
- npm run dev

## Gera build de produção
- npm run build

## Inicia o servidor em modo produção
- npm start

## Lint do projeto
- npm run lint
```

⚙️ Como rodar localmente

```bash
## Clonar repositório
git clone https://github.com/OtavioAL/Projeto-Avantsoft.git
cd frontend-avantsoft

## Instalar dependências
npm install

## Rodar o mock da API
npx json-server --watch mock/db.json --port 4000

## Iniciar aplicação
 npm run dev
```

## 📊 Funcionalidades principais

- Login mockado (sem backend real)
- Listagem de clientes com dados do db.json
- Adicionar novos clientes via modal
- Excluir clientes com confirmação
- Destaque automático dos clientes:
  - Maior volume total de vendas
  - Maior ticket médio
  - Maior frequência de compras
- Gráfico de vendas por dia usando MUI X Charts
- Feedback visual com React Toastify
- Skeletons e loaders para melhor UX

## 📌 Decisões de design

- MUI como base de UI: mais rápido e consistente que criar design system do zero para este projeto.
- React Query para cache: mais simples e robusto do que gerenciar estado assíncrono manualmente.
- Json-server para API fake: permite simular um backend real sem sobrecarregar o escopo do desafio.
- Estrutura modular sem overengineering: clara o suficiente para escalar, mas sem camadas desnecessárias que aumentem a curva de aprendizado.
- Tipagem completa com TypeScript: reduz erros
