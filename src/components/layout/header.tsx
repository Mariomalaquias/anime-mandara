import Image from "next/image";
import Link from "next/link";

export const Header = () => {
  // Array para facilitar a manutenção dos menus
  const navItems = [
    { label: "Personagens", href: "/personagens" },
    { label: "Magias", href: "/magias" },
    { label: "Técnicas", href: "/tecnicas" },
    { label: "Raças", href: "/racas" },
  ];

  return (
    // Header com efeito de vidro e borda inferior brilhante
    <header className="sticky top-0 z-50 w-full border-b border-amber-500/30 bg-black/90 backdrop-blur-md shadow-[0_0_15px_rgba(245,158,11,0.1)]">
      {/* Área Superior: Imagens com tratamento visual */}
      <div className="flex items-center justify-between px-6 py-4 lg:px-20 relative overflow-hidden">
        {/* Efeito de fundo decorativo (Grid ou gradiente sutil) */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none"></div>

        {/* Logo com efeito de brilho ao passar o mouse */}
        <div className="relative group cursor-pointer transition-transform hover:scale-105 duration-500">
          <div className="absolute -inset-1 bg-gradient-to-r from-amber-600 to-amber-900 rounded-full blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
          <Image
            className="relative h-24 w-auto object-contain drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]"
            src="/logo_mandara.png"
            alt="Logo Mandara"
            width={400}
            height={400}
            priority
          />
        </div>

        {/* Banner estilizado como um 'display' holográfico */}
        <div className="relative border-x border-amber-500/20 px-10 hidden md:block">
          <Image
            className="h-32 w-auto object-cover opacity-80 mix-blend-screen hover:opacity-100 transition-opacity duration-300 mask-image-gradient"
            src="/banner.png"
            alt="Banner Promocional"
            width={800}
            height={550}
          />
        </div>
      </div>

      {/* Navegação Estilo HUD (Heads-Up Display) */}
      <nav className="bg-gradient-to-r from-black via-gray-900 to-black border-t border-gray-800">
        <ul className="flex flex-wrap justify-center md:justify-end items-center gap-6 px-10 py-3">
          {/* Renderização dinâmica dos links normais */}
          {navItems.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className="relative text-gray-400 font-mono uppercase text-sm tracking-widest hover:text-amber-400 transition-colors duration-300 group"
              >
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-amber-500 transition-all duration-300 group-hover:w-full box-shadow-[0_0_8px_rgba(245,158,11,0.8)]"></span>
                {item.label}
              </Link>
            </li>
          ))}

          {/* Botão de Destaque (CTA) "Criar Personagens" */}
          <li className="ml-4">
            <Link
              href="/create"
              className="relative inline-flex items-center justify-center px-6 py-2 overflow-hidden font-mono font-bold text-white transition-all duration-300 bg-amber-600/20 border border-amber-500/50 rounded hover:bg-amber-600 hover:border-amber-400 group focus:outline-none focus:ring"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative flex items-center gap-2">
                <span className="animate-pulse w-2 h-2 bg-amber-400 rounded-full"></span>
                Criar Personagem
              </span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};
