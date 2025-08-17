# Sistema Timeline de Projetos - Instruções por Fases de Execução

## Contexto do Projeto
Sistema web flexível para acompanhamento visual de projetos através de timeline customizável. O sistema permite criar, editar e excluir fases e etapas manualmente, oferecendo templates pré-definidos ("Diagnóstico", "Posicionamento" e "Tração") como opção durante a criação do projeto.

## Visão Geral do Fluxo de Desenvolvimento

Este fluxograma apresenta a arquitetura completa do projeto e o fluxo de desenvolvimento através das 6 fases principais. Cada elemento representa um componente específico que será implementado, desde a configuração inicial até a finalização do sistema. Use este diagrama como referência durante todo o desenvolvimento para entender as dependências entre fases e manter o contexto do projeto.

```mermaid
flowchart TD
    %% INÍCIO DO PROJETO
    A[🚀 INÍCIO DO PROJETO<br/>Sistema Timeline] --> B[📋 FASE 1: CONFIGURAÇÃO INICIAL]
    
    %% FASE 1
    B --> B1[⚙️ Setup Projeto React + TypeScript]
    B --> B2[🎨 Configurar Tailwind CSS]
    B --> B3[📁 Estrutura de Pastas]
    B --> B4[🗄️ Configurar Supabase]
    
    B1 --> B5[📦 Instalar Dependências]
    B2 --> B5
    B3 --> B5
    B4 --> B5
    
    B5 --> C[🔐 FASE 2: AUTENTICAÇÃO]
    
    %% FASE 2
    C --> C1[👤 Sistema de Login/Logout]
    C --> C2[🛡️ Row Level Security]
    C --> C3[📱 Layout Base Responsivo]
    C --> C4[🧭 Sistema de Navegação]
    
    C1 --> C5{Tipo de Usuário}
    C5 -->|Admin| C6[👨‍💼 Dashboard Admin]
    C5 -->|Cliente| C7[👤 Dashboard Cliente]
    
    C6 --> D[📊 FASE 3: CRUD E GESTÃO]
    C7 --> D
    C3 --> D
    C4 --> D
    
    %% FASE 3
    D --> D1[👥 CRUD Clientes]
    D --> D2[📋 CRUD Projetos]
    D --> D3[📝 Gestão de Templates]
    D --> D4[📱 Formulários Responsivos]
    
    D1 --> D5[➕ Criar Cliente]
    D1 --> D6[✏️ Editar Cliente]
    D1 --> D7[🗑️ Deletar Cliente]
    
    D2 --> D8[📊 Criar Projeto]
    D2 --> D9[🎯 Seleção de Fases]
    D2 --> D10[⚙️ Configurar Timeline]
    
    D3 --> D11[📋 Templates Padrão:<br/>Diagnóstico, Posicionamento, Tração]
    D3 --> D12[🎨 Editor de Fases Customizadas]
    D3 --> D13[📚 Biblioteca de Templates]
    
    D11 --> E[📈 FASE 4: TIMELINE VISUAL]
    D12 --> E
    D13 --> E
    D4 --> E
    
    %% FASE 4
    E --> E1[🎯 Timeline Dinâmico]
    E --> E2[📱 Responsividade Total]
    E --> E3[📋 Cards Expansíveis]
    E --> E4[🎨 Editor Visual]
    
    E1 --> E5[📊 Fases Customizadas]
    E1 --> E6[🔄 Status: Pendente/Andamento/Concluído]
    
    E2 --> E7[💻 Desktop: Sidebar Completa]
    E2 --> E8[📱 Mobile: Menu Hamburger]
    E2 --> E9[📟 Tablet: Sidebar Colapsável]
    
    E3 --> E10[🎯 Gestão de Status]
    E3 --> E11[📁 Conteúdo Dinâmico]
    
    E4 --> E12[👁️ Preview Tempo Real]
    E4 --> E13[🔄 Drag & Drop]
    
    E5 --> F[🎨 FASE 5: PERSONALIZAÇÃO]
    E6 --> F
    E10 --> F
    E12 --> F
    
    %% FASE 5
    F --> F1[🎨 Template Profissional]
    F --> F2[🏢 Gestão Logo/Favicon]
    F --> F3[🖼️ Background Personalizado]
    F --> F4[⚙️ Sistema de Configuração]
    
    F1 --> F5[🎯 Design System Unificado]
    F1 --> F6[✨ Micro-interações]
    
    F2 --> F7[📤 Upload Logo PNG]
    F2 --> F8[🎯 Upload Favicon]
    F2 --> F9[👁️ Preview Tempo Real]
    
    F3 --> F10[🌍 Background Global]
    F3 --> F11[📱 Responsivo]
    
    F4 --> F12[🗄️ Tabela sistema_config]
    F4 --> F13[🎛️ Painel Master Admin]
    
    F5 --> G[📁 FASE 6: ARQUIVOS E FINALIZAÇÃO]
    F9 --> G
    F11 --> G
    F13 --> G
    
    %% FASE 6
    G --> G1[📁 Sistema de Arquivos]
    G --> G2[👤 Dashboard Cliente Final]
    G --> G3[⚡ Real-time e Notificações]
    G --> G4[🚀 Otimizações Finais]
    
    G1 --> G5[📤 Upload por Etapa]
    G1 --> G6[🔍 Visualização/Preview]
    G1 --> G7[⬇️ Download Seguro]
    
    G2 --> G8[👁️ Visualização Read-only]
    G2 --> G9[📊 Progresso Visual]
    G2 --> G10[📁 Acesso Arquivos]
    
    G3 --> G11[📡 Supabase Subscriptions]
    G3 --> G12[🔔 Notificações Visuais]
    G3 --> G13[🔄 Sincronização]
    
    G4 --> G14[⚡ Performance]
    G4 --> G15[💾 Cache Inteligente]
    G4 --> G16[🗜️ Compressão Assets]
    
    G14 --> H[✅ SISTEMA FINALIZADO]
    G15 --> H
    G16 --> H
    
    %% STACK TECNOLÓGICO
    H --> STACK[📚 STACK TECNOLÓGICO]
    STACK --> ST1[⚛️ React 18+ TypeScript]
    STACK --> ST2[🎨 Tailwind CSS]
    STACK --> ST3[🗄️ Supabase PostgreSQL]
    STACK --> ST4[🔐 Supabase Auth + RLS]
    STACK --> ST5[⚡ Vite Build Tool]
    STACK --> ST6[☁️ Vercel/Netlify]
    
    %% PALETA DE CORES
    H --> COLORS[🎨 PALETA DE CORES]
    COLORS --> C1_[🔵 Azul Principal: #011efe]
    COLORS --> C2_[⚫ Cinza Escuro: #1a1a1a]
    COLORS --> C3_[⚫ Preto: #000000]
    COLORS --> C4_[🔘 Cinza Médio: #515151]
    COLORS --> C5_[⚪ Cinza Claro: #aaaaaa]
    COLORS --> C6_[⚪ Cinza Muito Claro: #ededed]
    
    %% RESPONSIVIDADE
    H --> RESP[📱 RESPONSIVIDADE]
    RESP --> R1[💻 Desktop 1200px+]
    RESP --> R2[📟 Tablet 768-1199px]
    RESP --> R3[📱 Mobile até 767px]
    RESP --> R4[📱 Mobile Pequeno até 480px]
    
    %% BANCO DE DADOS
    H --> DB[🗄️ ESTRUTURA BANCO]
    DB --> T1[👤 users]
    DB --> T2[👥 clientes]
    DB --> T3[📋 projetos]
    DB --> T4[📝 templates_fases]
    DB --> T5[📋 template_etapas]
    DB --> T6[📊 projeto_fases]
    DB --> T7[📋 projeto_etapas]
    DB --> T8[📈 projeto_timeline]
    DB --> T9[📁 arquivos]
    DB --> T10[⚙️ sistema_config]
    
    %% TEMPLATES PADRÃO
    H --> TEMPLATES[📋 TEMPLATES PADRÃO]
    TEMPLATES --> TP1[🔍 Diagnóstico<br/>8 etapas]
    TEMPLATES --> TP2[🎯 Posicionamento<br/>5 etapas]
    TEMPLATES --> TP3[🚀 Tração<br/>3 etapas]
    
    %% ESTILOS
    classDef faseStyle fill:#011efe,stroke:#000,stroke-width:2px,color:#fff
    classDef componentStyle fill:#ededed,stroke:#515151,stroke-width:1px,color:#1a1a1a
    classDef techStyle fill:#1a1a1a,stroke:#011efe,stroke-width:2px,color:#fff
    classDef templateStyle fill:#aaaaaa,stroke:#000,stroke-width:1px,color:#000
    
    class B,C,D,E,F,G faseStyle
    class B1,B2,B3,B4,C1,C2,C3,C4,D1,D2,D3,D4,E1,E2,E3,E4,F1,F2,F3,F4,G1,G2,G3,G4 componentStyle
    class ST1,ST2,ST3,ST4,ST5,ST6,T1,T2,T3,T4,T5,T6,T7,T8,T9,T10 techStyle
    class TP1,TP2,TP3 templateStyle
```

