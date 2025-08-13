# Timeline Project System

Sistema web completo para acompanhamento de projetos através de timeline visual interativa, desenvolvido com React, TypeScript e Supabase.

## 🚀 Funcionalidades Principais

### Para Administradores
- **Gestão completa de clientes**: Criar, editar e gerenciar clientes
- **Gestão de projetos**: Criar e acompanhar múltiplos projetos
- **Timeline interativa**: Atualizar status das etapas em tempo real
- **Upload de arquivos**: Fazer upload de documentos para cada etapa
- **Dashboard analítico**: Visualizar métricas e progresso geral
- **Configuração do sistema**: Personalizar logo e favicon

### Para Clientes
- **Visualização de projetos**: Acompanhar seus projetos ativos
- **Timeline read-only**: Visualizar progresso das etapas
- **Download de arquivos**: Acessar documentos disponibilizados

## 🎨 Design System

### Paleta de Cores
- **Azul Principal** (#011efe): CTAs, links ativos e destaques
- **Cinza Escuro** (#1a1a1a): Textos principais
- **Preto** (#000000): Textos importantes
- **Cinza Médio** (#515151): Textos secundários
- **Cinza Claro** (#aaaaaa): Textos terciários e placeholders
- **Cinza Muito Claro** (#ededed): Backgrounds e elementos sutis

## 🛠️ Tecnologias Utilizadas

- **Frontend**: React 18+ com TypeScript
- **Estilização**: Tailwind CSS (classes core)
- **Banco de Dados**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth com RLS
- **Storage**: Supabase Storage
- **Build Tool**: Vite
- **Hospedagem**: Vercel/Netlify

## 📋 Pré-requisitos

- Node.js 18+ instalado
- NPM ou Yarn
- Conta no [Supabase](https://supabase.com)
- Git instalado

## 🔧 Instalação

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/timeline-project-system.git
cd timeline-project-system
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais:

```env
# Supabase
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anonima
```

### 4. Configure o Supabase

1. Crie um novo projeto no [Supabase](https://app.supabase.com)
2. Execute o script SQL fornecido em `database/schema.sql` no editor SQL do Supabase
3. Configure as políticas RLS conforme necessário
4. Configure os buckets de storage:
   - `project-files`: Para arquivos dos projetos
   - `system-assets`: Para logo e favicon

### 5. Inicie o servidor de desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:5173` no seu navegador.

## 📊 Estrutura do Sistema

### Fases do Projeto

#### Fase 1: Diagnóstico
1. Análise da situação atual
2. Análise de mercado
3. Diagnóstico do processo comercial
4. Mapeamento da jornada do cliente
5. Avaliação de canais ativos e funil atual
6. Persona
7. Matriz SWOT
8. Benchmark com concorrentes

#### Fase 2: Posicionamento
1. Proposta de valor
2. Visão de futuro
3. Plano de ação
4. Criação de linha editorial
5. Posicionamento

#### Fase 3: Tração
1. Tráfego e Comercial - Construção do funil
2. Tráfego e Comercial - Planejamento de campanha
3. Gestor de tráfego - Anúncios com foco em performance
4. Comercial - Implantação ou reestruturação de CRM
5. Comercial - Script de prospecção
6. Comercial - Estruturação de pitch comercial por persona
7. Comercial - Diretrizes de argumentação de vendas
8. Comercial - Treinamento de time comercial
9. Comercial - CRM (trabalho de base/conversão)
10. Comercial - Pesquisa com clientes

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais
- **users**: Dados dos usuários (admin/cliente)
- **clientes**: Informações dos clientes
- **projetos**: Projetos associados aos clientes
- **fases**: Diagnóstico, Posicionamento e Tração
- **etapas**: Etapas de cada fase
- **projeto_timeline**: Status atual de cada etapa por projeto
- **arquivos**: Metadados dos arquivos por etapa
- **sistema_config**: Configurações do sistema (logo, favicon)

## 📱 Responsividade

O sistema é totalmente responsivo e otimizado para:
- **Desktop**: 1200px+ (layout completo)
- **Tablet**: 768-1199px (layout adaptado)
- **Mobile**: até 767px (menu hamburger, cards empilhados)
- **Mobile pequeno**: até 480px (layout ultra-compacto)

## 🔒 Segurança

- Autenticação via Supabase Auth
- Row Level Security (RLS) para controle de acesso
- Validação de inputs no frontend e backend
- Upload seguro de arquivos com validação de tipo e tamanho

## 📦 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev           # Inicia servidor de desenvolvimento

# Build
npm run build        # Compila para produção
npm run preview      # Preview da build de produção

# Qualidade de código
npm run lint         # Executa ESLint
npm run format       # Formata código com Prettier
npm run type-check   # Verifica tipos TypeScript
```

## 🚀 Deploy

### Vercel
1. Conecte seu repositório GitHub ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático a cada push na main

### Netlify
1. Conecte seu repositório ao Netlify
2. Configure build command: `npm run build`
3. Configure publish directory: `dist`
4. Adicione variáveis de ambiente

## 🤝 Contribuindo

1. Fork o projeto
2. Crie sua feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Suporte

Para suporte, envie um email para suporte@timeline-project.com ou abra uma issue no GitHub.

## 🙏 Agradecimentos

- [React](https://react.dev)
- [Supabase](https://supabase.com)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite](https://vitejs.dev)