export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neon-green/10 bg-neon-black/30 backdrop-blur-sm mt-16 transition-all duration-300">
      <div className="container mx-auto px-6 py-8">
        <div className="border-b border-neon-green/10 pb-8 mb-8">
          <h3 className="font-semibold text-neon-green mb-4">Sobre</h3>
          <p className="text-neon-green/60 text-sm leading-relaxed">
            O Sistema de Busca de Garantia Intelbras fornece acesso rápido e seguro às informações de garantia de todos os nossos produtos.
          </p>
        </div>

        <div>
          <div className="flex flex-col md:flex-row items-center justify-between mb-4">
            <p className="text-neon-green/50 text-xs">
              © {currentYear} Intelbras. Todos os direitos reservados.
            </p>
            <p className="text-neon-green/50 text-xs font-mono">
              v1.0.0 • Desenvolvido com Next.js 14
            </p>
          </div>
          <p className="text-neon-green/40 text-xs text-center">
            Desenvolvido por Arthurs Pavão
          </p>
        </div>
      </div>
    </footer>
  );
}