**📋 Como usar este fluxograma:**
- **Cada fase** (azul) representa um marco principal do desenvolvimento
- **Componentes** (cinza claro) são elementos específicos a serem implementados
- **Tecnologias** (preto) mostram a stack e estruturas utilizadas
- **Templates** (cinza) representam os modelos pré-definidos

**🎯 Referência durante desenvolvimento:** Ao solicitar implementação de uma fase específica, referencie sua posição no fluxograma para manter contexto e entender dependências entre componentes.

## Stack Tecnológico Fixo
- **Frontend**: React.js 18+ com TypeScript
- **Estilização**: Tailwind CSS (apenas classes core - sem compilador)
- **Banco de Dados**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth com RLS (Row Level Security)
- **Hospedagem**: Vercel/Netlify
- **Build Tool**: Vite
- **Gerenciamento de Estado**: React Hooks

## Identidade Visual Obrigatória

### Paleta de Cores da Marca
- **Azul Principal**: `#011efe` - CTAs, links ativos, destaques, logo
- **Cinza Escuro**: `#1a1a1a` - Textos principais e elementos de destaque
- **Preto**: `#000000` - Textos importantes e elementos de contraste
- **Cinza Médio**: `#515151` - Textos secundários
- **Cinza Claro**: `#aaaaaa` - Textos terciários, placeholders
- **Cinza Muito Claro**: `#ededed` - Backgrounds, divisores

