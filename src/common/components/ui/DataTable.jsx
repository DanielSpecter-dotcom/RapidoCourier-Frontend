import React, { useState, useMemo } from 'react';

export function DataTable({
  columns = [],
  data = [],
  actions = null, // function (row) => ReactNode
  emptyMessage = 'No se encontraron registros',
  itemsPerPage = 10
}) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);

  // Ordenamiento
  const handleSort = (key, sortable) => {
    if (!sortable) return;
    if (sortKey === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
    setCurrentPage(1);
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    const sorted = [...data];
    sorted.sort((a, b) => {
      let valA = a[sortKey];
      let valB = b[sortKey];

      // Manejar accessors tipo función si se pasan en la metadata de columna
      const col = columns.find(c => c.accessor === sortKey);
      if (col && typeof col.renderValue === 'function') {
        valA = col.renderValue(a);
        valB = col.renderValue(b);
      }

      if (valA === undefined || valA === null) valA = '';
      if (valB === undefined || valB === null) valB = '';

      if (typeof valA === 'string') {
        return sortDirection === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      } else {
        return sortDirection === 'asc' ? valA - valB : valB - valA;
      }
    });
    return sorted;
  }, [data, sortKey, sortDirection, columns]);

  // Paginación
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    return sortedData.slice(start, end);
  }, [sortedData, currentPage, itemsPerPage]);

  return (
    <div className="table-wrapper animate-fade-in">
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  onClick={() => handleSort(col.accessor, col.sortable)}
                  className={col.sortable ? 'sortable-header' : ''}
                  style={{ width: col.width }}
                >
                  <div className="th-content">
                    {col.header}
                    {col.sortable && sortKey === col.accessor && (
                      <span className="sort-arrow">
                        {sortDirection === 'asc' ? ' ▴' : ' ▾'}
                      </span>
                    )}
                  </div>
                </th>
              ))}
              {actions && <th className="actions-header">Acciones</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + (actions ? 1 : 0)}
                  className="empty-cell"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              paginatedData.map((row, rIdx) => (
                <tr key={row.id || rIdx}>
                  {columns.map((col, cIdx) => {
                    let value;
                    if (typeof col.accessor === 'function') {
                      value = col.accessor(row);
                    } else if (col.renderCell) {
                      value = col.renderCell(row);
                    } else {
                      value = row[col.accessor];
                    }
                    return <td key={cIdx}>{value !== undefined && value !== null ? value : ''}</td>;
                  })}
                  {actions && (
                    <td className="actions-cell">
                      <div className="actions-container">{actions(row)}</div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="table-pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          >
            Anterior
          </button>
          <span className="pagination-info">
            Página {currentPage} de {totalPages}
          </span>
          <button
            className="pagination-btn"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
}
