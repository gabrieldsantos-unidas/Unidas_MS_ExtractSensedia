#!/bin/bash

echo "🚀 Configurando Git e fazendo deploy inicial..."
echo ""

# Verifica se o usuário forneceu o nome de usuário do GitHub
if [ -z "$1" ]; then
    echo "❌ Erro: Forneça seu nome de usuário do GitHub"
    echo "Uso: ./setup-git.sh SEU-USUARIO-GITHUB"
    exit 1
fi

GITHUB_USER=$1
REPO_NAME="Unidas_MS_ExtractSensedia"

echo "📝 Inicializando repositório Git..."
git init

echo "➕ Adicionando arquivos..."
git add .

echo "💾 Fazendo commit inicial..."
git commit -m "Initial commit: Conversor JSON Sensedia para Excel"

echo "🌿 Criando branch main..."
git branch -M main

echo "🔗 Adicionando remote origin..."
git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"

echo "⬆️ Fazendo push para o GitHub..."
git push -u origin main

echo "🚀 Fazendo deploy no GitHub Pages..."
npm run deploy

echo ""
echo "✅ Setup concluído!"
echo ""
echo "📋 Próximos passos:"
echo "1. Acesse: https://github.com/$GITHUB_USER/$REPO_NAME/settings/pages"
echo "2. Em 'Source', selecione o branch 'gh-pages'"
echo "3. Clique em 'Save'"
echo ""
echo "🌐 Sua aplicação estará disponível em:"
echo "https://$GITHUB_USER.github.io/$REPO_NAME/"
echo ""
