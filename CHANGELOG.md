# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.0.0] - 2025-01-01

### 🎉 Lançamento Inicial

#### ✨ Adicionado
- **Sistema de autenticação** com Supabase Auth
- **Dashboard administrativo** com métricas visuais
- **Gestão de clientes** (CRUD completo)
- **Gestão de projetos** (CRUD completo)
- **Timeline visual interativa** com 3 fases:
  - Diagnóstico (8 etapas)
  - Posicionamento (5 etapas)
  - Tração (10 etapas)
- **Upload de arquivos** com Supabase Storage
- **Sistema de notificações** toast profissional
- **Configuração de logo e favicon**
- **Design responsivo** para todos os dispositivos
- **Menu hamburger** para mobile
- **Paleta de cores** profissional
- **Animações e transições** suaves
- **Error Boundary** para tratamento de erros
- **Loading states** com skeleton e spinners
- **Row Level Security** no Supabase

#### 🎨 Design System
- Paleta de cores da marca
- Componentes reutilizáveis
- Tipografia consistente
- Sombras sutis e profissionais
- Bordas arredondadas padronizadas

#### 📱 Responsividade
- Mobile (<640px)
- Tablet (640-1024px)
- Desktop (1024-1280px)
- Wide (>1280px)

#### 🔧 Tecnologias
- React 18 com TypeScript
- Tailwind CSS
- Supabase (Auth, Database, Storage)
- Vite
- React Router v6

#### 📝 Documentação
- README completo
- Guia de instalação
- Documentação de API
- Exemplos de uso

### 🐛 Correções
- Removido Google Drive (não mais utilizado)
- Corrigido overflow em cards mobile
- Ajustado timeline para 3 fases
- Melhorado performance de queries

### 🔄 Mudanças
- Migrado de Google Drive para Supabase Storage
- Refatorado sistema de upload
- Otimizado bundle size
- Melhorado estrutura de pastas

### 🗑️ Removido
- Integração com Google Drive
- Arquivos duplicados
- Dependências não utilizadas

---

## Convenções

### Tipos de mudanças
- `Added` para novos recursos
- `Changed` para mudanças em funcionalidades existentes
- `Deprecated` para recursos que serão removidos
- `Removed` para recursos removidos
- `Fixed` para correções de bugs
- `Security` para vulnerabilidades

### Versionamento
- MAJOR: mudanças incompatíveis na API
- MINOR: funcionalidades adicionadas de forma compatível
- PATCH: correções de bugs compatíveis