### Guidelines de Design
- Layout clean, profissional e moderno
- Responsividade total para TODOS os dispositivos
- Hierarquia visual clara com espaçamentos consistentes
- Componentes robustos sem overflow de conteúdo
- Harmonia com logo azul (#011efe)

## Responsividade Obrigatória - Especificações Técnicas

### Breakpoints e Adaptações
- **Desktop (1200px+)**: Layout completo com sidebar
- **Tablet (768-1199px)**: Layout adaptado, sidebar colapsável
- **Mobile (até 767px)**: Menu hamburger, layout vertical
- **Mobile Pequeno (até 480px)**: Layout ultra-compacto

### Elementos que DEVEM ser Responsivos
- **TODAS as páginas e interfaces**
- **Todos os formulários e campos de input**
- **Dropdowns e listas suspensas**
- **Calendários e date pickers**
- **Cards e containers de conteúdo**
- **Modais e pop-ups**
- **Tabelas e grids de dados**
- **Navegação e menus**
- **Botões e elementos interativos**
- **Imagens e mídia**
- **Timeline visual**
- **Dashboards e gráficos**

### Layout Mobile Específico (OBRIGATÓRIO)
- **Header mobile**: Menu hamburger (esquerda) + Logo (centro) + Perfil (direita)
- **Menu hamburger**: Slide-in da esquerda com overlay
- **Navegação vertical**: Itens bem espaçados, fácil toque
- **Cards robustos**: Conteúdo SEMPRE dentro dos limites
- **Background personalizado**: Para todas as páginas

---

# FASE 1: CONFIGURAÇÃO INICIAL DO PROJETO

## Objetivos da Fase 1
- Configuração inicial do projeto do zero
- Estrutura base de pastas e arquivos
- Configuração das ferramentas de desenvolvimento
- Setup inicial do ambiente

## Tarefas Obrigatórias da Fase 1

### 1.1 Setup Inicial do Projeto
- [ ] **Criar projeto React + TypeScript**: Usando Vite
- [ ] **Configurar Tailwind CSS**: Apenas classes core
- [ ] **Instalar dependências**: React Router, Supabase Client
- [ ] **Configurar ESLint/Prettier**: Padrões de código

### 1.2 Estrutura de Pastas
- [ ] **Organizar arquitetura**: src/components, src/pages, src/hooks
- [ ] **Configurar assets**: public/images, src/styles
- [ ] **Setup de tipos**: src/types para interfaces TypeScript
- [ ] **Configurar services**: src/services para integração Supabase

```
timeline-project-system/
├── public/
│   ├── favicon.ico
│   ├── favicon-16x16.png
│   ├── favicon-32x32.png
│   ├── favicon-48x48.png
│   ├── logo.png
│   └── images/
│       ├── backgrounds/
│       └── icons/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Dropdown.tsx
│   │   │   ├── DatePicker.tsx
│   │   │   ├── DragDropList.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── MobileMenu.tsx
│   │   │   └── Layout.tsx
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── LogoutButton.tsx
│   │   │   └── AuthGuard.tsx
│   │   ├── dashboard/
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── ClientDashboard.tsx
│   │   │   ├── StatsCard.tsx
│   │   │   └── QuickActions.tsx
│   │   ├── clients/
│   │   │   ├── ClientList.tsx
│   │   │   ├── ClientForm.tsx
│   │   │   ├── ClientCard.tsx
│   │   │   └── ClientDetails.tsx
│   │   ├── projects/
│   │   │   ├── ProjectList.tsx
│   │   │   ├── ProjectForm.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectDetails.tsx
│   │   │   ├── ProjectPhaseSelector.tsx
│   │   │   └── ProjectTemplateSelector.tsx
│   │   ├── phases/
│   │   │   ├── PhaseEditor.tsx
│   │   │   ├── PhaseForm.tsx
│   │   │   ├── PhaseList.tsx
│   │   │   ├── StepEditor.tsx
│   │   │   ├── StepForm.tsx
│   │   │   ├── TemplateManager.tsx
│   │   │   ├── TemplateForm.tsx
│   │   │   └── TemplateLibrary.tsx
│   │   ├── timeline/
│   │   │   ├── Timeline.tsx
│   │   │   ├── TimelinePhase.tsx
│   │   │   ├── TimelineStep.tsx
│   │   │   ├── StepCard.tsx
│   │   │   ├── StatusIndicator.tsx
│   │   │   ├── PhaseNavigation.tsx
│   │   │   └── CustomTimelineRenderer.tsx
│   │   ├── files/
│   │   │   ├── FileUpload.tsx
│   │   │   ├── FileList.tsx
│   │   │   ├── FileViewer.tsx
│   │   │   └── FileDownload.tsx
│   │   ├── system/
│   │   │   ├── SystemConfig.tsx
│   │   │   ├── LogoUpload.tsx
│   │   │   ├── FaviconUpload.tsx
│   │   │   └── BackgroundConfig.tsx
│   │   └── common/
│   │       ├── Breadcrumbs.tsx
│   │       ├── SearchBar.tsx
│   │       ├── Pagination.tsx
│   │       ├── NotificationToast.tsx
│   │       └── ErrorBoundary.tsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── LoginPage.tsx
│   │   │   └── ForgotPasswordPage.tsx
│   │   ├── dashboard/
│   │   │   ├── AdminDashboardPage.tsx
│   │   │   └── ClientDashboardPage.tsx
│   │   ├── clients/
│   │   │   ├── ClientsListPage.tsx
│   │   │   ├── ClientDetailsPage.tsx
│   │   │   ├── CreateClientPage.tsx
│   │   │   └── EditClientPage.tsx
│   │   ├── projects/
│   │   │   ├── ProjectsListPage.tsx
│   │   │   ├── ProjectDetailsPage.tsx
│   │   │   ├── CreateProjectPage.tsx
│   │   │   └── EditProjectPage.tsx
│   │   ├── phases/
│   │   │   ├── PhaseManagementPage.tsx
│   │   │   ├── TemplateLibraryPage.tsx
│   │   │   ├── CreateTemplatePage.tsx
│   │   │   └── EditTemplatePage.tsx
│   │   ├── timeline/
│   │   │   ├── TimelinePage.tsx
│   │   │   └── CustomTimelinePage.tsx
│   │   ├── system/
│   │   │   ├── SystemConfigPage.tsx
│   │   │   └── PersonalizationPage.tsx
│   │   ├── NotFoundPage.tsx
│   │   └── UnauthorizedPage.tsx
│   ├── hooks/
│   │   ├── auth/
│   │   │   ├── useAuth.ts
│   │   │   └── usePermissions.ts
│   │   ├── data/
│   │   │   ├── useClients.ts
│   │   │   ├── useProjects.ts
│   │   │   ├── useTimeline.ts
│   │   │   ├── usePhases.ts
│   │   │   ├── useTemplates.ts
│   │   │   └── useFiles.ts
│   │   ├── ui/
│   │   │   ├── useModal.ts
│   │   │   ├── useToast.ts
│   │   │   ├── useLocalStorage.ts
│   │   │   └── useResponsive.ts
│   │   └── system/
│   │       ├── useSystemConfig.ts
│   │       └── useTheme.ts
│   ├── services/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── auth.ts
│   │   │   ├── database.ts
│   │   │   └── storage.ts
│   │   ├── api/
│   │   │   ├── clients.ts
│   │   │   ├── projects.ts
│   │   │   ├── timeline.ts
│   │   │   ├── phases.ts
│   │   │   ├── templates.ts
│   │   │   ├── files.ts
│   │   │   └── system.ts
│   │   └── utils/
│   │       ├── validation.ts
│   │       ├── formatting.ts
│   │       ├── constants.ts
│   │       └── helpers.ts
│   ├── types/
│   │   ├── auth.ts
│   │   ├── client.ts
│   │   ├── project.ts
│   │   ├── timeline.ts
│   │   ├── phase.ts
│   │   ├── template.ts
│   │   ├── file.ts
│   │   ├── system.ts
│   │   └── common.ts
│   ├── contexts/
│   │   ├── AuthContext.tsx
│   │   ├── SystemConfigContext.tsx
│   │   └── NotificationContext.tsx
│   ├── styles/
│   │   ├── globals.css
│   │   ├── components.css
│   │   └── responsive.css
│   ├── utils/
│   │   ├── dateUtils.ts
│   │   ├── fileUtils.ts
│   │   ├── urlUtils.ts
│   │   └── responsiveUtils.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
├── .env.local
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── vite.config.ts
├── README.md
└── INSTRUCTIONS.md
```

### 1.3 Configuração Base
- [ ] **Variáveis de ambiente**: .env para configurações Supabase
- [ ] **Arquivo de configuração**: Vite, TypeScript, Tailwind
- [ ] **Git ignore**: Configuração adequada
- [ ] **Package.json**: Scripts de desenvolvimento e build

### 1.4 Dependências Principais
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "@supabase/supabase-js": "^2.38.0",
    "lucide-react": "^0.263.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@vitejs/plugin-react": "^4.0.0",
    "autoprefixer": "^10.4.14",
    "eslint": "^8.45.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.3",
    "postcss": "^8.4.24",
    "prettier": "^3.0.0",
    "tailwindcss": "^3.3.0",
    "typescript": "^5.0.2",
    "vite": "^4.4.5"
  }
}
```

### 1.5 Configurações de Arquivos Base

#### tailwind.config.js
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#011efe',
        'gray-dark': '#1a1a1a',
        'gray-medium': '#515151',
        'gray-light': '#aaaaaa',
        'gray-very-light': '#ededed',
      },
      screens: {
        'mobile-small': '480px',
      },
    },
  },
  plugins: [],
}
```

