import React from 'react';
import { DataTable } from '../../../common/components/ui/DataTable';
import { Button } from '../../../common/components/ui/Button';

export function CategoriaList({ categorias, onEdit, onDelete, isAdmin, isOperador }) {
  const columns = [
    { header: 'ID', accessor: 'id', sortable: true, width: '35%' },
    { header: 'Nombre de Categoría', accessor: 'nombre', sortable: true, width: '45%' }
  ];

  const actions = (row) => (
    <>
      {(isAdmin || isOperador) && (
        <Button variant="secondary" size="sm" onClick={() => onEdit(row)}>
          Editar
        </Button>
      )}
      {isAdmin && (
        <Button variant="danger" size="sm" onClick={() => onDelete(row)}>
          Eliminar
        </Button>
      )}
    </>
  );

  return (
    <DataTable
      columns={columns}
      data={categorias}
      actions={(isAdmin || isOperador) ? actions : null}
      emptyMessage="No hay categorías registradas."
    />
  );
}
export default CategoriaList;
