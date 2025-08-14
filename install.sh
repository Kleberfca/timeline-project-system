#!/bin/bash

# Script de instalação do Timeline Project System
# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  Timeline Project System - Instalação  ${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# Verificar Node.js
echo -e "${YELLOW}Verificando Node.js...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}Node.js não encontrado! Por favor, instale Node.js 18+${NC}"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}Node.js versão 18+ é necessária. Versão atual: $(node -v)${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v) encontrado${NC}"

# Verificar NPM
echo -e "${YELLOW}Verificando NPM...${NC}"
if ! command -v npm &> /dev/null; then
    echo -e "${RED}NPM não encontrado!${NC}"
    exit 1
fi
echo -e "${GREEN}✓ NPM $(npm -v) encontrado${NC}"

# Instalar dependências
echo ""
echo -e "${YELLOW}Instalando dependências...${NC}"
npm install

# Criar arquivo .env se não existir
if [ ! -f .env ]; then
    echo ""
    echo -e "${YELLOW}Criando arquivo .env...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ Arquivo .env criado${NC}"
    echo -e "${YELLOW}⚠️  Configure suas variáveis de ambiente no arquivo .env${NC}"
fi

# Criar diretórios necessários
echo ""
echo -e "${YELLOW}Criando estrutura de diretórios...${NC}"
mkdir -p src/components/Layout
mkdir -p src/components/Timeline
mkdir -p src/components/FileUpload
mkdir -p src/components/SystemConfig
mkdir -p src/pages/admin
mkdir -p src/pages/cliente
mkdir -p src/contexts
mkdir -p src/hooks
mkdir -p src/lib
mkdir -p src/services
mkdir -p src/styles
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/layouts
mkdir -p database

echo -e "${GREEN}✓ Estrutura de diretórios criada${NC}"

# Criar arquivo de estilos timeline.css se não existir
if [ ! -f src/styles/timeline.css ]; then
    echo ""
    echo -e "${YELLOW}Criando arquivo timeline.css...${NC}"
    touch src/styles/timeline.css
    echo "/* Timeline styles */" > src/styles/timeline.css
    echo -e "${GREEN}✓ Arquivo timeline.css criado${NC}"
fi

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}        Instalação Concluída!           ${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${YELLOW}Próximos passos:${NC}"
echo -e "1. Configure as variáveis de ambiente no arquivo .env"
echo -e "2. Configure o Supabase (crie projeto e execute o schema.sql)"
echo -e "3. Execute: ${GREEN}npm run dev${NC} para iniciar o desenvolvimento"
echo ""
echo -e "${GREEN}Documentação disponível em README.md${NC}"