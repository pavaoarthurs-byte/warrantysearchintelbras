import pdfplumber
import json
import re

pdf_path = r"c:\Users\Make Lab\Documents\Projetos\Busca Garantia\WarrantySearch\Fonte.pdf"

try:
    with pdfplumber.open(pdf_path) as pdf:
        print(f"Total pages: {len(pdf.pages)}\n")
        
        products = []
        
        # Extract text and tables from all pages
        for i, page in enumerate(pdf.pages):
            print(f"{'='*60}")
            print(f"PAGE {i+1}")
            print(f"{'='*60}\n")
            
            # Extract text
            text = page.extract_text()
            if text:
                print("TEXT CONTENT:")
                print(text)
                print("\n")
            
            # Extract tables
            tables = page.extract_tables()
            if tables:
                print(f"TABLES FOUND: {len(tables)}\n")
                for table_idx, table in enumerate(tables):
                    print(f"TABLE {table_idx + 1}:")
                    for row in table:
                        print(row)
                    print()
                
except Exception as e:
    print(f"Error: {e}")
    import traceback
    traceback.print_exc()
