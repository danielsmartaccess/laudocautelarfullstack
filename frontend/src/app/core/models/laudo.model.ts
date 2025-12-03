import { FotoLaudo } from './foto-laudo.model';

/**
 * Representa o Laudo Cautelar completo conforme o backend (Trabalho 1).
 * A interface é reutilizada em toda a SPA para garantir tipagem consistente
 * entre páginas, serviços e gerenciamento de estado.
 */
export interface Laudo {
  id: number;
  placa: string;
  vin: string;
  motor?: string;
  anoModelo?: string;
  crlvOk: string;
  historicoRisco: string;
  longarinas: string;
  colunas: string;
  cortafogo: string;
  colisaoGrave: string;
  obsEstrutura?: string;
  pinturaEsp?: number;
  tonalidade: string;
  vidrosOrig: string;
  faroisOrig: string;
  obsPintura?: string;
  oxidacao: string;
  carpetes: string;
  odor: string;
  eletricoGeral: string;
  falhasObd: string;
  kmObd?: number;
  consistenciaKm: string;
  airbags: string;
  obsObd?: string;
  vazamentos: string;
  pneus: string;
  suspensao: string;
  direcao: string;
  freios: string;
  sistemaEletrico: string;
  statusVeiculo: string;
  inspetor?: string;
  observacoesFinais?: string;
  ipaScore: number;
  ipaBadge?: string;
  ipaNotas?: string[];
  fotos?: FotoLaudo[];
  criadoEm: string | Date;
  atualizadoEm: string | Date;
}

/**
 * Modelo utilitário para criação/edição de laudos onde parte dos campos
 * podem ser opcionais (ex.: formulário de cadastro).
 */
export type LaudoDraft = Partial<Laudo>;
