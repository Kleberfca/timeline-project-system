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