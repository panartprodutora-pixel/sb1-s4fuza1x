# 📋 Guia de Backup - Site Panart Produtora

## 🗂️ Estrutura de Arquivos para Backup

### Arquivos Principais (OBRIGATÓRIOS):
```
📁 Projeto Panart/
├── 📄 package.json
├── 📄 package-lock.json
├── 📄 index.html
├── 📄 vite.config.ts
├── 📄 tailwind.config.js
├── 📄 tsconfig.json
├── 📄 tsconfig.app.json
├── 📄 tsconfig.node.json
├── 📄 postcss.config.js
├── 📄 eslint.config.js
├── 📁 src/
│   ├── 📄 main.tsx
│   ├── 📄 App.tsx
│   ├── 📄 index.css
│   └── 📄 vite-env.d.ts
└── 📁 public/
    ├── 🖼️ LogoBranca;Semfundo.png
    ├── 🖼️ Pato- Filme- Correnteza.png
    └── 🖼️ LOGO PANART PAINEL DE LED.png
```

## 💾 Como Fazer Backup:

### Opção 1: Download pelo Bolt
1. Procure botão "Download" ou "Export" na interface
2. Baixe o arquivo ZIP
3. Extraia em uma pasta no seu computador

### Opção 2: Cópia Manual
1. Crie uma pasta "Panart-Backup" no seu computador
2. Copie cada arquivo listado acima
3. Mantenha a estrutura de pastas

### Opção 3: Git Clone (se disponível)
```bash
git clone [URL-DO-REPOSITORIO]
```

## 🚀 Como Executar Localmente:

### Pré-requisitos:
- Node.js instalado (versão 16+)
- NPM ou Yarn

### Comandos:
```bash
# 1. Navegar para a pasta
cd pasta-do-projeto

# 2. Instalar dependências
npm install

# 3. Executar em desenvolvimento
npm run dev

# 4. Build para produção
npm run build
```

## 📦 Dependências Importantes:
- React 18.3.1
- Vite 5.4.2
- Tailwind CSS 3.4.1
- Lucide React 0.344.0
- EmailJS Browser 4.4.1
- TypeScript 5.5.3

## ⚠️ Arquivos Críticos:
- **src/App.tsx**: Código principal do site
- **src/index.css**: Estilos customizados
- **package.json**: Configurações e dependências
- **public/**: Imagens e assets

## 🔧 Configurações Especiais:
- EmailJS configurado para formulário de contato
- Vimeo integrado para vídeos
- Responsive design com Tailwind
- Animações e modals customizados

## 📞 Suporte:
Se tiver problemas, verifique:
1. Node.js instalado corretamente
2. Todas as dependências instaladas
3. Arquivos de imagem na pasta public/
4. Configurações do EmailJS (se necessário)