# Unidas MS ExtractSensedia

Aplicação web para extrair dados de logs do Sensedia API Gateway e exportar para Excel.

## 📋 Sobre

Esta aplicação processa arquivos JSON do Sensedia API Gateway e extrai automaticamente:
- **DATA/HORA**: Timestamp da requisição
- **URL**: Endpoint da API chamado
- **MÉTODO**: Verbo HTTP (POST, GET, PUT, DELETE, etc.)
- **BODY**: Corpo da requisição

Os dados extraídos são exportados para uma planilha Excel formatada.

## 🚀 Como usar

1. Acesse a aplicação em: [https://[seu-usuario].github.io/Unidas_MS_ExtractSensedia/](https://[seu-usuario].github.io/Unidas_MS_ExtractSensedia/)
2. Faça upload do arquivo JSON do Sensedia
3. Visualize os dados extraídos na tabela
4. Clique em "Exportar para Excel" para baixar a planilha

## 💻 Desenvolvimento

### Pré-requisitos
- Node.js 18+
- npm

### Instalação

```bash
npm install
```

### Executar localmente

```bash
npm run dev
```

### Build para produção

```bash
npm run build
```

## 📦 Deploy no GitHub Pages

### Setup automatizado (recomendado)

#### Linux/Mac:
```bash
./setup-git.sh SEU-USUARIO-GITHUB
```

#### Windows:
```bash
setup-git.bat SEU-USUARIO-GITHUB
```

O script irá:
1. Inicializar o repositório Git
2. Fazer commit inicial
3. Configurar o remote origin
4. Fazer push para o GitHub
5. Fazer deploy no GitHub Pages

Após executar o script, acesse as configurações do repositório e ative o GitHub Pages no branch `gh-pages`.

### Setup manual

1. **Criar repositório no GitHub** com o nome `Unidas_MS_ExtractSensedia`

2. **Configurar Git e fazer push:**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/Unidas_MS_ExtractSensedia.git
git push -u origin main
```

3. **Deploy no GitHub Pages:**
```bash
npm run deploy
```

4. **Configurar GitHub Pages:**
   - Vá até Settings → Pages
   - Selecione branch `gh-pages`
   - Clique em "Save"

### Atualizações futuras

```bash
git add .
git commit -m "Descrição da atualização"
git push
npm run deploy
```

A aplicação estará disponível em:
`https://[seu-usuario].github.io/Unidas_MS_ExtractSensedia/`

## 🛠️ Tecnologias

- **React** - Framework UI
- **TypeScript** - Linguagem
- **Vite** - Build tool
- **Tailwind CSS** - Estilização
- **XLSX** - Geração de arquivos Excel
- **Lucide React** - Ícones

## 📄 Formato do JSON

O arquivo JSON deve seguir o formato do Sensedia API Gateway:

```json
{
  "hits": {
    "hits": [
      {
        "_source": {
          "@timestamp": "2026-01-19T14:16:09.715193Z",
          "http.url": "https://api.exemplo.com/v1/endpoint",
          "http.method": "POST",
          "sensedia.trace": "[{\"data\":{\"log\":{\"url\":\"...\",\"method\":\"...\",\"body\":\"...\"}}}]"
        }
      }
    ]
  }
}
```

## 🔒 Privacidade

Todo o processamento é feito localmente no navegador. Nenhum dado é enviado para servidores externos.

## 📝 Licença

Este projeto é de uso interno da Unidas.
