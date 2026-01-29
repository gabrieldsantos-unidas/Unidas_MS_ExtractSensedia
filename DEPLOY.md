# 🚀 Instruções de Deploy no GitHub Pages

## Passo a passo

### 1. Criar repositório no GitHub

1. Acesse [GitHub](https://github.com) e faça login
2. Clique em "New repository"
3. Nome do repositório: `Unidas_MS_ExtractSensedia`
4. Deixe como público ou privado (conforme preferência)
5. **NÃO** inicialize com README, .gitignore ou licença
6. Clique em "Create repository"

### 2. Enviar código para o GitHub

No terminal, dentro da pasta do projeto, execute:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/[SEU-USUARIO]/Unidas_MS_ExtractSensedia.git
git push -u origin main
```

Substitua `[SEU-USUARIO]` pelo seu nome de usuário do GitHub.

### 3. Fazer deploy no GitHub Pages

```bash
npm run deploy
```

Este comando irá:
- Criar um build de produção da aplicação
- Publicar o conteúdo no branch `gh-pages`

### 4. Configurar GitHub Pages

1. Vá até o repositório no GitHub
2. Clique em "Settings" (Configurações)
3. No menu lateral, clique em "Pages"
4. Em "Source", selecione:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
5. Clique em "Save"

### 5. Acessar a aplicação

Aguarde 2-3 minutos e acesse:

```
https://[SEU-USUARIO].github.io/Unidas_MS_ExtractSensedia/
```

## Atualizações futuras

Para publicar novas versões:

```bash
git add .
git commit -m "Descrição da atualização"
git push origin main
npm run deploy
```

## ⚠️ Importante

- Sempre execute `npm run deploy` após fazer alterações no código
- O deploy pode levar alguns minutos para ficar visível
- Se encontrar erro 404, aguarde alguns minutos e limpe o cache do navegador

## 🔧 Troubleshooting

### A página não carrega
- Verifique se o branch `gh-pages` foi criado
- Confirme que o GitHub Pages está configurado corretamente
- Limpe o cache do navegador (Ctrl + Shift + Delete)

### Erro ao fazer deploy
- Verifique se o comando `npm run build` funciona sem erros
- Confirme que você tem permissões de escrita no repositório
- Tente executar `git push origin --delete gh-pages` e faça o deploy novamente
