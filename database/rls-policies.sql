-- Configuração Row Level Security (RLS) para todas as tabelas

-- Habilitar RLS em todas as tabelas
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clientes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.templates_fases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.template_etapas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projeto_fases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projeto_etapas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projeto_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.arquivos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sistema_config ENABLE ROW LEVEL SECURITY;

-- Políticas para tabela users
-- Admins podem ver todos os usuários, clientes apenas seus próprios dados
CREATE POLICY "users_select_policy" ON public.users
  FOR SELECT USING (
    auth.uid() = id OR 
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "users_insert_policy" ON public.users
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "users_update_policy" ON public.users
  FOR UPDATE USING (
    auth.uid() = id OR 
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para tabela clientes
-- Admins podem ver todos os clientes, clientes apenas seus próprios dados
CREATE POLICY "clientes_select_policy" ON public.clientes
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    user_id = auth.uid()
  );

CREATE POLICY "clientes_insert_policy" ON public.clientes
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "clientes_update_policy" ON public.clientes
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "clientes_delete_policy" ON public.clientes
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para tabela projetos
-- Admins podem ver todos os projetos, clientes apenas seus próprios projetos
CREATE POLICY "projetos_select_policy" ON public.projetos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    EXISTS (
      SELECT 1 FROM public.clientes 
      WHERE id = client_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "projetos_insert_policy" ON public.projetos
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projetos_update_policy" ON public.projetos
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projetos_delete_policy" ON public.projetos
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para templates_fases
-- Admins podem gerenciar todos os templates, clientes podem apenas visualizar templates padrão
CREATE POLICY "templates_fases_select_policy" ON public.templates_fases
  FOR SELECT USING (
    is_default = true OR
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "templates_fases_insert_policy" ON public.templates_fases
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "templates_fases_update_policy" ON public.templates_fases
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "templates_fases_delete_policy" ON public.templates_fases
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) AND is_default = false
  );

-- Políticas para template_etapas
-- Segue as mesmas regras dos templates_fases
CREATE POLICY "template_etapas_select_policy" ON public.template_etapas
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.templates_fases tf
      WHERE tf.id = template_id AND (
        tf.is_default = true OR
        EXISTS (
          SELECT 1 FROM public.users 
          WHERE id = auth.uid() AND user_type = 'admin'
        )
      )
    )
  );

CREATE POLICY "template_etapas_insert_policy" ON public.template_etapas
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "template_etapas_update_policy" ON public.template_etapas
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "template_etapas_delete_policy" ON public.template_etapas
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para projeto_fases
-- Admins podem gerenciar todas as fases, clientes podem visualizar apenas de seus projetos
CREATE POLICY "projeto_fases_select_policy" ON public.projeto_fases
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    EXISTS (
      SELECT 1 FROM public.projetos p
      JOIN public.clientes c ON p.client_id = c.id
      WHERE p.id = projeto_id AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "projeto_fases_insert_policy" ON public.projeto_fases
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_fases_update_policy" ON public.projeto_fases
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_fases_delete_policy" ON public.projeto_fases
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para projeto_etapas
-- Seguem as mesmas regras das projeto_fases
CREATE POLICY "projeto_etapas_select_policy" ON public.projeto_etapas
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    EXISTS (
      SELECT 1 FROM public.projeto_fases pf
      JOIN public.projetos p ON pf.projeto_id = p.id
      JOIN public.clientes c ON p.client_id = c.id
      WHERE pf.id = projeto_fase_id AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "projeto_etapas_insert_policy" ON public.projeto_etapas
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_etapas_update_policy" ON public.projeto_etapas
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_etapas_delete_policy" ON public.projeto_etapas
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para projeto_timeline
-- Admins podem gerenciar todos os timelines, clientes podem visualizar apenas de seus projetos
CREATE POLICY "projeto_timeline_select_policy" ON public.projeto_timeline
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    EXISTS (
      SELECT 1 FROM public.projetos p
      JOIN public.clientes c ON p.client_id = c.id
      WHERE p.id = projeto_id AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "projeto_timeline_insert_policy" ON public.projeto_timeline
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_timeline_update_policy" ON public.projeto_timeline
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "projeto_timeline_delete_policy" ON public.projeto_timeline
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para arquivos
-- Admins podem gerenciar todos os arquivos, clientes podem visualizar apenas de seus projetos
CREATE POLICY "arquivos_select_policy" ON public.arquivos
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    ) OR
    EXISTS (
      SELECT 1 FROM public.projeto_etapas pe
      JOIN public.projeto_fases pf ON pe.projeto_fase_id = pf.id
      JOIN public.projetos p ON pf.projeto_id = p.id
      JOIN public.clientes c ON p.client_id = c.id
      WHERE pe.id = projeto_etapa_id AND c.user_id = auth.uid()
    )
  );

CREATE POLICY "arquivos_insert_policy" ON public.arquivos
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "arquivos_update_policy" ON public.arquivos
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "arquivos_delete_policy" ON public.arquivos
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

-- Políticas para sistema_config
-- Apenas admins podem acessar configurações do sistema
CREATE POLICY "sistema_config_select_policy" ON public.sistema_config
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "sistema_config_insert_policy" ON public.sistema_config
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "sistema_config_update_policy" ON public.sistema_config
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );

CREATE POLICY "sistema_config_delete_policy" ON public.sistema_config
  FOR DELETE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE id = auth.uid() AND user_type = 'admin'
    )
  );