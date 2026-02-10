export default function Header() {
  return (
    <header className="border-b border-neon-green/10 backdrop-blur-sm sticky top-0 z-50 transition-all duration-300">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-neon-green tracking-normal">
              Sistema de Busca de Garantia
            </h1>
          </div>
          <div className="text-right">
            <p className="text-xs text-neon-green/60 font-mono">
              {new Date().toLocaleDateString('pt-BR')}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
