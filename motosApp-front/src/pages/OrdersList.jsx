import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ESTADOS = ['RECIBIDA', 'DIAGNOSTICO', 'EN_PROCESO', 'LISTA', 'ENTREGADA', 'CANCELADA'];

const STATUS_COLORS = {
  RECIBIDA: { bg: '#E0F2FE', text: '#0369A1' },
  DIAGNOSTICO: { bg: '#FEF3C7', text: '#92400E' },
  EN_PROCESO: { bg: '#E0E7FF', text: '#3730A3' },
  LISTA: { bg: '#DCFCE7', text: '#166534' },
  ENTREGADA: { bg: '#F1F5F9', text: '#475569' },
  CANCELADA: { bg: '#FEE2E2', text: '#991B1B' },
};

const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [plateFilter, setPlateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchOrders = async () => {
    try {
      const params = { page, pageSize: 10 };
      if (plateFilter) params.plate = plateFilter;
      if (statusFilter !== '') params.status = statusFilter;

      const response = await api.get('/work-orders', { params });
      setOrders(response.data.rows);
      setTotalPages(Math.ceil(response.data.count / 10));
    } catch (error) {
      console.error('Error al obtener las órdenes:', error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [plateFilter, statusFilter, page]);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h2 style={styles.title}>Órdenes de Trabajo</h2>
          <p style={styles.subtitle}>Gestiona y supervisa el estado de los servicios</p>
        </div>
        <Link to="/create-order" style={{ textDecoration: 'none' }}>
          <button style={styles.primaryButton}>
            <span>+</span> Nueva Orden
          </button>
        </Link>
      </div>

      <div style={styles.filterCard}>
        <div style={styles.searchGroup}>
          <input
            type="text"
            placeholder="Buscar por placa (ej. ABC-123)..."
            value={plateFilter}
            onChange={(e) => { setPlateFilter(e.target.value); setPage(1); }}
            style={styles.input}
          />
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            style={styles.select}
          >
            <option value="">Todos los estados</option>
            {ESTADOS.map((estado, index) => (
              <option key={index} value={index}>{estado}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Placa</th>
              <th style={styles.th}>Cliente</th>
              <th style={styles.th}>Estado</th>
              <th style={styles.th}>Fecha</th>
              <th style={styles.th}>Total</th>
              <th style={{ ...styles.th, textAlign: 'right' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => {
                const statusName = ESTADOS[order.status];
                const statusStyle = STATUS_COLORS[statusName] || STATUS_COLORS.ENTREGADA;
                
                return (
                  <tr key={order.id} style={styles.tr}>
                    <td style={styles.td}>
                      <span style={styles.plateBadge}>{order.moto?.placa}</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.clientName}>{order.moto?.cliente?.name}</div>
                    </td>
                    <td style={styles.td}>
                      <span style={{
                        ...styles.statusBadge,
                        backgroundColor: statusStyle.bg,
                        color: statusStyle.text
                      }}>
                        {statusName}
                      </span>
                    </td>
                    <td style={styles.td}>{new Date(order.entryDate).toLocaleDateString()}</td>
                    <td style={{ ...styles.td, fontWeight: '600' }}>${order.total.toLocaleString()}</td>
                    <td style={{ ...styles.td, textAlign: 'right' }}>
                      <Link to={`/orders/${order.id}`} style={styles.actionLink}>
                        Ver detalles →
                      </Link>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="6" style={styles.noData}>
                  No se encontraron órdenes que coincidan con la búsqueda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={styles.pagination}>
        <p style={styles.pageInfo}>Página {page} de {totalPages || 1}</p>
        <div style={styles.buttonGroup}>
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            style={page === 1 ? styles.disabledButton : styles.paginationButton}
          >
            Anterior
          </button>
          <button
            disabled={page >= totalPages || totalPages === 0}
            onClick={() => setPage(page + 1)}
            style={(page >= totalPages || totalPages === 0) ? styles.disabledButton : styles.paginationButton}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '40px',
    width: '100%',
    margin: '0',
    fontFamily: '"Inter", -apple-system, sans-serif',
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    boxSizing: 'border-box',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    margin: 0,
    color: '#0f172a',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '14px',
    color: '#64748b',
    margin: '4px 0 0 0',
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '10px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)',
  },
  filterCard: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    marginBottom: '24px',
    border: '1px solid #f1f5f9',
  },
  searchGroup: {
    display: 'flex',
    gap: '16px',
  },
  input: {
    flex: 3,
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
  },
  select: {
    flex: 1,
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    backgroundColor: 'white',
    fontSize: '14px',
    cursor: 'pointer',
  },
  tableWrapper: {
    backgroundColor: 'white',
    borderRadius: '16px',
    boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    overflow: 'hidden',
    border: '1px solid #f1f5f9',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '14px',
  },
  th: {
    padding: '18px 24px',
    backgroundColor: '#f8fafc',
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontSize: '11px',
    borderBottom: '1px solid #f1f5f9',
  },
  tr: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'background-color 0.2s ease',
  },
  td: {
    padding: '20px 24px',
    verticalAlign: 'middle',
  },
  plateBadge: {
    backgroundColor: '#1e293b',
    color: 'white',
    padding: '6px 10px',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '12px',
    letterSpacing: '0.5px',
    display: 'inline-block',
  },
  clientName: {
    fontWeight: '500',
    color: '#334155',
  },
  statusBadge: {
    padding: '6px 14px',
    borderRadius: '99px',
    fontSize: '11px',
    fontWeight: '700',
    display: 'inline-block',
    letterSpacing: '0.025em',
  },
  actionLink: {
    color: '#2563eb',
    textDecoration: 'none',
    fontWeight: '600',
    fontSize: '13px',
    transition: 'color 0.2s',
  },
  noData: {
    textAlign: 'center',
    padding: '60px',
    color: '#94a3b8',
    fontSize: '15px',
  },
  pagination: {
    marginTop: '32px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageInfo: {
    fontSize: '14px',
    color: '#64748b',
    fontWeight: '500',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
  },
  paginationButton: {
    padding: '10px 20px',
    backgroundColor: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: '600',
    color: '#475569',
    transition: 'all 0.2s',
  },
  disabledButton: {
    padding: '10px 20px',
    backgroundColor: '#f1f5f9',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    color: '#cbd5e1',
    cursor: 'not-allowed',
  }
};

export default OrdersList;