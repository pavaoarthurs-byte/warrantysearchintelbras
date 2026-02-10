# 📊 Como Atualizar os Dados de Garantia

O arquivo `public/warranty-data.json` contém todos os produtos e suas informações de garantia. Siga os passos abaixo para adicionar seus ~1800 produtos:

## 📋 Formato Esperado

O arquivo deve conter um JSON com a seguinte estrutura:

```json
[
  {
    "id": "FX 1500",
    "name": "Roteador FX 1500 AC1200",
    "guaranteeType": "Garantia do Distribuidor",
    "category": "Roteadores",
    "guaranteeMonths": 24
  },
  {
    "id": "iMESH 30",
    "name": "Wi-Fi Router Mesh iMesh 30",
    "guaranteeType": "Garantia do Distribuidor",
    "category": "Roteadores",
    "guaranteeMonths": 24
  }
]
```

## 5️⃣ Colunas Esperadas (conforme seu PDF)

1. **id** - Código do produto (coluna "ID")
2. **name** - Nome do produto (coluna "Nome do produto")
3. **guaranteeType** - Tipo de garantia (coluna "Política de pós-venda do distribuidor")
4. **category** - Categoria (coluna "Unidade")
5. **guaranteeMonths** - Tempo em meses (coluna "Garantia")

## 🔄 Como Converter o PDF para JSON

### Opção 1: Copiar e Colar Dados
1. Abra o PDF no navegador ou leitor
2. Selecione e copie as linhas da tabela
3. Use um conversor online como:
   - https://www.convertcsv.com/csv-to-json.htm
   - https://tableconvert.com/

### Opção 2: Exportar como CSV
1. Abra o PDF em um editor (LibreOffice Calc, Excel, Google Sheets)
2. Selecione a tabela
3. Copie e cole em uma planilha
4. Exporte como CSV
5. Use conversor CSV→JSON

### Opção 3: Uso de Script
Se você tem `pdftotext` instalado no Windows, crie um arquivo `populate-warranty.js`:

```javascript
const fs = require('fs');

// Copie e cole seus dados aqui como um array de objetos
const products = [
  { id: "FX 1500", name: "Roteador FX 1500", guaranteeType: "Distribuidor", category: "Roteadores", guaranteeMonths: 24 },
  // ... adicione 1800 produtos aqui
];

// Salve no arquivo JSON
fs.writeFileSync(
  'public/warranty-data.json',
  JSON.stringify(products, null, 2)
);

console.log(`✓ ${products.length} produtos importados!`);
```

Depois execute: `node populate-warranty.js`

## ✅ Validação

Após atualizar o JSON:

1. Verifique se o arquivo `public/warranty-data.json` existe
2. Valide o JSON: https://jsonlint.com/
3. Reinicie o servidor: `npm run dev`
4. Teste a busca na aplicação

## 💾 Arquivo Atual

**Localização:** `public/warranty-data.json`

**Tamanho esperado:** ~1800 produtos × 5 campos cada

**Exemplo:** Com 1800 produtos:
```
[
  { "id": "FX 1500", "name": "...", ... },
  { "id": "iMESH 30", "name": "...", ... },
  ...
  (1800 entradas)
]
```

## 🔍 Verificação da Aplicação

Após adicionar os dados:
- A aplicação mostrará: "📊 1800 produtos disponíveis no banco de dados"
- Você conseguirá pesquisar por qualquer código ou nome

## 📞 Suporte

Se tiver dúvidas na formatação:
1. Verifique se cada produto tem as 5 colunas obrigatórias
2. Certifique-se que `guaranteeMonths` é um número
3. Use aspas duplas nos strings
4. Valide o JSON em jsonlint.com

---

**Próximo passo:** Forneça os dados e atualize `public/warranty-data.json`! 🚀
