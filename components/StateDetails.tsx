
import React from 'react';
import { StateITCMDData } from '../types';
import { Scale, Clock, ScrollText, ArrowRight, Gavel, Briefcase, Info } from 'lucide-react';

interface StateDetailsProps {
  state: StateITCMDData | null;
}

const StateDetails: React.FC<StateDetailsProps> = ({ state }) => {
  // Empty State - Institutional Placeholder
  if (!state) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-xl border border-gray-200 shadow-sm min-h-[600px] p-12">
        <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-8 border border-gray-100">
          <Briefcase size={36} className="text-gray-300" />
        </div>
        <h3 className="text-xl font-bold text-[#1E1423] tracking-tight">Seleção de Estado</h3>
        <p className="text-sm text-[#A9A8A9] text-center max-w-xs mt-4 leading-relaxed">
          Selecione um Estado no mapa interativo para acessar o relatório executivo e análise normativa detalhada.
        </p>
      </div>
    );
  }

  // Configuration for the "Reference Design"
  const getConfig = () => {
    if (state.opportunity === 'Sim') return {
      badgeBg: 'bg-[#ECFDF5]', 
      badgeText: 'text-[#047857]', 
      badgeBorder: 'border-[#10B981]',
      statusText: 'OPORTUNIDADE TRIBUTÁRIA',
      actionText: 'Planejamento Imediato',
      themeColor: 'text-[#059669]',
      borderColor: 'border-[#059669]',
    };
    if (state.opportunity === 'Não') return {
      badgeBg: 'bg-[#FEF2F2]',
      badgeText: 'text-[#B91C1C]',
      badgeBorder: 'border-[#EF4444]',
      statusText: 'INCIDÊNCIA REGULAMENTADA',
      actionText: 'Revisão de Conformidade',
      themeColor: 'text-[#DC2626]',
      borderColor: 'border-[#DC2626]',
    };
    return {
      badgeBg: 'bg-[#FFFBEB]',
      badgeText: 'text-[#B45309]',
      badgeBorder: 'border-[#F59E0B]',
      statusText: 'TRANSIÇÃO / PROJETO DE LEI',
      actionText: 'Monitoramento Prioritário',
      themeColor: 'text-[#D97706]',
      borderColor: 'border-[#D97706]',
    };
  };

  const config = getConfig();

  const strategyText = state.opportunity === 'Sim' 
    ? "Diante da ausência de norma estadual posterior à EC 132/23, o cenário é favorável para operações de doação e planejamento sucessório envolvendo bens no exterior, mitigando a incidência do imposto."
    : state.opportunity === 'Projeto'
    ? "O Estado possui movimentação legislativa ativa para regulamentar a cobrança. A janela de oportunidade é estreita e demanda agilidade antes da conversão do Projeto em Lei."
    : "A legislação estadual já foi atualizada para recepcionar a competência da EC 132/23. O foco deve ser o compliance e a análise correta da base de cálculo e alíquotas vigentes.";

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden animate-in fade-in duration-300">
      
      {/* SCROLLABLE CONTENT AREA - Padding increases for cleaner look */}
      <div className="p-10 flex-grow overflow-y-auto custom-scrollbar">
        
        {/* 1. HEADER: State Identity & Badge */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-10 gap-4">
          <div>
             <h2 className="text-3xl font-bold text-[#1E1423] tracking-tight mb-2">{state.name}</h2>
             <span className="text-xs font-bold text-[#A9A8A9] uppercase tracking-widest block">
               UNIDADE FEDERATIVA: {state.id}
             </span>
          </div>
          <div className={`px-4 py-1.5 rounded-full border ${config.badgeBg} ${config.badgeBorder} ${config.badgeText} text-[10px] font-bold uppercase tracking-wide whitespace-nowrap bg-opacity-60`}>
            {config.statusText}
          </div>
        </div>

        {/* 2. ACTION RECOMMENDED (Card Style from Reference) - NOW CLICKABLE */}
        <a 
          href="https://wa.me/554199129919"
          target="_blank"
          rel="noreferrer"
          className={`mb-12 flex items-center justify-between p-6 bg-white border border-gray-200 rounded-lg shadow-sm border-l-4 ${config.borderColor} hover:shadow-md transition-all cursor-pointer group relative overflow-hidden`}
        >
           <div className="flex items-center gap-6 relative z-10">
              <div className={`p-3 rounded-full bg-gray-50 group-hover:bg-white transition-colors`}>
                 <Scale size={24} className={config.themeColor} />
              </div>
              <div>
                <span className="text-[10px] font-bold text-[#A9A8A9] uppercase tracking-widest block mb-1.5">
                  AÇÃO RECOMENDADA
                </span>
                <span className={`text-lg font-bold ${config.themeColor} tracking-tight`}>
                  {config.actionText}
                </span>
              </div>
           </div>
           <div className="p-2 rounded-full bg-transparent group-hover:bg-gray-50 transition-colors">
             <ArrowRight size={20} className={`${config.themeColor} opacity-70 group-hover:translate-x-1 transition-transform`} />
           </div>
        </a>

        {/* 3. STRATEGIC GUIDELINE (Vertical Bar Style) */}
        <div className="mb-12">
           <div className="flex items-center gap-3 mb-5">
             <div className="w-1 h-5 bg-[#1E1423] rounded-full"></div>
             <h3 className="text-xs font-bold text-[#1E1423] uppercase tracking-widest">
               DIRETRIZ ESTRATÉGICA
             </h3>
           </div>
           <p className="text-sm text-[#374151] leading-7 text-justify font-normal pl-4 border-l border-gray-100">
             {strategyText}
           </p>
        </div>

        {/* 4. LEGAL ANALYSIS (Gray Box Style) */}
        <div className="mb-12">
           <div className="flex items-center gap-2 mb-4 text-[#A9A8A9]">
             <Gavel size={16} />
             <h3 className="text-xs font-bold uppercase tracking-widest">
               FUNDAMENTAÇÃO JURÍDICA
             </h3>
           </div>

           <div className="bg-[#F9FAFB] rounded-lg border border-gray-200 p-8">
              <span className="text-[10px] font-bold text-[#A9A8A9] uppercase block mb-3 tracking-widest">
                PARECER / OBSERVAÇÃO
              </span>
              <p className="text-sm text-[#1E1423] leading-relaxed italic">
                "{state.observations}"
              </p>
           </div>
        </div>

        {/* 5. NORMATIVE DATA (Grid Layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4 border-t border-gray-100">
           {/* Column 1 */}
           <div>
              <div className="flex items-center gap-2 text-[#A9A8A9] mb-3">
                 <ScrollText size={16} />
                 <span className="text-[10px] font-bold uppercase tracking-widest">NORMA / PROJETO</span>
              </div>
              <p className="text-sm font-bold text-[#1E1423] leading-snug mb-1">
                {state.opportunity === 'Projeto' ? state.opportunityLabel : state.lawDisposition.split(',')[0]}
              </p>
           </div>

           {/* Column 2 */}
           <div>
              <div className="flex items-center gap-2 text-[#A9A8A9] mb-3">
                 <Clock size={16} />
                 <span className="text-[10px] font-bold uppercase tracking-widest">TEMPORALIDADE</span>
              </div>
              <p className="text-sm font-medium text-[#1E1423]">
                {state.temporalAspect}
              </p>
           </div>
        </div>

      </div>
      
      {/* Footer - Metadata */}
      <div className="bg-white border-t border-gray-100 px-10 py-5 flex justify-between items-center mt-auto">
         <div className="flex items-center gap-2">
            <Info size={14} className="text-[#D1D5DB]" />
            <span className="text-[10px] text-[#9CA3AF] font-bold tracking-wide">
              Base: EC 132/2023
            </span>
         </div>
      </div>
    </div>
  );
};

export default StateDetails;
