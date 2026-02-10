const fs = require('fs');
const path = require('path');
const PDFRWGenerator = require('hummus');

const pdfPath = path.join(__dirname, 'Fonte.pdf');
const outputPath = path.join(__dirname, 'public', 'warranty-data.json');

async function extractPDF() {
  try {
    console.log('📄 Lendo PDF: Fonte.pdf');
    
    if (!fs.existsSync(pdfPath)) {
      console.error('❌ Arquivo não encontrado:', pdfPath);
      process.exit(1);
    }

    // Read PDF using hummus
    const pdfReader = new PDFRWGenerator.PDFReader(pdfPath);
    
    console.log('✓ PDF lido com sucesso');
    
    let fullText = '';
    const pageCount = pdfReader.getPagesCount();
    console.log(`✓ Total de páginas: ${pageCount}`);
    
    // Extract text from pages
    for (let i = 0; i < pageCount; i++) {
      const page = pdfReader.parsePage(i);
      if (page.Contents) {
        // Simple text extraction
        fullText += JSON.stringify(page.Contents) + '\n';
      }
    }
    
    // Save raw text for debugging
    fs.writeFileSync(
      path.join(__dirname, 'pdf_raw_text.txt'),
      fullText
    );
    console.log('✓ Texto raw salvo: pdf_raw_text.txt (verifique o arquivo)');
    
    // Parse products
    const products = [];
    const lines = fullText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    console.log(`\n📊 Total de linhas extraídas: ${lines.length}`);
    
    if (lines.length === 0) {
      console.log('\n⚠️  Não foi possível extrair texto do PDF.');
      console.log('📝 Por favor, realize uma das seguintes ações:');
      console.log('   1. Copie e cole o conteúdo do PDF aqui');
      console.log('   2. Salve o PDF em formato CSV ou Excel');
      console.log('   3. Use uma ferramenta online para converter para JSON');
    }
    
    // Save to JSON (even if empty)
    if (!fs.existsSync(path.join(__dirname, 'public'))) {
      fs.mkdirSync(path.join(__dirname, 'public'), { recursive: true });
    }
    
    fs.writeFileSync(
      outputPath,
      JSON.stringify(products, null, 2)
    );
    
    console.log(`\n✅ Tentativa de extração concluída`);
    console.log(`📊 Produtos extraídos: ${products.length}`);
    
  } catch (error) {
    console.error('❌ Erro ao extrair PDF:', error.message);
    console.error('\nTentando abordagem alternativa...');
    process.exit(1);
  }
}

extractPDF();
