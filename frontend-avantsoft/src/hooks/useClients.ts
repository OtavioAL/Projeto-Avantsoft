import { REACT_QUERY_KEYS } from '@/const';
import { ClientNormalize, ClientsResponse } from '@/interface/clients';
import { IPropsErrosRequest } from '@/interface/errors-request';
import { queryClient } from '@/lib/queryClient';
import deleteClient from '@/services/clients/deleteClient';
import useGetClients from '@/services/clients/getClients';
import postClient from '@/services/clients/postClient';
import { PostClientProps } from '@/services/clients/postClient/types';
import { normalizeClientList } from '@/utils/normalizeClient';
import { useMutation } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

export function useClients() {
  const [clientsList, setClientList] = useState<ClientNormalize[]>();
  const { data: dataclientsList, isLoading: isLoadingClients } = useGetClients();

  const { mutate: mutatePostClient, isPending: isLoadingCreateClient } = useMutation<
    ClientNormalize,
    Error,
    PostClientProps
  >({
    mutationFn: postClient,
    onSuccess: (data) => {
      toast.success('Cliente criado com sucesso!');
      /*
      Somente simulando a adição do novo cliente pq não tem a requisição
    */
      setClientList((oldState) => [...(oldState || []), data]);
      queryClient.invalidateQueries({ queryKey: [REACT_QUERY_KEYS.clients.GetClients] });
    },
    onError: (error: IPropsErrosRequest) => {
      toast.error(error.response?.data?.message || 'Erro ao adicionar cliente.');
    },
  });

  const { mutate: mutateDeleteClient, isPending: isLoadingDeleteClient } = useMutation({
    mutationFn: deleteClient,
    onSuccess: (data) => {
      toast.success('Cliente excluido com sucesso!');
      setClientList((oldState) => oldState?.filter((client) => client.id !== data.id));
      queryClient.invalidateQueries({ queryKey: [REACT_QUERY_KEYS.clients.GetClients] });
    },
    onError: (error: IPropsErrosRequest) => {
      toast.error(error.response?.data?.message || 'Erro ao excluir cliente.');
    },
  });

  useEffect(() => {
    if (dataclientsList) {
      setClientList(normalizeClientList(dataclientsList as ClientsResponse['data']));
    }
  }, [dataclientsList]);

  const handleCreateClient = (data: PostClientProps) => {
    mutatePostClient(data);
  };

  const handleDeleteClient = (id: string) => {
    if (!id || !clientsList) return;
    const hasClient = clientsList?.some((client) => client.id === id);
    if (!hasClient) {
      toast.error('Cliente não encontrado.');
      return;
    }
    mutateDeleteClient({ id });
  };

  return {
    clientsList,
    isLoadingClients,
    isLoadingCreateClient,
    isLoadingDeleteClient,
    createClient: handleCreateClient,
    deleteClient: handleDeleteClient,
  };
}
