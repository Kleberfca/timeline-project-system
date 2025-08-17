-- Configuração inicial do banco de dados

-- Habilitar extensões necessárias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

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

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_clientes_updated_at BEFORE UPDATE ON public.clientes 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projetos_updated_at BEFORE UPDATE ON public.projetos 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_templates_fases_updated_at BEFORE UPDATE ON public.templates_fases 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projeto_fases_updated_at BEFORE UPDATE ON public.projeto_fases 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projeto_etapas_updated_at BEFORE UPDATE ON public.projeto_etapas 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projeto_timeline_updated_at BEFORE UPDATE ON public.projeto_timeline 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_sistema_config_updated_at BEFORE UPDATE ON public.sistema_config 
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();