import { FileText, User, Briefcase, Award, Wrench, CloudDownload, Menu } from "lucide-react";

export function NavBar() {
  const menuItems = [
    { target: "resume", label: "Resumo", icon: FileText },
    { target: "basic-data", label: "Dados Básicos", icon: User },
    { target: "professional", label: "Trajetória", icon: Briefcase },
    { target: "courses", label: "Qualificações", icon: Award },
    { target: "tools", label: "Tecnologias", icon: Wrench },
  ];

  return (
    // 1. Adicionado 'group/sidebar' aqui para dar um nome único ao hover do container principal
    <aside className="h-full w-25 bg-second-bg text-second-text border-r border-[#3a3a3a] flex flex-col justify-center p-6 shadow-xl box-sha group/sidebar hover:w-fit transition-all duration-300">
      
      {/* Topo / Logo */}
      <div className="flex flex-col gap-8 w-full">
        
        <div className="flex w-full justify-center">
         
          <a href="#" className="text-center font-montserrat text-2xl font-bold text-primary-text transition-colors hover:text-white whitespace-nowrap">
            {/* 2. Alterado para escutar o 'group-hover/sidebar' */}
            <span className="group-hover/sidebar:hidden">DB</span>
            <span className="hidden group-hover/sidebar:inline-block">Douglas Barbosa</span>
          </a>

          {/* Botão de Menu para Mobile (Oculto em telas grandes) */}
          <button className="md:hidden p-2 text-primary-icon hover:text-primary-text transition-colors">
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Links de Navegação */}
        <nav className="w-full items-center">
          <ul className="flex flex-col gap-2 w-full">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.target} className="w-full">
                  {/* Mantido o 'group' local para os efeitos de cor individuais do item ao passar o mouse nele */}
                  <a
                    href={`#${item.target}`}
                    className="flex items-center gap-4 px-4 py-3 rounded-lg font-poppins text-sm tracking-wide transition-all group hover:bg-second-bg hover:text-primary-text whitespace-nowrap"
                  >
                    <Icon className="w-5 h-5 text-primary-icon group-hover:text-primary-text transition-colors flex-shrink-0" />
                    {/* 3. Alterado para escutar o 'group-hover/sidebar' do container principal */}
                    <span className="font-medium hidden group-hover/sidebar:block">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Botão de Download Inferior */}
      <div className="flex justify-center py-3.5 mt-auto">
        <a
          href="https://drive.google.com/uc?export=download&id=1U6Q3i1ofXTblusdbGPf49sl7jqB5Will"
          download
          className="flex items-center gap-4 px-4 py-3 font-poppins text-sm text-second-text hover:text-primary-text font-semibold tracking-wide transition-all group whitespace-nowrap"
        >
          <CloudDownload className="w-6 h-6 text-primary-text transition-colors flex-shrink-0" />
          {/* 4. Corrigido de 'group:block' para 'group-hover/sidebar:block' e ajustado erro de sintaxe */}
          <span className="hidden group-hover/sidebar:block">Baixar Currículo</span>
        </a>
      </div>

    </aside>
  );
}