#### .env.example
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

#### tsconfig.json
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 1.6 Estrutura Inicial de Componentes
- [ ] **Layout base**: Header, Footer, Sidebar components
- [ ] **Routing**: Configuração React Router
- [ ] **Providers**: Context para autenticação
- [ ] **Utilitários**: Helpers e funções auxiliares

### 1.7 Estrutura do Banco de Dados (Supabase)

#### Tabelas Principais
```sql
-- Tabela de usuários (extends auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email VARCHAR NOT NULL,
  name VARCHAR NOT NULL,
  user_type VARCHAR NOT NULL CHECK (user_type IN ('admin', 'client')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de clientes
CREATE TABLE public.clientes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  phone VARCHAR,
  company VARCHAR,
  user_id UUID REFERENCES public.users(id),
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de projetos
CREATE TABLE public.projetos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
  created_by UUID REFERENCES public.users(id),
  status VARCHAR DEFAULT 'active' CHECK (status IN ('active', 'completed', 'paused')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de templates de fases reutilizáveis
CREATE TABLE public.templates_fases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR NOT NULL,
  description TEXT,
  is_default BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de etapas dos templates
CREATE TABLE public.template_etapas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  template_id UUID REFERENCES public.templates_fases(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de fases específicas de cada projeto
CREATE TABLE public.projeto_fases (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  projeto_id UUID REFERENCES public.projetos(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL,
  template_id UUID REFERENCES public.templates_fases(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de etapas específicas de cada fase do projeto
CREATE TABLE public.projeto_etapas (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  projeto_fase_id UUID REFERENCES public.projeto_fases(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  description TEXT,
  order_index INTEGER NOT NULL,
  template_etapa_id UUID REFERENCES public.template_etapas(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Atualizar tabela de timeline do projeto para usar as novas etapas
CREATE TABLE public.projeto_timeline (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  projeto_id UUID REFERENCES public.projetos(id) ON DELETE CASCADE,
  projeto_etapa_id UUID REFERENCES public.projeto_etapas(id) ON DELETE CASCADE,
  status VARCHAR DEFAULT 'pendente' CHECK (status IN ('pendente', 'em_andamento', 'concluido')),
  notes TEXT,
  completed_at TIMESTAMP WITH TIME ZONE,
  updated_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de arquivos (atualizada para usar projeto_etapas)
CREATE TABLE public.arquivos (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  projeto_etapa_id UUID REFERENCES public.projeto_etapas(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  file_path VARCHAR NOT NULL,
  file_type VARCHAR NOT NULL,
  file_size INTEGER,
  uploaded_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de configurações do sistema
CREATE TABLE public.sistema_config (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  config_key VARCHAR NOT NULL UNIQUE,
  config_value TEXT,
  config_type VARCHAR DEFAULT 'string' CHECK (config_type IN ('string', 'json', 'boolean', 'number')),
  updated_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

#### Templates Pré-definidos (Dados Iniciais)
```sql
-- Inserir templates padrão
INSERT INTO public.templates_fases (name, description, is_default) VALUES
('Diagnóstico', 'Template para fase de análise e diagnóstico inicial', true),
('Posicionamento', 'Template para fase de definição de posicionamento', true),
('Tração', 'Template para fase de implementação e tração', true);

