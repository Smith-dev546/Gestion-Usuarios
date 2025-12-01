import './Table.css';

const Table = ({ 
  columns, 
  data, 
  loading = false, 
  emptyMessage = 'No hay datos disponibles',
  onRowClick,
}) => {
  if (loading) {
    return (
      <div className="table-loading">
        <div className="spinner"></div>
        <p>Cargando...</p>
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="table-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <>
      {/* Vista de tabla para desktop */}
      <div className="table-container table-container--desktop">
        <table className="table">
          <thead className="table__head">
            <tr>
              {columns.map((column, index) => (
                <th 
                  key={index} 
                  className="table__header"
                  style={{ width: column.width }}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="table__body">
            {data.map((row, rowIndex) => (
              <tr 
                key={rowIndex} 
                className={`table__row ${onRowClick ? 'table__row--clickable' : ''}`}
                onClick={() => onRowClick && onRowClick(row)}
              >
                {columns.map((column, colIndex) => (
                  <td key={colIndex} className="table__cell">
                    {column.render ? column.render(row) : row[column.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Vista de tarjetas para móvil */}
      <div className="table-cards table-cards--mobile">
        {data.map((row, rowIndex) => (
          <div 
            key={rowIndex} 
            className={`table-card ${onRowClick ? 'table-card--clickable' : ''}`}
            onClick={() => onRowClick && onRowClick(row)}
          >
            {columns.map((column, colIndex) => (
              <div key={colIndex} className="table-card__row">
                <span className="table-card__label">{column.header}</span>
                <span className="table-card__value">
                  {column.render ? column.render(row) : row[column.accessor]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
};

export default Table;
