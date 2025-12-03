export interface FotoLaudo {
    id: number;
    nomeArquivo: string;
    caminhoArquivo: string;
    tamanhoArquivo?: number;
    tipoMime?: string;
    descricao?: string;
    criadoEm: Date;
}
