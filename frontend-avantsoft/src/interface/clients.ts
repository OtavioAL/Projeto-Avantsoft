export type Cliente = {
  info: {
    nomeCompleto: string;
    detalhes: {
      email: string;
      nascimento: string;
    };
  };
  duplicado?: {
    nomeCompleto: string;
  };
  estatisticas: {
    vendas: { data: string; valor: number }[];
  };
};

export type ClientsResponse = {
  data: { clientes: Cliente[] };
  meta: { registroTotal: number; pagina: number };
  redundante: { status: string };
};

export type ClientNormalize = {
  id: string;
  name: string;
  email: string;
  date: string;
  sales: { data: string; valor: number }[];
};
