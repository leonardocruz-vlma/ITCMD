
import React, { useState } from 'react';
import { StateITCMDData } from '../types';
import { Map } from 'lucide-react';

interface BrazilMapProps {
  data: StateITCMDData[];
  selectedStateId: string | null;
  onSelectState: (id: string) => void;
  filteredIds: string[];
  activeFilter: string;
  onLegendClick: (type: 'Sim' | 'Não' | 'Projeto' | 'Todos') => void;
}

const BrazilMap: React.FC<BrazilMapProps> = ({ 
  data, 
  selectedStateId, 
  onSelectState, 
  filteredIds,
  activeFilter,
  onLegendClick
}) => {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const getFillColor = (state: StateITCMDData) => {
    if (!filteredIds.includes(state.id)) return '#F3F4F6'; // Gray 100 for inactive
    
    // Institutional Palette (Pastel/Muted but clear)
    if (state.opportunity === 'Sim') return '#10B981'; // Emerald 500
    if (state.opportunity === 'Não') return '#EF4444'; // Red 500
    if (state.opportunity === 'Projeto') return '#EAB308'; // Yellow 500
    return '#E5E7EB';
  };

  const getOpacity = (stateId: string) => {
    if (selectedStateId && selectedStateId !== stateId) return 0.2;
    if (hoveredState && hoveredState !== stateId && !selectedStateId) return 0.8;
    return 1;
  };

  const isFilterActive = (type: string) => activeFilter === type;

  return (
    <div className="w-full h-full bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col min-h-[600px] overflow-hidden">
      
      {/* Content Area */}
      <div className="p-8 flex-grow flex flex-col">
          {/* Map Header */}
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xs font-bold text-[#1E1423] uppercase tracking-widest flex items-center gap-2 mb-1">
                <Map size={14} className="text-[#3D1A51]" /> Mapa Normativo
              </h3>
              <p className="text-[11px] text-[#A9A8A9] font-medium">Selecione um estado para visualizar a análise</p>
            </div>
          </div>

          <div className="relative flex-grow flex flex-col justify-center items-center">
            <svg
              viewBox="0 0 600 600"
              className="w-full h-full max-h-[550px]"
              style={{ overflow: 'visible' }}
            >
              {data.map((state) => {
                const coords = getMapCoordinates(state.id);
                const isSelected = selectedStateId === state.id;
                const isHovered = hoveredState === state.id;
                const isFiltered = filteredIds.includes(state.id);

                return (
                  <g 
                    key={state.id}
                    onClick={() => onSelectState(state.id)}
                    onMouseEnter={() => setHoveredState(state.id)}
                    onMouseLeave={() => setHoveredState(null)}
                    className="transition-all duration-300 cursor-pointer"
                    style={{ opacity: getOpacity(state.id) }}
                  >
                    <rect
                      x={coords.x}
                      y={coords.y}
                      width={44}
                      height={44}
                      rx={6}
                      fill={getFillColor(state)}
                      fillOpacity={isFiltered ? (isSelected ? 1 : 0.85) : 1}
                      stroke={isSelected ? '#1E1423' : '#ffffff'}
                      strokeWidth={isSelected ? 3 : 2}
                      className="transition-all duration-300"
                    />
                    <text
                      x={coords.x + 22}
                      y={coords.y + 26}
                      textAnchor="middle"
                      className={`text-[11px] font-bold pointer-events-none transition-colors ${
                        isFiltered ? 'fill-white' : 'fill-gray-400'
                      }`}
                    >
                      {state.id}
                    </text>
                    
                    {/* Minimal Tooltip */}
                    {isHovered && isFiltered && (
                      <foreignObject x={coords.x - 45} y={coords.y - 45} width="134" height="40">
                        <div className="bg-[#1E1423] text-white px-3 py-1.5 rounded-md shadow-lg text-[10px] text-center font-semibold tracking-wide border border-[#3D1A51] z-50">
                          {state.name}
                        </div>
                      </foreignObject>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
      </div>

      {/* Footer / Legend - Clean Pills */}
      <div className="bg-white border-t border-gray-100 px-8 py-5 mt-auto">
        <div className="flex flex-wrap justify-center sm:justify-between items-center gap-3">
          
          <button 
            onClick={() => onLegendClick('Sim')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all border ${
              isFilterActive('Sim') 
                ? 'bg-[#ECFDF5] border-[#10B981] shadow-sm' 
                : 'bg-transparent border-transparent hover:bg-gray-50'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></div>
            <span className={`text-[10px] font-bold uppercase tracking-wide ${isFilterActive('Sim') ? 'text-[#065F46]' : 'text-[#A9A8A9]'}`}>
              Oportunidade
            </span>
          </button>

          <button 
            onClick={() => onLegendClick('Projeto')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all border ${
              isFilterActive('Projeto') 
                ? 'bg-[#FFFBEB] border-[#EAB308] shadow-sm' 
                : 'bg-transparent border-transparent hover:bg-gray-50'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#EAB308]"></div>
            <span className={`text-[10px] font-bold uppercase tracking-wide ${isFilterActive('Projeto') ? 'text-[#92400E]' : 'text-[#A9A8A9]'}`}>
              Transição
            </span>
          </button>

          <button 
            onClick={() => onLegendClick('Não')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full transition-all border ${
              isFilterActive('Não') 
                ? 'bg-[#FEF2F2] border-[#EF4444] shadow-sm' 
                : 'bg-transparent border-transparent hover:bg-gray-50'
            }`}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444]"></div>
            <span className={`text-[10px] font-bold uppercase tracking-wide ${isFilterActive('Não') ? 'text-[#991B1B]' : 'text-[#A9A8A9]'}`}>
              Regulamentado
            </span>
          </button>

        </div>
      </div>
    </div>
  );
};

function getMapCoordinates(id: string) {
  const map: Record<string, { x: number, y: number }> = {
    'RR': { x: 180, y: 50 }, 'AP': { x: 280, y: 50 },
    'AM': { x: 100, y: 120 }, 'PA': { x: 230, y: 120 }, 'MA': { x: 330, y: 120 },
    'AC': { x: 30, y: 180 }, 'RO': { x: 130, y: 220 }, 'TO': { x: 260, y: 200 },
    'PI': { x: 380, y: 180 }, 'CE': { x: 440, y: 130 }, 'RN': { x: 500, y: 150 },
    'PB': { x: 510, y: 200 }, 'PE': { x: 480, y: 250 }, 'AL': { x: 440, y: 280 },
    'SE': { x: 410, y: 310 }, 'BA': { x: 350, y: 270 },
    'MT': { x: 180, y: 280 }, 'GO': { x: 250, y: 320 }, 'DF': { x: 285, y: 325 }, 'MS': { x: 180, y: 380 },
    'MG': { x: 320, y: 370 }, 'ES': { x: 400, y: 380 }, 'RJ': { x: 360, y: 440 }, 'SP': { x: 280, y: 430 },
    'PR': { x: 220, y: 460 }, 'SC': { x: 240, y: 520 }, 'RS': { x: 180, y: 550 },
  };
  return map[id] || { x: 0, y: 0 };
}

export default BrazilMap;
