/** Modelo base para inspetores, reutilizado nas telas administrativas. */
export interface Inspetor {
  id: number;
  nome: string;
  email: string;
  telefone?: string;
  registro?: string;
  ativo: boolean;
  criadoEm: string | Date;
}
