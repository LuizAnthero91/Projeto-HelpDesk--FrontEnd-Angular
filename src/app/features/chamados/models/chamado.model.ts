export type StatusChamado =
  | 'ABERTO'
  | 'EM_ATENDIMENTO'
  | 'RESOLVIDO'
  | 'CANCELADO';

export type PrioridadeChamado =
  | 'BAIXA'
  | 'MEDIA'
  | 'ALTA'
  | 'URGENTE';

export interface Chamado {
  id: number;
  titulo: string;
  descricao: string;
  solicitante: string;
  emailSolicitante: string;
  status: StatusChamado;
  prioridade: PrioridadeChamado;
  dataAbertura: string;
  dataAtualizacao: string;
}

export interface ChamadoRequest {
  titulo: string;
  descricao: string;
  solicitante: string;
  emailSolicitante: string;
  prioridade: PrioridadeChamado;
}
