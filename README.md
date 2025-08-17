# Sistema Timeline de Projetos

Sistema web flexível para acompanhamento visual de projetos através de timeline customizável.

## 🚀 Fase 1 - Configuração Inicial (CONCLUÍDA)

### ✅ Implementado

- ✅ Projeto React + TypeScript com Vite
- ✅ Configuração Tailwind CSS com paleta de cores da marca
- ✅ Estrutura de pastas completa
- ✅ Dependências principais instaladas
- ✅ Configuração ESLint e Prettier
- ✅ Schema do banco de dados Supabase
- ✅ Templates pré-definidos (Diagnóstico, Posicionamento, Tração)

## 📦 Stack Tecnológico

- **Frontend**: React 18+ com TypeScript
- **Estilização**: Tailwind CSS
- **Banco de Dados**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth com RLS
- **Build Tool**: Vite
- **Roteamento**: React Router DOM

## 🎨 Paleta de Cores

- **Azul Principal**: `#011efe`
- **Cinza Escuro**: `#1a1a1a`
- **Preto**: `#000000`
- **Cinza Médio**: `#515151`
- **Cinza Claro**: `#aaaaaa`
- **Cinza Muito Claro**: `#ededed`

## 📱 Responsividade

- **Desktop (1200px+)**: Layout completo com sidebar
- **Tablet (768-1199px)**: Layout adaptado, sidebar colapsável
- **Mobile (até 767px)**: Menu hamburger, layout vertical
- **Mobile Pequeno (até 480px)**: Layout ultra-compacto

## 🗄️ Estrutura do Banco

### Tabelas Principais
- `users` - Usuários do sistema (admin/client)
- `clientes` - Clientes cadastrados
- `projetos` - Projetos dos clientes
- `templates_fases` - Templates de fases reutilizáveis
- `template_etapas` - Etapas dos templates
- `projeto_fases` - Fases específicas por projeto
- `projeto_etapas` - Etapas específicas por projeto
- `projeto_timeline` - Timeline e status das etapas
- `arquivos` - Arquivos por etapa
- `sistema_config` - Configurações do sistema

## 🏃‍♂️ Como Executar

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente**:
   ```bash
   cp .env.example .env.local
   # Editar .env.local com suas credenciais do Supabase
   ```

3. **Executar o projeto**:
   ```bash
   npm run dev
   ```

## 📋 Próximas Fases

- **Fase 2**: Autenticação e estrutura básica
- **Fase 3**: CRUD e gestão de dados
- **Fase 4**: Timeline visual e gestão de status
- **Fase 5**: Personalização e template profissional
- **Fase 6**: Gestão de arquivos e finalização

## 📖 Documentação

Para instruções detalhadas de implementação, consulte o arquivo `plan.md`.