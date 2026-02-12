# 📋 Estrutura de Papéis (Roles) - Confirmação

## ✅ Como os Papéis Estão Armazenados

### Tabela: `public.user_roles`

| Coluna | Tipo | Descrição |
|--------|------|-----------|
| `id` | UUID | Chave primária (gerada automaticamente) |
| `user_id` | UUID | Referência ao usuário em `auth.users` |
| `role` | app_role (ENUM) | Papel do usuário: 'admin' ou 'user' |
| `created_at` | TIMESTAMP | Data de criação do registro |

### Enum: `public.app_role`

Valores possíveis:
- `'admin'` - Administrador (pode gerenciar veículos)
- `'user'` - Usuário comum (apenas visualização)

### Função: `public.has_role(_user_id UUID, _role app_role)`

**Parâmetros:**
- `_user_id`: UUID do usuário
- `_role`: Papel a verificar ('admin' ou 'user')

**Retorna:** BOOLEAN (true se o usuário tem o papel, false caso contrário)

**Lógica:**
```sql
SELECT EXISTS (
  SELECT 1
  FROM public.user_roles
  WHERE user_id = _user_id
    AND role = _role
)
```

## 🔍 Como Verificar se um Usuário é Admin

A função `has_role` verifica na tabela `user_roles` se existe um registro onde:
- `user_id` = ID do usuário logado (`auth.uid()`)
- `role` = 'admin'

## 📝 Exemplo de Uso nas Políticas RLS

```sql
-- Exemplo: Só admins podem inserir veículos
CREATE POLICY "Admins can insert vehicles"
ON public.vehicles FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'));
```

## ✅ Confirmação

**Tabela de roles:** `public.user_roles`  
**Coluna de usuário:** `user_id` (UUID)  
**Coluna de papel:** `role` (app_role ENUM)  
**Função de verificação:** `public.has_role(user_id, role)`  

**Tudo está configurado corretamente!** ✅


