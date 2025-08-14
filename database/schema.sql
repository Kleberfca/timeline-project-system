-- database/schema.sql
-- Schema completo do banco de dados Supabase
-- Timeline Project System

-- ============================================
-- TABELAS PRINCIPAIS
-- ============================================

-- Tabela de clientes
CREATE TABLE IF NOT EXISTS clientes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    telefone VARCHAR(20),
    empresa VARCHAR(255),
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de usuários (extende auth.users do Supabase)
CREATE TABLE IF NOT EXISTS users (
    id UUID REFERENCES auth.users(id) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    role VARCHAR(20) CHECK (role IN ('admin', 'cliente')) NOT NULL,
    telefone VARCHAR(20),
    cliente_id UUID REFERENCES clientes(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de projetos
CREATE TABLE IF NOT EXISTS projetos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    cliente_id UUID REFERENCES clientes(id) ON DELETE CASCADE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    data_inicio DATE NOT NULL,
    data_fim_prevista DATE,
    ativo BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de fases
CREATE TABLE IF NOT EXISTS fases (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nome VARCHAR(50) UNIQUE NOT NULL CHECK (nome IN ('diagnostico', 'posicionamento', 'tracao')),
    ordem INTEGER NOT NULL
);

-- Tabela de etapas
CREATE TABLE IF NOT EXISTS etapas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    fase_id UUID REFERENCES fases(id) ON DELETE CASCADE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    ordem INTEGER NOT NULL,
    UNIQUE(fase_id, ordem)
);

-- Tabela de timeline do projeto
CREATE TABLE IF NOT EXISTS projeto_timeline (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    projeto_id UUID REFERENCES projetos(id) ON DELETE CASCADE NOT NULL,
    etapa_id UUID REFERENCES etapas(id) ON DELETE CASCADE NOT NULL,
    status VARCHAR(20) CHECK (status IN ('pendente', 'em_andamento', 'concluido')) DEFAULT 'pendente',
    observacoes TEXT,
    data_inicio TIMESTAMP WITH TIME ZONE,
    data_conclusao TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(projeto_id, etapa_id)
);

-- Tabela de arquivos
CREATE TABLE IF NOT EXISTS arquivos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    projeto_timeline_id UUID REFERENCES projeto_timeline(id) ON DELETE CASCADE NOT NULL,
    nome VARCHAR(255) NOT NULL,
    tipo VARCHAR(20) NOT NULL,
    tamanho INTEGER,
    storage_path VARCHAR(500),
    storage_url TEXT,
    bucket_name VARCHAR(100),
    uploaded_by UUID REFERENCES users(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Tabela de configurações do sistema
CREATE TABLE IF NOT EXISTS sistema_config (
    id UUID DEFAULT '00000000-0000-0000-0000-000000000000' PRIMARY KEY,
    logo_url TEXT,
    logo_storage_path VARCHAR(500),
    favicon_url TEXT,
    favicon_storage_path VARCHAR(500),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_by UUID REFERENCES users(id)
);

-- ============================================
-- ÍNDICES
-- ============================================

CREATE INDEX idx_projetos_cliente_id ON projetos(cliente_id);
CREATE INDEX idx_projeto_timeline_projeto_id ON projeto_timeline(projeto_id);
CREATE INDEX idx_projeto_timeline_etapa_id ON projeto_timeline(etapa_id);
CREATE INDEX idx_projeto_timeline_status ON projeto_timeline(status);
CREATE INDEX idx_arquivos_projeto_timeline_id ON arquivos(projeto_timeline_id);
CREATE INDEX idx_etapas_fase_id ON etapas(fase_id);
CREATE INDEX idx_users_cliente_id ON users(cliente_id);

-- ============================================
-- TRIGGERS PARA UPDATED_AT
-- ============================================

-- Função para atualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para cada tabela
CREATE TRIGGER update_clientes_updated_at BEFORE UPDATE ON clientes
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projetos_updated_at BEFORE UPDATE ON projetos
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projeto_timeline_updated_at BEFORE UPDATE ON projeto_timeline
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Habilitar RLS em todas as tabelas
ALTER TABLE clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE fases ENABLE ROW LEVEL SECURITY;
ALTER TABLE etapas ENABLE ROW LEVEL SECURITY;
ALTER TABLE projeto_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE arquivos ENABLE ROW LEVEL SECURITY;
ALTER TABLE sistema_config ENABLE ROW LEVEL SECURITY;

-- Políticas para admin (acesso total)
CREATE POLICY admin_all_clientes ON clientes
    FOR ALL USING (
        auth.uid() IN (
            SELECT id FROM users WHERE role = 'admin'
        )
    );

CREATE POLICY admin_all_projetos ON projetos
    FOR ALL USING (
        auth.uid() IN (
            SELECT id FROM users WHERE role = 'admin'
        )
    );

CREATE POLICY admin_all_timeline ON projeto_timeline
    FOR ALL USING (
        auth.uid() IN (
            SELECT id FROM users WHERE role = 'admin'
        )
    );

CREATE POLICY admin_all_arquivos ON arquivos
    FOR ALL USING (
        auth.uid() IN (
            SELECT id FROM users WHERE role = 'admin'
        )
    );

CREATE POLICY admin_sistema_config ON sistema_config
    FOR ALL USING (
        auth.uid() IN (
            SELECT id FROM users WHERE role = 'admin'
        )
    );

-- Políticas para clientes (acesso restrito)
CREATE POLICY cliente_read_own_data ON clientes
    FOR SELECT USING (
        id IN (
            SELECT cliente_id FROM users WHERE id = auth.uid()
        )
    );

CREATE POLICY cliente_read_own_projetos ON projetos
    FOR SELECT USING (
        cliente_id IN (
            SELECT cliente_id FROM users WHERE id = auth.uid()
        )
    );

CREATE POLICY cliente_read_own_timeline ON projeto_timeline
    FOR SELECT USING (
        projeto_id IN (
            SELECT p.id FROM projetos p
            JOIN users u ON p.cliente_id = u.cliente_id
            WHERE u.id = auth.uid()
        )
    );

CREATE POLICY cliente_read_own_arquivos ON arquivos
    FOR SELECT USING (
        projeto_timeline_id IN (
            SELECT pt.id FROM projeto_timeline pt
            JOIN projetos p ON pt.projeto_id = p.id
            JOIN users u ON p.cliente_id = u.cliente_id
            WHERE u.id = auth.uid()
        )
    );

-- Políticas públicas (read-only)
CREATE POLICY public_read_fases ON fases
    FOR SELECT USING (true);

CREATE POLICY public_read_etapas ON etapas
    FOR SELECT USING (true);

CREATE POLICY public_read_users ON users
    FOR SELECT USING (true);

CREATE POLICY public_read_sistema_config ON sistema_config
    FOR SELECT USING (true);

-- ============================================
-- DADOS INICIAIS
-- ============================================

-- Inserir configuração inicial do sistema
INSERT INTO sistema_config (id) 
VALUES ('00000000-0000-0000-0000-000000000000')
ON CONFLICT (id) DO NOTHING;

-- Inserir fases
INSERT INTO fases (nome, ordem) VALUES 
    ('diagnostico', 1),
    ('posicionamento', 2),
    ('tracao', 3)
ON CONFLICT (nome) DO NOTHING;

-- Commit
COMMIT;