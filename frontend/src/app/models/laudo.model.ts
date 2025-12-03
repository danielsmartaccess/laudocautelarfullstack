import { FotoLaudo } from "./foto-laudo.model";

export interface Laudo {
    id: number;
    // Identificação
    placa: string;
    vin: string;
    motor?: string;
    anoModelo?: string;
    crlvOk: string;
    historicoRisco: string;

    // Estrutura
    longarinas: string;
    colunas: string;
    cortafogo: string;
    colisaoGrave: string;
    obsEstrutura?: string;

    // Pintura
    pinturaEsp?: number;
    tonalidade: string;
    vidrosOrig: string;
    faroisOrig: string;
    obsPintura?: string;

    // Anti-Enchente
    oxidacao: string;
    carpetes: string;
    odor: string;
    eletricoGeral: string;

    // OBD
    falhasObd: string;
    kmObd?: number;
    consistenciaKm: string;
    airbags: string;
    obsObd?: string;

    // Mecânica
    vazamentos: string;
    pneus: string;
    suspensao: string;

    // Testes
    direcao: string;
    freios: string;
    sistemaEletrico: string;

    // Conclusão
    statusVeiculo: string;
    inspetor?: string;
    observacoesFinais?: string;

    // Score
    ipaScore: number;
    ipaBadge?: string;
    ipaNotas?: string[]; // JSON array in backend, string[] here

    // Relacionamentos
    fotos?: FotoLaudo[];

    criadoEm: Date;
    atualizadoEm: Date;
}
