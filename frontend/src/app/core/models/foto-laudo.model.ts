/**
 * Representa o metadado de uma foto vinculada a um laudo cautelar.
 */
export interface FotoLaudo {
  id: number;
  nomeArquivo: string;
  caminhoArquivo: string;
  tamanhoArquivo?: number;
  tipoMime?: string;
  descricao?: string;
  criadoEm: string | Date;
}
