import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchForm from '@/components/SearchForm';

export default function Home() {
  return (
    <>
      <Header />

      <main className="min-h-[calc(100vh-200px)]">
        <div className="container mx-auto px-6 py-16">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="mb-12 text-center">
              <h1 className="text-3xl md:text-4xl font-bold text-neon-green mb-4 transition-all duration-300">
                Busca de Informações de Garantia
              </h1>
              <p className="text-base text-neon-green/60 mb-8 leading-relaxed transition-all duration-300">
                Consulte o status de garantia do seu produto instantaneamente usando o código ou nome do produto.
                Obtenha informações em tempo real sobre cobertura de garantia, períodos e opções de suporte.
              </p>

              {/* Status Indicator */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-neon-green/5 border border-neon-green/20 rounded-full mb-8 transition-all duration-300">
                <div className="w-2 h-2 bg-neon-green rounded-full animate-pulse" />
                <span className="text-xs text-neon-green/70 font-medium">Sistema Online • Todos os Serviços Ativos</span>
              </div>
            </div>

            {/* Search Box */}
            <div className="bg-gradient-to-br from-neon-black-light via-neon-black to-neon-black-light border border-neon-green/10 rounded-lg p-8 md:p-12 mb-12 shadow-lg transition-all duration-300">
              <SearchForm />
            </div>

            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="card-neon group border-neon-green/15 hover:border-neon-green/30 transition-all duration-300">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">🔍</div>
                <h3 className="font-semibold text-neon-green mb-2">Busca Rápida</h3>
                <p className="text-neon-green/60 text-sm text-opacity-75">
                  Digite o código ou nome do seu produto para recuperar informações de garantia instantaneamente.
                </p>
              </div>

              <div className="card-neon group border-neon-green/15 hover:border-neon-green/30 transition-all duration-300">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">⏱️</div>
                <h3 className="font-semibold text-neon-green mb-2">Informações em Tempo Real</h3>
                <p className="text-neon-green/60 text-sm text-opacity-75">
                  Obtenha status de garantia em tempo real, períodos e detalhes de cobertura instantaneamente.
                </p>
              </div>

              <div className="card-neon group border-neon-green/15 hover:border-neon-green/30 transition-all duration-300">
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">🛡️</div>
                <h3 className="font-semibold text-neon-green mb-2">Acesso Seguro</h3>
                <p className="text-neon-green/60 text-sm text-opacity-75">
                  Seus dados são protegidos com segurança e criptografia de nível empresarial.
                </p>
              </div>
            </div>


          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
