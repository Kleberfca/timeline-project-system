-- database/add-tracao-phase.sql
-- Script para adicionar a fase Tração e suas etapas
-- Execute este script após o schema.sql

-- ============================================
-- INSERIR ETAPAS DA FASE DIAGNÓSTICO
-- ============================================

INSERT INTO etapas (fase_id, nome, ordem)
SELECT 
    f.id,
    etapa.nome,
    etapa.ordem
FROM fases f,
LATERAL (VALUES
    ('Análise da situação atual', 1),
    ('Análise de mercado', 2),
    ('Diagnóstico do processo comercial', 3),
    ('Mapeamento da jornada do cliente', 4),
    ('Avaliação de canais ativos e funil atual', 5),
    ('Persona', 6),
    ('Matriz SWOT', 7),
    ('Benchmark com concorrentes', 8)
) AS etapa(nome, ordem)
WHERE f.nome = 'diagnostico'
ON CONFLICT (fase_id, ordem) DO NOTHING;

-- ============================================
-- INSERIR ETAPAS DA FASE POSICIONAMENTO
-- ============================================

INSERT INTO etapas (fase_id, nome, ordem)
SELECT 
    f.id,
    etapa.nome,
    etapa.ordem
FROM fases f,
LATERAL (VALUES
    ('Proposta de valor', 1),
    ('Visão de futuro', 2),
    ('Plano de ação', 3),
    ('Criação de linha editorial', 4),
    ('Posicionamento', 5)
) AS etapa(nome, ordem)
WHERE f.nome = 'posicionamento'
ON CONFLICT (fase_id, ordem) DO NOTHING;

-- ============================================
-- INSERIR ETAPAS DA FASE TRAÇÃO
-- ============================================

INSERT INTO etapas (fase_id, nome, descricao, ordem)
SELECT 
    f.id,
    etapa.nome,
    etapa.descricao,
    etapa.ordem
FROM fases f,
LATERAL (VALUES
    ('Tráfego e Comercial - Construção do funil', 
     'Desenvolvimento e estruturação do funil de vendas para otimização de conversões', 1),
    
    ('Tráfego e Comercial - Planejamento de campanha', 
     'Planejamento estratégico de campanhas de marketing e tráfego', 2),
    
    ('Gestor de tráfego - Anúncios com foco em performance', 
     'Criação e gestão de anúncios otimizados para performance e conversão', 3),
    
    ('Comercial - Implantação ou reestruturação de CRM', 
     'Implementação ou melhoria do sistema de gestão de relacionamento com cliente', 4),
    
    ('Comercial - Script de prospecção', 
     'Desenvolvimento de scripts eficazes para abordagem e prospecção de clientes', 5),
    
    ('Comercial - Estruturação de pitch comercial por persona', 
     'Criação de apresentações comerciais personalizadas para cada perfil de cliente', 6),
    
    ('Comercial - Diretrizes de argumentação de vendas', 
     'Definição de argumentos e técnicas para superar objeções e fechar vendas', 7),
    
    ('Comercial - Treinamento de time comercial', 
     'Capacitação e desenvolvimento contínuo da equipe de vendas', 8),
    
    ('Comercial - CRM (trabalho de base/conversão)', 
     'Gestão ativa da base de clientes para conversão de não compra e recompra', 9),
    
    ('Comercial - Pesquisa com clientes', 
     'Realização de pesquisas para entender satisfação e necessidades dos clientes', 10)
) AS etapa(nome, descricao, ordem)
WHERE f.nome = 'tracao'
ON CONFLICT (fase_id, ordem) DO NOTHING;

-- ============================================
-- CRIAR USUÁRIO ADMIN PADRÃO (OPCIONAL)
-- ============================================

-- Descomente e ajuste o email/senha se quiser criar um admin padrão
/*
-- Primeiro crie o usuário no Supabase Auth, depois execute:
INSERT INTO users (id, email, nome, role)
VALUES (
    'seu-uuid-aqui', -- UUID do usuário criado no Supabase Auth
    'admin@timeline-project.com',
    'Administrador',
    'admin'
)
ON CONFLICT (id) DO NOTHING;
*/

-- ============================================
-- VERIFICAÇÃO
-- ============================================

-- Query para verificar se tudo foi inserido corretamente
SELECT 
    f.nome as fase,
    f.ordem as fase_ordem,
    COUNT(e.id) as total_etapas
FROM fases f
LEFT JOIN etapas e ON f.id = e.fase_id
GROUP BY f.nome, f.ordem
ORDER BY f.ordem;

-- Commit
COMMIT;