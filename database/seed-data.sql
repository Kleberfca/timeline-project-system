-- database/seed-data.sql
-- Dados de exemplo para desenvolvimento e testes
-- ATENÇÃO: Execute apenas em ambiente de desenvolvimento!

-- ============================================
-- CRIAR CLIENTE DE EXEMPLO
-- ============================================

INSERT INTO clientes (id, nome, email, telefone, empresa, ativo) VALUES 
    ('11111111-1111-1111-1111-111111111111', 
     'Empresa Exemplo LTDA', 
     'contato@empresa-exemplo.com', 
     '(11) 98765-4321', 
     'Empresa Exemplo', 
     true),
    ('22222222-2222-2222-2222-222222222222', 
     'Tech Solutions SA', 
     'contato@techsolutions.com', 
     '(11) 91234-5678', 
     'Tech Solutions', 
     true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- CRIAR PROJETOS DE EXEMPLO
-- ============================================

INSERT INTO projetos (id, cliente_id, nome, descricao, data_inicio, data_fim_prevista, ativo) VALUES 
    ('33333333-3333-3333-3333-333333333333',
     '11111111-1111-1111-1111-111111111111',
     'Transformação Digital 2025',
     'Projeto completo de transformação digital incluindo diagnóstico, posicionamento e tração.',
     '2025-01-01',
     '2025-12-31',
     true),
    ('44444444-4444-4444-4444-444444444444',
     '22222222-2222-2222-2222-222222222222',
     'Expansão de Mercado',
     'Estratégia de expansão para novos mercados com foco em resultados.',
     '2025-02-01',
     '2025-08-31',
     true)
ON CONFLICT (id) DO NOTHING;

-- ============================================
-- CRIAR TIMELINE PARA O PRIMEIRO PROJETO
-- ============================================

-- Inserir timeline para todas as etapas do primeiro projeto
INSERT INTO projeto_timeline (projeto_id, etapa_id, status, observacoes, data_inicio, data_conclusao)
SELECT 
    '33333333-3333-3333-3333-333333333333' as projeto_id,
    e.id as etapa_id,
    CASE 
        WHEN e.ordem <= 3 AND f.nome = 'diagnostico' THEN 'concluido'
        WHEN e.ordem = 4 AND f.nome = 'diagnostico' THEN 'em_andamento'
        ELSE 'pendente'
    END as status,
    CASE 
        WHEN e.ordem <= 3 AND f.nome = 'diagnostico' THEN 'Etapa concluída com sucesso.'
        WHEN e.ordem = 4 AND f.nome = 'diagnostico' THEN 'Em processo de mapeamento.'
        ELSE NULL
    END as observacoes,
    CASE 
        WHEN e.ordem <= 4 AND f.nome = 'diagnostico' THEN '2025-01-01'::timestamp
        ELSE NULL
    END as data_inicio,
    CASE 
        WHEN e.ordem <= 3 AND f.nome = 'diagnostico' THEN '2025-01-15'::timestamp
        ELSE NULL
    END as data_conclusao
FROM etapas e
JOIN fases f ON e.fase_id = f.id
ON CONFLICT (projeto_id, etapa_id) DO NOTHING;

-- ============================================
-- CRIAR TIMELINE PARA O SEGUNDO PROJETO
-- ============================================

INSERT INTO projeto_timeline (projeto_id, etapa_id, status, observacoes)
SELECT 
    '44444444-4444-4444-4444-444444444444' as projeto_id,
    e.id as etapa_id,
    'pendente' as status,
    NULL as observacoes
FROM etapas e
ON CONFLICT (projeto_id, etapa_id) DO NOTHING;

-- ============================================
-- INSTRUÇÕES PARA CRIAR USUÁRIOS
-- ============================================

/*
Para criar usuários de teste, você precisa:

1. Criar o usuário no Supabase Auth através do dashboard ou API
2. Anotar o UUID do usuário criado
3. Inserir o registro na tabela users

Exemplo para criar um admin:
-----------------------------
INSERT INTO users (id, email, nome, role, telefone) VALUES 
    ('uuid-do-usuario-criado', 
     'admin@timeline-project.com', 
     'Administrador do Sistema', 
     'admin',
     '(11) 99999-9999');

Exemplo para criar um cliente:
------------------------------
INSERT INTO users (id, email, nome, role, cliente_id) VALUES 
    ('uuid-do-usuario-criado', 
     'cliente@empresa-exemplo.com', 
     'João Silva', 
     'cliente',
     '11111111-1111-1111-1111-111111111111');

IMPORTANTE: O UUID deve corresponder ao ID do usuário criado no Supabase Auth!
*/

-- ============================================
-- VERIFICAÇÃO DOS DADOS
-- ============================================

-- Query para verificar clientes inseridos
SELECT * FROM clientes;

-- Query para verificar projetos inseridos
SELECT 
    p.nome as projeto,
    c.nome as cliente,
    p.ativo,
    p.data_inicio
FROM projetos p
JOIN clientes c ON p.cliente_id = c.id;

-- Query para verificar timeline
SELECT 
    p.nome as projeto,
    f.nome as fase,
    e.nome as etapa,
    pt.status,
    pt.observacoes
FROM projeto_timeline pt
JOIN projetos p ON pt.projeto_id = p.id
JOIN etapas e ON pt.etapa_id = e.id
JOIN fases f ON e.fase_id = f.id
ORDER BY p.nome, f.ordem, e.ordem;

-- Commit
COMMIT;