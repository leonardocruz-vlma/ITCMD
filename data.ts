
import { StateITCMDData } from './types';

export const itcmData: StateITCMDData[] = [
  // ESTADOS SEM OPORTUNIDADE (INCIDÊNCIA REGULAMENTADA)
  {
    id: 'AL', name: 'Alagoas', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei Ordinária nº 9440, de 27 de dezembro de 2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'AM', name: 'Amazonas', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei Complementar nº 269, de 23 de dezembro de 2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'BA', name: 'Bahia', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei Ordinária nº 14.802, de 26 de dezembro de 2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'GO', name: 'Goiás', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei nº 23.160, de 18 de dezembro de 2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'PI', name: 'Piauí', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei nº 8.558/2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'RN', name: 'Rio Grande do Norte', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei nº 12.025, de 27 de dezembro de 2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'PR', name: 'Paraná', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei nº 22.262/2024',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'PB', name: 'Paraíba', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei nº 13.347/24',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },
  {
    id: 'PE', name: 'Pernambuco', opportunity: 'Não', opportunityLabel: 'Não',
    lawDisposition: 'Lei Complementar nº 563/2025 (com efeitos a partir de 1º de janeiro de 2026, a ser compilada em dezembro de 2025)',
    temporalAspect: 'Posterior à EC nº 132/23',
    observations: 'Não é uma oportunidade tributária, porque há disposição legal tratando da incidência de ITCMD em operações instituídas no exterior após a EC 132/23.'
  },

  // ESTADOS COM PROJETO DE LEI
  {
    id: 'MG', name: 'Minas Gerais', opportunity: 'Projeto', opportunityLabel: 'Projeto de Lei nº 2.881/2024',
    lawDisposition: 'Não, mas dispõe de Projeto de Lei',
    temporalAspect: '-',
    observations: 'Minas Gerais já dispõe do Projeto de Lei nº 2.881/2024 normatizando o tema, fazendo-se necessário o acompanhamento da possível aprovação.'
  },
  {
    id: 'SP', name: 'São Paulo', opportunity: 'Projeto', opportunityLabel: 'Projeto de Lei nº 7/2024',
    lawDisposition: 'Não, mas dispõe de Projeto de Lei',
    temporalAspect: '-',
    observations: 'São Paulo já dispõe do Projeto de Lei nº 7/2024 normatizando o tema, fazendo-se necessário o acompanhamento da possível aprovação.'
  },

  // ESTADOS COM OPORTUNIDADE TRIBUTÁRIA
  {
    id: 'AP', name: 'Amapá', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não',
    temporalAspect: '-',
    observations: 'A Lei nº 3149/2024, que regulamenta a incidência do ITCMD no Amapá é posterior à EC 132/23, mas não diferencia as operações do exterior de operações ocorridas no Estado.'
  },
  {
    id: 'AC', name: 'Acre', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei Complementar nº 373, de 11 de dezembro de 2020',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação dispõe acerca da incidência de ITCMD na hipótese em que o de cujus era residente ou domiciliado no exterior, no entanto, foi estabelecida antes da EC 132/23.'
  },
  {
    id: 'CE', name: 'Ceará', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 15.812, de 20.07.15 (D.O. 23.07.15)',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'DF', name: 'Distrito Federal', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 3.804, de 08 de fevereiro de 2006',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação. Ainda, a Solução de Consulta 01/2024.'
  },
  {
    id: 'ES', name: 'Espírito Santo', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 10.011 de 20 de maio de 2013',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'MA', name: 'Maranhão', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação. Ainda, a Solução de Consulta 01/2024.'
  },
  {
    id: 'MT', name: 'Mato Grosso', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei Ordinária nº 7850, de 18 de dezembro de 2002',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'MS', name: 'Mato Grosso do Sul', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado (Lei nº 1810 de 22/12/1997) é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'PA', name: 'Pará', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado (Lei nº 5529 de 05/01/1989 e Lei nº 8868 de 10/06/2019) é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'RJ', name: 'Rio de Janeiro', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação. Além disso, existe parecer normativo favorável ao contribuinte.'
  },
  {
    id: 'RS', name: 'Rio Grande do Sul', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 8.821 de 27/01/1989',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'RO', name: 'Rondônia', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 959, de 28 de dezembro de 2000',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação. NOTA: DEC 26.559/21 trata de doações.'
  },
  {
    id: 'RR', name: 'Roraima', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado (Lei nº 59 de 28/12/1993) é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'SC', name: 'Santa Catarina', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado (Lei nº 13.136, de 25 de novembro de 2004) é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'SE', name: 'Sergipe', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Não há regulamentação sobre doações e heranças recebidas do exterior',
    temporalAspect: '-',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado (Lei nº 7.724, de 08 de novembro de 2013) é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  },
  {
    id: 'TO', name: 'Tocantins', opportunity: 'Sim', opportunityLabel: 'Sim',
    lawDisposition: 'Lei nº 1287/01',
    temporalAspect: 'Anterior à EC nº 132/23',
    observations: 'A legislação que regulamenta a incidência do ITCMD no Estado é anterior à EC 132/23 e não foi identificada nenhuma iniciativa de projeto de lei em tramitação.'
  }
];
