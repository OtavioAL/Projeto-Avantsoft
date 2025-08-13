import React from 'react';
import ContainerDefault from '@/components/ContainerDefault';
import { ClientsProvider } from '@/context/ClientsContext';
import { Container } from './components/Container';

const Statistics = () => {
  return (
    <ClientsProvider>
      <ContainerDefault>
        <Container />
      </ContainerDefault>
    </ClientsProvider>
  );
};

export default Statistics;