-- Inserir etapas do template Diagnóstico
INSERT INTO public.template_etapas (template_id, name, description, order_index)
SELECT t.id, etapa.name, etapa.description, etapa.order_index
FROM public.templates_fases t,
(VALUES
  ('Análise da situação atual', 'Análise completa da situação atual do cliente', 1),
  ('Análise de mercado', 'Estudo do mercado e concorrência', 2),
  ('Diagnóstico do processo comercial', 'Avaliação dos processos comerciais existentes', 3),
  ('Mapeamento da jornada do cliente', 'Definição da jornada atual do cliente', 4),
  ('Avaliação de canais ativos e funil atual', 'Análise dos canais de aquisição', 5),
  ('Persona', 'Definição das personas do negócio', 6),
  ('Matriz SWOT', 'Análise de forças, fraquezas, oportunidades e ameaças', 7),
  ('Benchmark com concorrentes', 'Comparação com principais concorrentes', 8)
) AS etapa(name, description, order_index)
WHERE t.name = 'Diagnóstico';

-- Inserir etapas do template Posicionamento
INSERT INTO public.template_etapas (template_id, name, description, order_index)
SELECT t.id, etapa.name, etapa.description, etapa.order_index
FROM public.templates_fases t,
(VALUES
  ('Proposta de valor', 'Definição da proposta de valor única', 1),
  ('Visão de futuro', 'Estabelecimento da visão de futuro', 2),
  ('Plano de ação', 'Criação do plano de ação estratégico', 3),
  ('Criação de linha editorial', 'Desenvolvimento da linha editorial', 4),
  ('Posicionamento', 'Definição do posicionamento final', 5)
) AS etapa(name, description, order_index)
WHERE t.name = 'Posicionamento';

