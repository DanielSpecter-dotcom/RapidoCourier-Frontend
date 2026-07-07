import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { usePaquetes } from '../../features/paquetes/hooks/usePaquetes';
import { PaqueteForm } from '../../features/paquetes/components/PaqueteForm';
import { PaqueteFilters } from '../../features/paquetes/components/PaqueteFilters';
import { UpdateEstadoModal } from '../../features/paquetes/components/UpdateEstadoModal';
import { AsignarCategoriaModal } from '../../features/paquetes/components/AsignarCategoriaModal';
import { EstadoTimeline } from '../../features/paquetes/components/EstadoTimeline';
import { DataTable } from '../../common/components/ui/DataTable';
import { Modal } from '../../common/components/ui/Modal';
import { ConfirmDialog } from '../../common/components/ui/ConfirmDialog';
import { Button } from '../../common/components/ui/Button';
import { useAuthContext } from '../../context/AuthContext';
import { useToast } from '../../common/hooks/useToast';
import { Spinner } from '../../common/components/ui/Spinner';
import { Badge } from '../../common/components/ui/Badge';
import { obtenerHistorial, asignarCategoria } from '../../services/paqueteService';

export function PaquetesPage() {
  const { paquetes, loading, error, buscar, cambiarEstado, eliminar, setPaquetes } = usePaquetes();
  const { isAdmin, isOperador } = useAuthContext();
  const { showToast } = useToast();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [activePaqueteForStatus, setActivePaqueteForStatus] = useState(null);
  const [activePaqueteForCat, setActivePaqueteForCat] = useState(null);
  const [activePaqueteForHist, setActivePaqueteForHist] = useState(null);
  const [deletingPaqueteId, setDeletingPaqueteId] = useState(null);

  const [historyList, setHistoryList] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  useEffect(() => {
    buscar({});
  }, [buscar]);

  const handleCreateSuccess = (nuevoPaquete) => {
    setPaquetes((prev) => [nuevoPaquete, ...prev]);
    setIsCreateOpen(false);
    showToast('Envío registrado con éxito', 'success');
  };

  const handleStatusUpdate = async (id, nuevoEstado) => {
    try {
      await cambiarEstado(id, nuevoEstado);
      showToast('Estado del paquete actualizado', 'success');
    } catch (err) {
      showToast('Error al cambiar el estado del paquete', 'error');
    }
  };

  const handleAssignCategory = async (paqueteId, categoriaId) => {
    try {
      const { data } = await asignarCategoria(paqueteId, categoriaId);
      setPaquetes(prev => prev.map(p => p.id === paqueteId ? data.data : p));
      showToast('Categoría asignada con éxito al paquete', 'success');
    } catch (err) {
      showToast('Error al asignar la categoría', 'error');
      throw err;
    }
  };

  const handleDelete = async () => {
    try {
      await eliminar(deletingPaqueteId);
      showToast('Envío eliminado con éxito', 'success');
      setDeletingPaqueteId(null);
    } catch (err) {
      showToast('Error al eliminar el envío', 'error');
    }
  };

  const openHistory = async (pkg) => {
    setActivePaqueteForHist(pkg);
    setLoadingHistory(true);
    setHistoryList([]);
    try {
      const { data } = await obtenerHistorial(pkg.id);
      setHistoryList(data.data || []);
    } catch (err) {
      showToast('Error al cargar el historial del paquete', 'error');
    } finally {
      setLoadingHistory(false);
    }
  };

  const columns = [
    {
      header: 'Código',
      accessor: 'codigoRastreo',
      sortable: true,
      renderCell: (row) => (
        <Link to={`/app/paquetes/${row.id}`} className="auth-link">
          {row.codigoRastreo}
        </Link>
      )
    },
    { header: 'Descripción', accessor: 'descripcion' },
    { header: 'Origen', accessor: 'sucursalOrigen', sortable: true },
    { header: 'Destino', accessor: 'sucursalDestino', sortable: true },
    { header: 'Peso (Kg)', accessor: 'pesoKg' },
    {
      header: 'Tarifa (S/.)',
      accessor: (row) => row.tarifa !== undefined ? `S/. ${row.tarifa.toFixed(2)}` : '-'
    },
    {
      header: 'Estado',
      accessor: 'estadoActual',
      sortable: true,
      renderCell: (row) => <Badge value={row.estadoActual} type="status" />
    }
  ];

  const renderActions = (row) => (
    <>
      <Button variant="outline" size="sm" onClick={() => openHistory(row)}>
        Historial
      </Button>
      {(isAdmin || isOperador) && (
        <>
          <Button variant="secondary" size="sm" onClick={() => setActivePaqueteForStatus(row)}>
            Estado
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setActivePaqueteForCat(row)}>
            Categoría
          </Button>
        </>
      )}
      {isAdmin && (
        <Button variant="danger" size="sm" onClick={() => setDeletingPaqueteId(row.id)}>
          Eliminar
        </Button>
      )}
    </>
  );

  return (
    <div className="paquetes-page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-extrabold" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>Gestión de Paquetes</h1>
          <p className="text-muted">Control de registros, tarifas, rutas y trazabilidad de envíos</p>
        </div>
        {(isAdmin || isOperador) && (
          <Button onClick={() => setIsCreateOpen(true)}>+ Registrar Envío</Button>
        )}
      </div>

      {error && <div className="auth-error">{error}</div>}

      <PaqueteFilters onFilter={buscar} />

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <DataTable
          columns={columns}
          data={paquetes}
          actions={renderActions}
          emptyMessage="No se encontraron paquetes registrados."
        />
      )}

      {/* Modal Registrar Envío */}
      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Registrar Nuevo Envío">
        <PaqueteForm onSuccess={handleCreateSuccess} onCancel={() => setIsCreateOpen(false)} />
      </Modal>

      {/* Modal Cambiar Estado */}
      <UpdateEstadoModal
        isOpen={Boolean(activePaqueteForStatus)}
        onClose={() => setActivePaqueteForStatus(null)}
        paquete={activePaqueteForStatus}
        onUpdate={handleStatusUpdate}
      />

      {/* Modal Asignar Categoría */}
      <AsignarCategoriaModal
        isOpen={Boolean(activePaqueteForCat)}
        onClose={() => setActivePaqueteForCat(null)}
        paquete={activePaqueteForCat}
        onAssign={handleAssignCategory}
      />

      {/* Modal Historial */}
      <Modal
        isOpen={Boolean(activePaqueteForHist)}
        onClose={() => setActivePaqueteForHist(null)}
        title={`Historial de Trazabilidad - ${activePaqueteForHist?.codigoRastreo}`}
      >
        {loadingHistory ? (
          <Spinner size="md" />
        ) : (
          <EstadoTimeline historial={historyList} />
        )}
      </Modal>

      {/* Confirmación Eliminar Envío */}
      <ConfirmDialog
        isOpen={Boolean(deletingPaqueteId)}
        onClose={() => setDeletingPaqueteId(null)}
        onConfirm={handleDelete}
        title="Eliminar Envío"
        message="¿Estás seguro de que deseas eliminar permanentemente este registro de envío? Esta acción no se puede deshacer."
      />
    </div>
  );
}
export default PaquetesPage;
