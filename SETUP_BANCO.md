# 🚗 Configuração do Banco de Dados - Rafa Veículos

## Problema Identificado

O sistema estava funcionando apenas com dados em memória (mockVehicles). Quando você adicionava um veículo, ele aparecia na tela, mas ao recarregar a página, os dados voltavam ao estado inicial porque não estavam sendo salvos no banco de dados.

## ✅ Solução Implementada

1. ✅ Criada migration SQL para criar a tabela `vehicles` no Supabase
2. ✅ Atualizado componente `Vehicles.tsx` para usar Supabase
3. ✅ Implementado carregamento de veículos do banco
4. ✅ Implementado salvamento de novos veículos no banco
5. ✅ Implementado exclusão de veículos do banco

## 📋 Passos para Conectar o Banco

### 1. Aplicar a Migration no Supabase

Você precisa executar a migration SQL no seu banco Supabase. Existem duas formas:

#### Opção A: Via Supabase Dashboard (Recomendado)

1. Acesse o [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **SQL Editor**
4. Copie o conteúdo do arquivo `supabase/migrations/20250116000000_create_vehicles_table.sql`
5. Cole no editor SQL e clique em **Run**

#### Opção B: Via CLI do Supabase

Se você tem o Supabase CLI instalado:

```bash
supabase db push
```

### 2. Verificar Variáveis de Ambiente

Certifique-se de que você tem as variáveis de ambiente configuradas no arquivo `.env`:

```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_PUBLISHABLE_KEY=sua_chave_publica
```

### 3. Testar a Conexão

1. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

2. Acesse a área admin (clique 3 vezes na logo)
3. Vá em **Veículos**
4. Tente adicionar um novo veículo
5. Recarregue a página - o veículo deve continuar lá! ✅

## 🔍 Verificando se Funcionou

Se tudo estiver correto, você verá:
- ✅ Veículos sendo carregados do banco (não mais dos mocks)
- ✅ Novos veículos sendo salvos permanentemente
- ✅ Veículos permanecendo após recarregar a página
- ✅ Mensagens de sucesso ao adicionar/remover veículos

## ⚠️ Possíveis Problemas

### Erro: "relation 'vehicles' does not exist"
**Solução:** A migration ainda não foi aplicada. Execute o passo 1 acima.

### Erro: "permission denied for table vehicles"
**Solução:** Verifique se o usuário logado tem permissão de admin. As políticas RLS só permitem que admins insiram/atualizem/deletem veículos.

### Erro: "Invalid API key"
**Solução:** Verifique se as variáveis de ambiente estão corretas no arquivo `.env`.

## 📝 Estrutura da Tabela

A tabela `vehicles` foi criada com os seguintes campos:

- `id` (UUID) - Identificador único
- `make` (TEXT) - Marca do veículo
- `model` (TEXT) - Modelo do veículo
- `year` (INTEGER) - Ano
- `mileage` (INTEGER) - Quilometragem
- `engine` (TEXT) - Motor
- `transmission` (ENUM) - 'Automático' ou 'Manual'
- `price` (DECIMAL) - Preço
- `description` (TEXT) - Descrição
- `images` (TEXT[]) - Array de URLs das imagens
- `status` (ENUM) - 'Disponível' ou 'Vendido'
- `view_count` (INTEGER) - Contador de visualizações
- `featured` (BOOLEAN) - Se é destaque
- `created_at` (TIMESTAMP) - Data de criação
- `updated_at` (TIMESTAMP) - Data de atualização

## 🎉 Pronto!

Agora seu sistema está totalmente integrado com o banco de dados Supabase. Todos os veículos serão salvos permanentemente!