-- Inserir etapas do template Tração
INSERT INTO public.template_etapas (template_id, name, description, order_index)
SELECT t.id, etapa.name, etapa.description, etapa.order_index
FROM public.templates_fases t,
(VALUES
  ('Tráfego e Comercial', 'Construção do funil e planejamento de campanha', 1),
  ('Gestor de tráfego', 'Anúncios com foco em performance', 2),
  ('Comercial', 'Implantação/reestruturação de CRM e processos comerciais', 3)
) AS etapa(name, description, order_index)
WHERE t.name = 'Tração';
```

## Entregáveis da Fase 1
- Projeto inicial configurado e funcional
- Estrutura de pastas completa implementada
- Banco de dados Supabase configurado com todas as tabelas
- Ambiente de desenvolvimento pronto
- Configurações base implementadas
- Dependências instaladas e funcionais

---

# FASE 2: AUTENTICAÇÃO E ESTRUTURA BÁSICA

## Objetivos da Fase 2
- Sistema de autenticação Supabase
- Estrutura de usuários (Admin/Cliente)
- Layout base responsivo
- Navegação principal

## Tarefas da Fase 2

### 2.1 Configuração Supabase
- [ ] **Row Level Security (RLS)**: Configurar políticas
- [ ] **Tabelas principais**: users, clientes, projetos
- [ ] **Autenticação**: Login/logout para ambos perfis
- [ ] **Triggers de auditoria**: Para controle de dados

### 2.2 Layout Base Responsivo
- [ ] **Header profissional**: Logo, navegação, perfil
- [ ] **Sidebar responsiva**: Menu contextual por usuário
- [ ] **Layout principal**: Grid flexível e adaptável
- [ ] **Footer clean**: Links básicos minimalistas

### 2.3 Sistema de Navegação
- [ ] **Desktop**: Sidebar completa com categorias
- [ ] **Tablet**: Sidebar colapsável
- [ ] **Mobile**: Menu hamburger com slide-in
- [ ] **Breadcrumbs**: Navegação secundária

### 2.4 Autenticação e Perfis
- [ ] **Login/logout**: Interface limpa e funcional
- [ ] **Controle de acesso**: Baseado em tipo de usuário
- [ ] **Sessão persistente**: Gerenciamento de tokens
- [ ] **Redirect inteligente**: Baseado em permissões

## Entregáveis da Fase 2
- Sistema de autenticação funcional
- Layout base responsivo implementado
- Navegação adaptativa para todos dispositivos
- Controle de acesso configurado

---

# FASE 3: CRUD E GESTÃO DE DADOS

## Objetivos da Fase 3
- CRUD completo de clientes e projetos
- Interface de gestão para administradores
- Formulários responsivos e robustos
- Validação de dados

## Tarefas da Fase 3

### 3.1 CRUD de Clientes (Admin)
- [ ] **Listar clientes**: Grid responsivo com ações
- [ ] **Adicionar cliente**: Formulário completo validado
- [ ] **Editar cliente**: Interface inline ou modal
- [ ] **Deletar cliente**: Com confirmação e segurança
- [ ] **Gerar credenciais**: Acesso automático para cliente

### 3.2 CRUD de Projetos
- [ ] **Criar projeto**: Associar ao cliente
- [ ] **Seleção de fases**: Templates pré-definidos ou customizadas
- [ ] **Configurador de timeline**: Interface para selecionar/editar fases
- [ ] **Listar projetos**: Por cliente ou geral
- [ ] **Editar projeto**: Metadados e fases do projeto
- [ ] **Deletar projeto**: Com validação de dependências

### 3.3 Gestão de Templates e Fases Customizadas
- [ ] **CRUD de Templates**: Criar, editar, excluir templates de fases
- [ ] **Editor de fases**: Interface drag & drop para organizar etapas
- [ ] **Biblioteca de templates**: Visualização e gestão de templates salvos
- [ ] **Templates por projeto**: Aplicar templates específicos
- [ ] **Duplicação de templates**: Copiar e modificar templates existentes
- [ ] **Preview de timeline**: Visualizar estrutura antes de aplicar

### 3.4 Formulários Responsivos
- [ ] **Inputs adaptativos**: Para todos os dispositivos
- [ ] **Validação em tempo real**: Feedback visual
- [ ] **Campos obrigatórios**: Indicadores claros
- [ ] **Dropdowns responsivos**: Funcionais em mobile
- [ ] **Date pickers**: Adaptativos para touch
- [ ] **Editor de fases**: Interface visual para criar/editar
- [ ] **Seleção múltipla**: Para templates e etapas

### 3.5 Interface de Gestão
- [ ] **Dashboard admin**: Métricas e overview
- [ ] **Cards informativos**: Estatísticas principais
- [ ] **Filtros e busca**: Funcionalidades de pesquisa
- [ ] **Exportação**: Relatórios básicos
- [ ] **Gestão de templates**: Interface administrativa para templates

## Entregáveis da Fase 3
- CRUD completo e funcional
- **Sistema de templates implementado**
- **Editor de fases customizadas**
- Formulários totalmente responsivos
- Interface de gestão profissional
- Sistema de validação robusto

---

# FASE 4: TIMELINE VISUAL E GESTÃO DE STATUS

## Objetivos da Fase 4
- Timeline visual interativo e responsivo
- Sistema flexível de fases customizadas
- Gestão de status e etapas personalizadas
- Cards expansíveis robustos para qualquer estrutura

## Tarefas da Fase 4

### 4.1 Estrutura do Timeline Flexível
- [ ] **Navegação dinâmica**: Abas baseadas nas fases do projeto
- [ ] **Linha temporal adaptável**: Representação visual para qualquer número de etapas
- [ ] **Indicadores de progresso**: Status visuais claros e customizáveis
- [ ] **Responsividade total**: Adaptação para todos dispositivos

### 4.2 Renderização de Fases Customizadas
- [ ] **Timeline dinâmico**: Renderizar qualquer estrutura de fases/etapas
- [ ] **Componente flexível**: Aceitar diferentes quantidades e tipos de etapas
- [ ] **Navegação adaptável**: Menu de fases baseado no projeto específico
- [ ] **Estados personalizados**: Pendente, Em andamento, Concluído para qualquer etapa

### 4.3 Cards Expansíveis Universais
- [ ] **Design robusto**: Conteúdo SEMPRE dentro dos limites
- [ ] **Expansão suave**: Animações profissionais
- [ ] **Responsividade total**: Funcionais em todos dispositivos
- [ ] **Gestão de status**: Interface para alteração de qualquer etapa
- [ ] **Conteúdo dinâmico**: Aceitar diferentes tipos de informações

### 4.4 Timeline Mobile Adaptável
- [ ] **Layout vertical**: Otimizado para scroll com qualquer quantidade de etapas
- [ ] **Interações touch**: Gestos naturais
- [ ] **Cards compactos**: Informações organizadas independente da quantidade
- [ ] **Navegação fluida**: Entre fases customizadas e etapas

### 4.5 Editor Visual de Timeline
- [ ] **Preview em tempo real**: Visualizar timeline durante criação
- [ ] **Drag & drop**: Reordenar fases e etapas
- [ ] **Edição inline**: Modificar nomes e descrições diretamente
- [ ] **Validação visual**: Verificar estrutura antes de salvar

## Entregáveis da Fase 4
- Timeline visual flexível e responsivo
- Sistema de renderização dinâmica
- Gestão de status para estruturas customizadas
- Cards robustos universais
- Interface mobile otimizada
- **Editor visual de timeline implementado**

---

# FASE 5: PERSONALIZAÇÃO E TEMPLATE PROFISSIONAL

## Objetivos da Fase 5
- Template personalizado e profissional
- Sistema de gestão de logo/favicon
- Background personalizado para todas as páginas
- Design system consistente

## Tarefas da Fase 5

### 5.1 Template Profissional Completo
- [ ] **Design system unificado**: Componentes consistentes
- [ ] **Layout robusto**: Todas as páginas padronizadas
- [ ] **Hierarquia visual**: Tipografia e espaçamentos
- [ ] **Micro-interações**: Animações sutis e profissionais

### 5.2 Gestão de Logo e Favicon (SIMPLES)
- [ ] **Upload de logo**: PNG, máx 2MB, preview
- [ ] **Upload de favicon**: PNG/ICO, validação básica
- [ ] **Aplicação dinâmica**: Atualização em tempo real
- [ ] **Interface administrativa**: Área dedicada no painel

### 5.3 Background Personalizado
- [ ] **Background global**: Para todas as páginas do sistema
- [ ] **Padrões adaptáveis**: Que funcionem com todos os conteúdos
- [ ] **Responsividade**: Adaptação para todos dispositivos
- [ ] **Performance**: Otimização para carregamento

### 5.4 Personalização Avançada
- [ ] **Tabela sistema_config**: Configurações dinâmicas
- [ ] **Painel de personalização**: Interface para Master Admin
- [ ] **Preview em tempo real**: Visualização antes de aplicar
- [ ] **Backup de configurações**: Versões anteriores

## Entregáveis da Fase 5
- Template totalmente personalizado
- Sistema de gestão de marca funcional
- Background profissional implementado
- Interface de personalização completa

---

# FASE 6: GESTÃO DE ARQUIVOS E FINALIZAÇÃO

## Objetivos da Fase 6
- Sistema de upload e gestão de arquivos
- Dashboard do cliente
- Otimizações finais
- Testes completos

## Tarefas da Fase 6

### 6.1 Sistema de Arquivos
- [ ] **Upload por etapa**: Associação inteligente
- [ ] **Validação robusta**: Tipos e tamanhos
- [ ] **Visualização**: Preview de arquivos suportados
- [ ] **Download seguro**: Controle de acesso

### 6.2 Dashboard do Cliente
- [ ] **Visualização read-only**: Projetos próprios
- [ ] **Progresso visual**: Status das etapas
- [ ] **Acesso a arquivos**: Download permitido
- [ ] **Notificações**: Updates de progresso

### 6.3 Real-time e Notificações
- [ ] **Supabase subscriptions**: Updates automáticos
- [ ] **Notificações visuais**: Feedback imediato
- [ ] **Sincronização**: Entre admin e cliente
- [ ] **Status em tempo real**: Atualizações instantâneas

### 6.4 Otimizações Finais
- [ ] **Performance**: Otimização de queries
- [ ] **Cache inteligente**: Estratégias de cache
- [ ] **Compressão**: Assets e imagens
- [ ] **SEO básico**: Meta tags e estrutura

## Entregáveis da Fase 6
- Sistema de arquivos completo
- Dashboard cliente funcional
- Real-time implementado
- Sistema otimizado e finalizado

---

# PADRÕES DE DESENVOLVIMENTO (TODAS AS FASES)

## Processo Obrigatório (SEMPRE)
1. **Seguir estrutura de pastas** estabelecida no projeto
2. **Manter padrões de código** TypeScript e React
3. **Implementar responsividade total** em todos elementos
4. **Aplicar paleta de cores** rigorosamente
5. **Testar em múltiplos dispositivos** antes de entregar

## Qualidade de Código
- **TypeScript**: Interfaces e tipos definidos
- **JSDoc comments**: Documentação completa
- **Comentários explicativos**: Em português quando necessário
- **Tratamento de erros**: Robusto e consistente
- **Validação de dados**: Entrada e saída

## Responsividade Universal
- **Todos os componentes**: Adaptativos
- **Formulários**: Campos responsivos
- **Navegação**: Funcional em todos dispositivos
- **Cards**: Sem overflow em qualquer resolução
- **Modais**: Adaptativos para mobile
- **Tabelas**: Responsivas ou alternativas mobile

## Segurança e Performance
- **Row Level Security**: Configuração adequada
- **Sanitização**: Todos os inputs
- **Validação**: Client e server side
- **Otimização**: Assets e queries
- **Cache**: Estratégias inteligentes

## Acessibilidade
- **Contraste adequado**: Textos legíveis
- **Estrutura semântica**: HTML correto
- **Atributos alt**: Para imagens
- **Navegação por teclado**: Funcional
- **Screen readers**: Compatibilidade

## Testes Obrigatórios (Cada Fase)
- [ ] **Funcionalidade**: Todas as features funcionando
- [ ] **Responsividade**: Todos os dispositivos testados
- [ ] **Navegadores**: Cross-browser compatibility
- [ ] **Performance**: Tempos de carregamento
- [ ] **Usabilidade**: Experiência do usuário
- [ ] **Segurança**: Controle de acesso

## Formato de Entrega (Cada Fase)
1. **Componentes novos/modificados**: Código completo
2. **Documentação**: Comentários e JSDoc
3. **Testes realizados**: Checklist preenchido
4. **Screenshots**: Responsividade demonstrada
5. **Notas técnicas**: Decisões e implementações

## Regras Críticas (NUNCA VIOLAR)
- ❌ Usar localStorage ou sessionStorage
- ❌ Cores fora da paleta definida
- ❌ Componentes com overflow de conteúdo
- ❌ Ignorar responsividade em qualquer elemento
- ❌ Criar arquivos desnecessários
- ❌ Over-engineering sem justificativa
- ❌ Quebrar padrões estabelecidos do projeto

## Recursos de Referência
- **Supabase**: https://supabase.com/docs
- **React TypeScript**: Documentação oficial
- **Tailwind CSS**: Classes core apenas
- **Design**: Paleta de cores obrigatória

---

Esta estrutura por fases garante desenvolvimento organizado, implementação consistente e resultado profissional. Cada fase deve ser completada antes de avançar para a próxima, mantendo sempre os padrões de qualidade e responsividade estabelecidos.