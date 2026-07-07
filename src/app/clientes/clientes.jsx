import React, { useState, useEffect } from 'react';
import { useClientes } from '../../features/clientes/hooks/useClientes';
import { ClienteForm } from '../../features/clientes/components/ClienteForm';
import { ClienteSearch } from '../../features/clientes/components/ClienteSearch';
import { DataTable } from '../../common/components/ui/DataTable';
import { Modal } from '../../common/components/ui/Modal';
import { Button } from '../../common/components/ui/Button';
import { useAuthContext } from '../../context/AuthContext';
import { Spinner } from '../../common/components/ui/Spinner';

export function ClientesPage() {
  const { clientes, loading, error, buscar, setClientes } = useClientes();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { isAdmin, isOperador } = useAuthContext();

  useEffect(() => {
    buscar('');
  }, [buscar]);

  const handleCreateSuccess = (nuevoCliente) => {
    setClientes((prev) => [nuevoCliente, ...prev]);
    setIsFormOpen(false);
  };

  const columns = [
    { header: 'DNI', accessor: 'dni', sortable: true },
    {
      header: 'Nombre Completo',
      accessor: (row) => `${row.nombre} ${row.apellidoPaterno} ${row.apellidoMaterno}`,
      sortable: true
    },
    { header: 'Correo', accessor: 'email', sortable: true },
    { header: 'Teléfono', accessor: 'telefono' }
  ];

  return (
    <div className="clientes-page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-extrabold" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>Gestión de Clientes</h1>
          <p className="text-muted">Busca y registra clientes validados por RENIEC</p>
        </div>
        {(isAdmin || isOperador) && (
          <Button onClick={() => setIsFormOpen(true)}>+ Nuevo Cliente</Button>
        )}
      </div>

      {error && <div className="auth-error">{error}</div>}

      <ClienteSearch onSearch={buscar} />

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <DataTable
          columns={columns}
          data={clientes}
          emptyMessage="No se encontraron clientes registrados en el sistema."
        />
      )}

      <Modal isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} title="Registrar Nuevo Cliente">
        <ClienteForm onSuccess={handleCreateSuccess} onCancel={() => setIsFormOpen(false)} />
      </Modal>
    </div>
  );
}
export default ClientesPage;
