export interface Inspetor {
    id: number;
    email: string;
    nome: string;
    telefone?: string;
    registro?: string;
    ativo: boolean;
    criadoEm: Date;
    atualizadoEm: Date;
}
