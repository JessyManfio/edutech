# EduTech – Portal de Cadastro e Consulta (ODS 4)

Projeto de extensão que integra **Front‑end (HTML + Bootstrap + JS)** com **API REST (Node.js/Express)**, foco em **UX inclusiva** e **KPIs**.

## ✅ Pré‑requisitos
- Node.js 18+ (https://nodejs.org)
- Navegador moderno (Chrome/Edge/Firefox)

## ▶️ Como rodar
```bash
npm install
npm start
# Abra: http://localhost:3000
```
> O servidor sobe a API e serve os arquivos da pasta `public/`.

## 📁 Estrutura
```
/edutech
  /api
    server.js        # API Express
    db.json          # "banco" local
  /public
    index.html       # Home/ODS
    cadastro.html    # Formulário
    lista.html       # Tabela/listagem
    relatorios.html  # KPIs
    /css/styles.css
    /js/cadastro.js
    /js/lista.js
    /js/kpis.js
  package.json
  README.md
```

## 🔗 Endpoints da API
- `GET /api/beneficiarios`
- `POST /api/beneficiarios`
- `PUT /api/beneficiarios/:id`
- `DELETE /api/beneficiarios/:id`

## 🧪 Teste rápido com curl
```bash
curl -X POST http://localhost:3000/api/beneficiarios   -H "Content-Type: application/json"   -d '{"nome":"Ana","documento":"123.456.789-00","contato":"ana@mail.com","projeto":"Reforço","status":"Ativo"}'
```

## ♿ Acessibilidade (usada no projeto)
- Alto contraste e foco visível
- Labels associadas e ARIA
- Tamanho de fonte ≥ 16px
- Navegação por teclado

## 📊 KPIs sugeridos
- Tempo de cadastro (meta ≤ 60s)
- Taxa de sucesso (≥ 90%)
- Erros de validação (≤ 5%)
- CSAT (≥ 4/5)

## 📝 Licença
MIT
