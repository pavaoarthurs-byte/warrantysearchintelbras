'use client';

import { FormEvent, useState, useEffect } from 'react';

interface WarrantyResult {
  productCode: string;
  productName: string;
  warrantyMonths: number;
  guaranteeType: string;
  category: string;
}

interface ProductData {
  id: string;
  name: string;
  guaranteeType: string;
  category: string;
  guaranteeMonths: number;
}

export default function SearchForm() {
  const [searchInput, setSearchInput] = useState('');
  const [results, setResults] = useState<WarrantyResult[]>([]);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [products, setProducts] = useState<ProductData[]>([]);

  // Load products from warranty-data.json
  useEffect(() => {
    async function loadProducts() {
      try {
        const response = await fetch('/warranty-data.json');
        if (!response.ok) throw new Error('Failed to load warranty data');
        
        const data = await response.json();
        const productsList = Array.isArray(data) ? data : data.products || [];
        setProducts(productsList);
        console.log(`✓ Carregados ${productsList.length} produtos`);
      } catch (err) {
        console.error('Error loading products:', err);
        // Fallback to sample data
        setProducts([
          {
            id: 'FX 1500',
            name: 'Roteador FX 1500 AC1200',
            guaranteeType: 'Garantia do Distribuidor',
            category: 'Roteadores',
            guaranteeMonths: 24,
          },
        ]);
      }
    }
    loadProducts();
  }, []);

  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults([]);
    setExpandedIndex(null);

    await new Promise(resolve => setTimeout(resolve, 800));

    const normalizedInput = searchInput.toUpperCase().trim();
    
    // Search for all products matching the query (case-insensitive, partial match)
    const foundProducts = products.filter(
      (product) =>
        product.id.toUpperCase().includes(normalizedInput) ||
        product.name.toUpperCase().includes(normalizedInput)
    );

    if (foundProducts.length > 0) {
      setResults(foundProducts.map(product => ({
        productCode: product.id,
        productName: product.name,
        warrantyMonths: product.guaranteeMonths,
        guaranteeType: product.guaranteeType,
        category: product.category,
      })));
      // Auto-expand first result
      setExpandedIndex(0);
    } else {
      const productList = products.map(p => p.id).slice(0, 10).join(', ');
      const totalCount = products.length;
      setError(
        `Nenhum produto encontrado para "${searchInput}". ` +
        `${totalCount > 0 ? `Temos ${totalCount} produtos disponíveis. Exemplos: ${productList}` : 'Nenhum produto carregado.'}`
      );
    }

    setLoading(false);
  };

  const toggleExpanded = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSearch} className="mb-8">
        <div className="space-y-4">
          <div className="group">
            <div className="flex items-center gap-2 mb-2">
              <label htmlFor="search" className="block text-sm font-medium text-neon-green">
                Pesquise por Código ou Nome do Produto
              </label>
              <div className="relative group/tooltip">
                <span className="text-neon-green/60 cursor-help text-sm">ℹ️</span>
                <div className="hidden group-hover/tooltip:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-neon-green/10 border border-neon-green/40 rounded text-xs text-neon-green/80 whitespace-nowrap">
                  Digite qualquer código ou nome de produto
                </div>
              </div>
            </div>
            <input
              type="text"
              id="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Ex: FX 1500, Roteador, iMESH..."
              className="input-neon w-full text-lg"
              disabled={loading}
              title="Pesquise pelo código do produto (ex: FX 1500) ou pelo nome (ex: Roteador)"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !searchInput.trim()}
            className={`btn-neon w-full transition-all duration-300 ${
              loading ? 'opacity-50 cursor-not-allowed' : 'hover:scale-102'
            }`}
          >
            {loading ? 'Pesquisando...' : 'Buscar Garantia'}
          </button>
        </div>
      </form>

      {products.length > 0 && (
        <div className="mb-6 p-3 bg-neon-green/5 border border-neon-green/15 rounded text-xs text-neon-green/60 transition-all duration-300">
          📋 {products.length} produtos disponíveis no banco de dados
        </div>
      )}

      {error && (
        <div className="card-neon border-red-500/40 bg-gradient-to-br from-neon-black-light to-neon-black mb-6 transition-all duration-300">
          <div className="flex items-start gap-3">
            <div className="text-red-500 font-bold text-2xl">⚠</div>
            <div>
              <h3 className="text-red-500 font-semibold mb-1">Nenhum Resultado</h3>
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="space-y-2">
          {results.length > 1 && (
            <p className="text-neon-green/60 text-sm mb-4">
              {results.length} produtos encontrados
            </p>
          )}
          
          {results.map((result, index) => (
            <div key={index} className="card-neon border-neon-green/20 bg-gradient-to-br from-neon-black-light to-neon-black transition-all duration-300 overflow-hidden">
              <button
                onClick={() => toggleExpanded(index)}
                className="w-full flex items-center justify-between p-4 hover:bg-neon-green/5 transition-colors duration-200"
              >
                <div className="text-left flex-1">
                  <p className="text-sm text-neon-green/60 mb-1">CÓDIGO: {result.productCode}</p>
                  <p className="text-neon-green font-semibold line-clamp-2">{result.productName}</p>
                </div>
                <span className={`text-neon-green/60 ml-4 transition-transform duration-300 ${expandedIndex === index ? 'rotate-180' : ''}`}>
                  ▼
                </span>
              </button>

              {expandedIndex === index && (
                <div className="px-4 pb-4 border-t border-neon-green/10 pt-4 space-y-3">
                  <div>
                    <p className="text-neon-green/60 text-xs mb-1">NOME</p>
                    <p className="text-neon-green text-sm">{result.productName}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-neon-green/60 text-xs mb-1">CATEGORIA</p>
                      <p className="text-neon-green font-semibold text-sm">{result.category}</p>
                    </div>
                    <div>
                      <p className="text-neon-green/60 text-xs mb-1">PERÍODO</p>
                      <p className="text-neon-green font-semibold text-sm">{result.warrantyMonths} meses</p>
                    </div>
                  </div>

                  <div>
                    <p className="text-neon-green/60 text-xs mb-1">TIPO DE GARANTIA</p>
                    <p className="font-mono text-sm text-neon-green bg-neon-green/5 px-3 py-2 rounded border border-neon-green/15">
                      {result.guaranteeType}
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
