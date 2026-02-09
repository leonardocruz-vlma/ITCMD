
import React, { useState, useMemo } from 'react';
import { itcmData } from './data';
import { FilterState } from './types';
import BrazilMap from './components/BrazilMap';
import StateDetails from './components/StateDetails';
import { Search, Filter, BookOpen, Map as MapIcon, AlertCircle, Scale, ChevronRight, Clock } from 'lucide-react';

const App: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    opportunityFilter: 'Todos',
  });
  const [selectedStateId, setSelectedStateId] = useState<string | null>(null);

  const filteredStates = useMemo(() => {
    return itcmData.filter((s) => {
      const matchesSearch = 
        s.name.toLowerCase().includes(filters.searchQuery.toLowerCase()) ||
        s.id.toLowerCase().includes(filters.searchQuery.toLowerCase());
      
      const matchesOpportunity = 
        filters.opportunityFilter === 'Todos' || 
        s.opportunity === filters.opportunityFilter;

      return matchesSearch && matchesOpportunity;
    });
  }, [filters]);

  const filteredIds = useMemo(() => filteredStates.map(s => s.id), [filteredStates]);
  
  const selectedState = useMemo(() => 
    itcmData.find(s => s.id === selectedStateId) || null
  , [selectedStateId]);

  const handleLegendClick = (type: 'Sim' | 'Não' | 'Projeto' | 'Todos') => {
    setFilters(prev => ({ 
      ...prev, 
      opportunityFilter: prev.opportunityFilter === type ? 'Todos' : type 
    }));
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col font-sans text-[#1E1423]">
      
      {/* HEADER - Institucional VLMA */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50 h-[72px] shadow-sm">
        <div className="max-w-[1600px] mx-auto px-8 h-full flex items-center justify-between">
          
          {/* Lado Esquerdo: Branding */}
          <div className="flex items-center gap-6">
            <a href="https://vlma.com.br/" target="_blank" rel="noreferrer" className="block hover:opacity-80 transition-opacity">
              <img 
                src="https://i.ibb.co/6cG3nF6W/VLMA-01.png" 
                alt="VLMA Logo" 
                className="h-8 w-auto object-contain" 
              /> 
            </a>
            <div className="h-6 w-px bg-gray-200"></div>
            <span className="text-[#1E1423] font-medium text-base tracking-tight">
              Panorama ITCMD
            </span>
          </div>

          {/* Lado Direito: CTA Institucional */}
          <div>
            <a 
              href="https://wa.me/554199129919" 
              target="_blank"
              rel="noreferrer"
              className="bg-[#F6B221] text-[#1E1423] hover:bg-[#E5A010] transition-all px-6 py-2.5 rounded-lg text-sm font-medium flex items-center gap-2 shadow-sm hover:shadow"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" className="text-[#1E1423]">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Fale com um especialista
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-8 py-10 w-full flex-grow flex flex-col gap-8">
        
        {/* LAYOUT PRINCIPAL: 2 COLUNAS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[700px]">
          
          {/* COLUNA ESQUERDA (5): BUSCA + MAPA */}
          <div className="lg:col-span-5 h-full flex flex-col gap-6">
            
            {/* 1. Busca por Estado (Navegação) */}
            <div className="relative w-full group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A9A8A9] group-focus-within:text-[#F6B221] transition-colors pointer-events-none">
                 <Search size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Buscar Estado no Mapa (Ex: SP, Bahia...)" 
                className="w-full pl-12 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-sm text-[#1E1423] placeholder:text-[#A9A8A9] focus:outline-none focus:border-[#F6B221] focus:ring-1 focus:ring-[#F6B221] transition-all shadow-sm"
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
              />
            </div>

            {/* 2. Mapa Interativo */}
            <div className="flex-grow">
              <BrazilMap 
                data={itcmData} 
                selectedStateId={selectedStateId} 
                onSelectState={setSelectedStateId}
                filteredIds={filteredIds}
                activeFilter={filters.opportunityFilter}
                onLegendClick={handleLegendClick}
              />
            </div>
          </div>

          {/* COLUNA DIREITA (7): FILTRO + DETALHES */}
          <div className="lg:col-span-7 h-full flex flex-col gap-6">
            
            {/* 1. Filtro de Status (Análise) */}
            <div className="w-full relative">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10">
                   <Filter size={20} className="text-[#A9A8A9]" />
                </div>
                <select 
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 pl-12 py-3.5 text-sm text-[#1E1423] font-medium outline-none focus:border-[#F6B221] focus:ring-1 focus:ring-[#F6B221] cursor-pointer hover:bg-gray-50 transition-colors shadow-sm appearance-none relative"
                  value={filters.opportunityFilter}
                  onChange={(e) => setFilters(prev => ({ ...prev, opportunityFilter: e.target.value as any }))}
                >
                  <option value="Todos">Visualizar Todos os Cenários</option>
                  <option value="Sim">Filtrar: Oportunidade Tributária (Aberto)</option>
                  <option value="Projeto">Filtrar: Em Transição (Projeto de Lei)</option>
                  <option value="Não">Filtrar: Incidência Regulamentada</option>
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                   <ChevronRight className="w-4 h-4 text-[#A9A8A9] rotate-90" />
                </div>
            </div>

            {/* 2. Painel de Detalhes (Análise Executiva) */}
            <div className="flex-grow h-full">
               <StateDetails state={selectedState} />
            </div>
          </div>
        </div>

        {/* CONTEÚDO INSTITUCIONAL OTIMIZADO */}
        <section className="bg-white rounded-xl border border-gray-200 shadow-sm mt-4 overflow-hidden">
          <div className="p-10">
            {/* Header */}
            <div className="mb-10 border-b border-gray-100 pb-6">
              <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-[#F3F4F6] rounded-lg text-[#3D1A51]">
                    <BookOpen size={20} />
                  </div>
                  <h2 className="text-xl font-bold text-[#1E1423] tracking-tight">
                    Panorama Normativo: Doações e Heranças do Exterior
                  </h2>
              </div>
              <p className="text-sm text-[#A9A8A9] ml-12 font-medium">
                Contexto Constitucional e Impacto da EC 132/23
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Coluna 1: Contexto Constitucional */}
              <div className="flex flex-col">
                <h3 className="text-xs font-bold text-[#3D1A51] uppercase tracking-widest mb-8">
                  CONTEXTO CONSTITUCIONAL
                </h3>
                <div className="space-y-8 relative flex-grow">
                  {/* Vertical Line */}
                  <div className="absolute left-[3px] top-2 bottom-6 w-px bg-gray-200 -z-10"></div>
                  
                  {/* Item 1 */}
                  <div className="relative pl-8">
                    <div className="absolute -left-[3px] top-1.5 w-3 h-3 rounded-full bg-white border-[3px] border-[#A9A8A9] box-content"></div>
                    <strong className="block text-xs font-bold text-[#A9A8A9] uppercase mb-2">CENÁRIO ANTERIOR (STF TEMA 825)</strong>
                    <p className="text-sm text-[#1E1423] leading-relaxed">
                      Vedação de cobrança de ITCMD sobre bens do exterior sem Lei Complementar Federal.
                    </p>
                  </div>

                  {/* Item 2 */}
                  <div className="relative pl-8">
                    <div className="absolute -left-[3px] top-1.5 w-3 h-3 rounded-full bg-white border-[3px] border-[#3D1A51] box-content"></div>
                    <strong className="block text-xs font-bold text-[#3D1A51] uppercase mb-2">NOVO CENÁRIO (EC 132/23)</strong>
                    <p className="text-sm text-[#1E1423] leading-relaxed mb-5">
                      Autorização constitucional expressa para cobrança imediata pelos Estados.
                    </p>
                    <div className="bg-[#F9FAFB] border border-gray-100 rounded-lg p-5">
                       <p className="text-xs text-[#1E1423] italic leading-relaxed">
                         <span className="font-bold not-italic text-[#3D1A51]">Competência Transitória:</span> Os Estados podem legislar provisoriamente sobre o tema até a edição da Lei Complementar.
                       </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Coluna 2: Síntese Estratégica */}
              <div className="flex flex-col h-full">
                <h3 className="text-xs font-bold text-[#3D1A51] uppercase tracking-widest mb-8 flex items-center gap-2">
                  <AlertCircle size={14} /> SÍNTESE ESTRATÉGICA
                </h3>
                <div className="bg-[#F9FAFB] p-8 rounded-xl relative overflow-hidden flex flex-col border border-gray-100 flex-grow">
                  {/* Yellow Corner Accent */}
                  <div className="absolute top-0 right-0 w-0 h-0 border-l-[32px] border-l-transparent border-t-[32px] border-t-[#F6B221]"></div>
                  
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-[#1E1423] leading-relaxed mb-4 tracking-tight">
                      "A heterogeneidade legislativa cria, temporariamente, um cenário de arbitragem tributária interestadual."
                    </p>
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      Enquanto a regulamentação não for unificada ou editada nos Estados em verde, subsiste a possibilidade de planejar sucessões e doações sem a incidência da tributação.
                    </p>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-200 flex items-center gap-2 opacity-70">
                    <Clock size={12} className="text-[#F6B221]" />
                    <span className="text-[10px] font-bold text-[#A9A8A9] uppercase tracking-widest">
                      CENÁRIO EM EVOLUÇÃO
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-[#A9A8A9]/15 py-8 mt-auto">
        <div className="max-w-[1600px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* Lado Esquerdo: Desenvolvido por + Logo */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-[#A9A8A9] font-normal">Desenvolvido por</span>
            <a href="https://vlma.com.br/" target="_blank" rel="noreferrer" className="block hover:opacity-80 transition-opacity">
               <img 
                 src="https://i.ibb.co/6cG3nF6W/VLMA-01.png" 
                 alt="VLMA Logo" 
                 className="h-[18px] w-auto" 
               /> 
            </a>
          </div>

          {/* Lado Direito: Texto Informativo */}
          <p className="text-xs text-[#A9A8A9] font-normal text-center md:text-right">
            Conteúdo jurídico integralmente extraído do Panorama ITCMD.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
