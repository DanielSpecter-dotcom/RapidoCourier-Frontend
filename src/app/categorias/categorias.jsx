import React, { useState, useEffect } from 'react';
import { useCategorias } from '../../features/categorias/hooks/useCategorias';
import { CategoriaForm } from '../../features/categorias/components/CategoriaForm';
import { CategoriaList } from '../../features/categorias/components/CategoriaList';
import { Modal } from '../../common/components/ui/Modal';
import { ConfirmDialog } from '../../common/components/ui/ConfirmDialog';
import { Button } from '../../common/components/ui/Button';
import { useAuthContext } from '../../context/AuthContext';
import { useToast } from '../../common/hooks/useToast';
import { Spinner } from '../../common/components/ui/Spinner';

export function CategoriasPage() {
  const { categorias, loading, error, cargar, crear, actualizar, eliminar } = useCategorias();
  const { isAdmin, isOperador } = useAuthContext();
  const { showToast } = useToast();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [deletingCategory, setDeletingCategory] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const handleCreate = async (nombre) => {
    setActionLoading(true);
    try {
      await crear(nombre);
      showToast('Categoría creada exitosamente', 'success');
      setIsCreateOpen(false);
    } catch (err) {
      showToast(err.message || 'Error al crear categoría', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdate = async (nombre) => {
    setActionLoading(true);
    try {
      await actualizar(editingCategory.id, nombre);
      showToast('Categoría actualizada exitosamente', 'success');
      setEditingCategory(null);
    } catch (err) {
      showToast(err.message || 'Error al actualizar categoría', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    setActionLoading(true);
    try {
      await eliminar(deletingCategory.id);
      showToast('Categoría eliminada exitosamente', 'success');
      setDeletingCategory(null);
    } catch (err) {
      showToast(err.message || 'Error al eliminar categoría', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="categorias-page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-extrabold" style={{ fontSize: '2rem', color: 'var(--color-primary)' }}>Categorías de Paquetes</h1>
          <p className="text-muted">Gestiona las etiquetas y tipos de embalaje para los envíos</p>
        </div>
        {(isAdmin || isOperador) && (
          <Button onClick={() => setIsCreateOpen(true)}>+ Nueva Categoría</Button>
        )}
      </div>

      {error && <div className="auth-error">{error}</div>}

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <CategoriaList
          categorias={categorias}
          isAdmin={isAdmin}
          isOperador={isOperador}
          onEdit={(cat) => setEditingCategory(cat)}
          onDelete={(cat) => setDeletingCategory(cat)}
        />
      )}

      {/* Modal Crear */}
      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title="Crear Categoría">
        <CategoriaForm
          onSubmit={handleCreate}
          onCancel={() => setIsCreateOpen(false)}
          isLoading={actionLoading}
        />
      </Modal>

      {/* Modal Editar */}
      <Modal isOpen={Boolean(editingCategory)} onClose={() => setEditingCategory(null)} title="Editar Categoría">
        <CategoriaForm
          initialValue={editingCategory?.nombre || ''}
          onSubmit={handleUpdate}
          onCancel={() => setEditingCategory(null)}
          isLoading={actionLoading}
        />
      </Modal>

      {/* Confirmación Eliminar */}
      <ConfirmDialog
        isOpen={Boolean(deletingCategory)}
        onClose={() => setDeletingCategory(null)}
        onConfirm={handleDelete}
        title="Eliminar Categoría"
        message={`¿Estás seguro de que deseas eliminar la categoría "${deletingCategory?.nombre}"?`}
        isLoading={actionLoading}
      />
    </div>
  );
}
export default CategoriasPage;
