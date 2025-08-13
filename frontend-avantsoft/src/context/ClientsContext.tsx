import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useClients } from '../hooks/useClients';
import { ClientNormalize } from '@/interface/clients';
import { getTopClients } from '@/utils/clientStats';

type ClientsContextType = {
  clientsList?: ClientNormalize[];
  topByTotalSales?: ClientNormalize;
  topByAverageSale?: ClientNormalize;
  topByPurchaseFrequency?: ClientNormalize;
  isLoadingClients?: boolean;
  isLoadingCreateClient?: boolean;
  isLoadingDeleteClient?: boolean;
  createClient: (client: ClientNormalize) => void;
  deleteClient: (id: string) => void;
};

const ClientsContext = createContext({} as ClientsContextType);

interface ClientProviderProps {
  children: React.ReactNode;
}

export function ClientsProvider({ children }: ClientProviderProps) {
  const {
    clientsList,
    isLoadingClients,
    isLoadingCreateClient,
    createClient,
    deleteClient,
    isLoadingDeleteClient,
  } = useClients();
  const [topByTotalSales, setTopByTotalSales] = useState<ClientNormalize>({} as ClientNormalize);
  const [topByAverageSale, setTopByAverageSale] = useState<ClientNormalize>({} as ClientNormalize);
  const [topByPurchaseFrequency, setTopByPurchaseFrequency] = useState<ClientNormalize>(
    {} as ClientNormalize
  );

  const topClients = useMemo(() => getTopClients(clientsList as ClientNormalize[]), [clientsList]);

  useEffect(() => {
    if (topClients) {
      setTopByTotalSales(topClients.topByTotalSales);
      setTopByAverageSale(topClients.topByAverageSale);
      setTopByPurchaseFrequency(topClients.topByPurchaseFrequency);
    }
  }, [topClients]);

  return (
    <ClientsContext.Provider
      value={{
        clientsList,
        isLoadingClients,
        topByTotalSales,
        topByPurchaseFrequency,
        topByAverageSale,
        isLoadingCreateClient,
        isLoadingDeleteClient,
        createClient,
        deleteClient,
      }}
    >
      {children}
    </ClientsContext.Provider>
  );
}

export function useClientsContext() {
  return useContext(ClientsContext);
}
