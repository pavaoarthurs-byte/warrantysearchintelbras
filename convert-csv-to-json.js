const fs = require('fs');
const path = require('path');

const csvPath = path.join(__dirname, 'Fonte.csv');
const jsonPath = path.join(__dirname, 'public', 'warranty-data.json');

function convertCSVToJSON() {
  try {
    console.log('📄 Lendo CSV: Fonte.csv');
    
    if (!fs.existsSync(csvPath)) {
      console.error('❌ Arquivo não encontrado:', csvPath);
      process.exit(1);
    }

    // Read CSV file
    const csvData = fs.readFileSync(csvPath, 'utf-8');
    console.log('✓ Arquivo CSV lido com sucesso');
    
    // Split into lines
    const lines = csvData.split('\n').filter(line => line.trim().length > 0);
    
    console.log(`📊 Total de linhas: ${lines.length}`);
    
    // Parse CSV respecting quotes
    function parseCSVLine(line) {
      const result = [];
      let current = '';
      let inQuotes = false;
      
      for (let i = 0; i < line.length; i++) {
        const char = line[i];
        const nextChar = line[i + 1];
        
        if (char === '"') {
          if (inQuotes && nextChar === '"') {
            current += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === ',' && !inQuotes) {
          result.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      result.push(current.trim());
      return result;
    }
    
    // Extract header from line 2 (line 1 is title)
    const headerLine = parseCSVLine(lines[1]);
    const header = headerLine.map((h, idx) => ({
      index: idx,
      name: h.toLowerCase()
    }));
    
    console.log('\n📋 Colunas encontradas:');
    header.slice(0, 6).forEach(col => {
      console.log(`  ${col.index}: "${col.name}"`);
    });
    
    // Find column indices
    const idCol = header.find(h => h.name.includes('id'));
    const nameCol = header.find(h => h.name.includes('nome'));
    const typeCol = header.find(h => h.name.includes('política') || h.name.includes('pós'));
    const categoryCol = header.find(h => h.name.includes('unidade'));
    const guaranteeCol = header.find(h => h.name.includes('garantia') && h.name.indexOf('garantia') === h.name.lastIndexOf('garantia'));
    
    console.log('\n🔍 Mapeamento de colunas:');
    console.log(`  ID: coluna ${idCol?.index || '?'}`);
    console.log(`  Nome: coluna ${nameCol?.index || '?'}`);
    console.log(`  Tipo: coluna ${typeCol?.index || '?'}`);
    console.log(`  Categoria: coluna ${categoryCol?.index || '?'}`);
    console.log(`  Garantia: coluna ${guaranteeCol?.index || '?'}`);
    
    // Parse products
    const products = [];
    
    for (let i = 2; i < lines.length; i++) {
      const fields = parseCSVLine(lines[i]);
      
      // Extract fields
      const id = fields[idCol?.index]?.trim() || '';
      const name = fields[nameCol?.index]?.trim() || '';
      const type = fields[typeCol?.index]?.trim() || 'Garantia do Distribuidor';
      const category = fields[categoryCol?.index]?.trim() || 'Geral';
      const guaranteeStr = fields[guaranteeCol?.index]?.trim() || '12';
      
      // Parse guarantee months
      const guaranteeMonths = parseInt(guaranteeStr) || 12;
      
      // Skip invalid rows
      if (!id || id === '(vazio)' || !name || name === '(vazio)') {
        continue;
      }
      
      // Skip header and empty type
      if (type === '(vazio)') {
        continue;
      }
      
      products.push({
        id: id,
        name: name,
        guaranteeType: type,
        category: category,
        guaranteeMonths: guaranteeMonths,
      });
    }
    
    console.log(`\n✓ Extraídos ${products.length} produtos`);
    
    if (products.length > 0) {
      console.log('\n📝 Primeiros 10 produtos:');
      products.slice(0, 10).forEach((p, idx) => {
        console.log(`  ${idx + 1}. ${p.id}: "${p.name.substring(0, 50)}" (${p.guaranteeMonths}m)`);
      });
      
      if (products.length > 10) {
        console.log(`  ... e mais ${products.length - 10} produtos`);
      }
    }
    
    // Create public directory if needed
    const publicDir = path.join(__dirname, 'public');
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }
    
    // Save to JSON
    fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2));
    
    console.log(`\n✅ Dados salvos com sucesso!`);
    console.log(`📁 Arquivo: public/warranty-data.json`);
    console.log(`📊 Total de produtos: ${products.length}`);
    console.log('\n🚀 Atualize a página da aplicação para ver os dados!');
    
  } catch (error) {
    console.error('❌ Erro ao processar CSV:', error.message);
    console.error(error.stack);
    process.exit(1);
  }
}

convertCSVToJSON();
