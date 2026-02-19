import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const ESTADOS_TEXTO = ['RECIBIDA', 'DIAGNOSTICO', 'EN_PROCESO', 'LISTA', 'ENTREGADA', 'CANCELADA'];

const STATUS_COLORS = {
  RECIBIDA: { bg: '#E0F2FE', text: '#0369A1' },
  DIAGNOSTICO: { bg: '#FEF3C7', text: '#92400E' },
  EN_PROCESO: { bg: '#E0E7FF', text: '#3730A3' },
  LISTA: { bg: '#DCFCE7', text: '#166534' },
  ENTREGADA: { bg: '#F1F5F9', text: '#475569' },
  CANCELADA: { bg: '#FEE2E2', text: '#991B1B' },
};

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [order, setOrder] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  
  const [newItem, setNewItem] = useState({
    type: 'Mano de obra',
    description: '',
    count: 1,
    unitValue: 0
  });

  const fetchOrder = async () => {
    try {
      const response = await api.get(`/work-orders/${id}`);
      setOrder(response.data);
      setErrorMsg('');
    } catch (error) {
      setErrorMsg('Error al cargar la orden');
    }
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleStatusChange = async (newStatusText) => {
    try {
      await api.patch(`/work-orders/${id}/status`, { status: newStatusText });
      fetchOrder();
    } catch (error) {
      setErrorMsg(error.response?.data?.error || 'Error al cambiar el estado');
    }
  };

  const handleAddItem = async () => {
    if (!newItem.description || newItem.count <= 0 || newItem.unitValue < 0) {
      setErrorMsg('Verifique los datos del ítem (descripción, cantidad > 0, valor >= 0)');
      return;
    }

    try {
      await api.post(`/work-orders/${id}/items`, newItem);
      setNewItem({ type: 'Mano de obra', description: '', count: 1, unitValue: 0 });
      fetchOrder(); 
    } catch (error) {
      setErrorMsg(error.response?.data?.error || 'Error al agregar ítem');
    }
  };

  const handleDeleteItem = async (itemId) => {
    try {
      await api.delete(`/work-orders/items/${itemId}`);
      fetchOrder();
    } catch (error) {
      setErrorMsg(error.response?.data?.error || 'Error al eliminar ítem');
    }
  };

  if (!order) return <div style={styles.loading}>Cargando orden...</div>;

  const currentStatusName = ESTADOS_TEXTO[order.status];
  const statusTheme = STATUS_COLORS[currentStatusName] || STATUS_COLORS.ENTREGADA;

  return (
    <div style={styles.container}>
      {/* Header con navegación */}
      <div style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backButton}>
          ← Volver al listado
        </button>
        <div style={styles.titleContainer}>
          <h2 style={styles.title}>Orden de Trabajo #{order.id}</h2>
          <span style={{...styles.mainStatusBadge, backgroundColor: statusTheme.bg, color: statusTheme.text}}>
            {currentStatusName}
          </span>
        </div>
      </div>

      {errorMsg && (
        <div style={styles.errorBanner}>
          {errorMsg}
        </div>
      )}

      {/* Grid de información principal */}
      <div style={styles.infoGrid}>
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Información del Servicio</h3>
          <div style={styles.infoRow}>
            <span style={styles.label}>Cliente:</span>
            <span style={styles.value}>{order.moto?.cliente?.name}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Teléfono:</span>
            <span style={styles.value}>{order.moto?.cliente?.phone}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Vehículo:</span>
            <span style={styles.plateBadge}>{order.moto?.placa}</span>
          </div>
          <div style={styles.infoRow}>
            <span style={styles.label}>Modelo:</span>
            <span style={styles.value}>{order.moto?.brand} {order.moto?.model}</span>
          </div>
          <div style={styles.faultBox}>
            <span style={styles.label}>Fallo reportado:</span>
            <p style={styles.faultText}>{order.faultDescription}</p>
          </div>
        </div>

        <div style={styles.card}>
          <h3 style={styles.cardTitle}>Gestión de Estado</h3>
          <p style={styles.helpText}>Cambia la fase actual del trabajo:</p>
          <div style={styles.statusGrid}>
            {ESTADOS_TEXTO.map((estado) => (
              <button 
                key={estado}
                onClick={() => handleStatusChange(estado)}
                style={estado === currentStatusName ? styles.statusButtonActive : styles.statusButton}
              >
                {estado}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sección de Ítems */}
      <div style={styles.cardFull}>
        <h3 style={styles.cardTitle}>Repuestos y Mano de Obra</h3>
        
        <div style={styles.formRow}>
          <select 
            value={newItem.type} 
            onChange={e => setNewItem({...newItem, type: e.target.value})} 
            style={styles.select}
          >
            <option value="Mano de obra">Mano de Obra</option>
            <option value="Respuesto">Repuesto</option>
          </select>
          <input 
            type="text" 
            placeholder="Descripción del trabajo o repuesto" 
            value={newItem.description} 
            onChange={e => setNewItem({...newItem, description: e.target.value})} 
            style={{...styles.input, flex: 2}} 
          />
          <input 
            type="number" 
            placeholder="Cant." 
            value={newItem.count} 
            onChange={e => setNewItem({...newItem, count: parseInt(e.target.value) || 0})} 
            style={{...styles.input, width: '80px'}} 
          />
          <input 
            type="number" 
            placeholder="Valor Unit." 
            value={newItem.unitValue} 
            onChange={e => setNewItem({...newItem, unitValue: parseInt(e.target.value) || 0})} 
            style={{...styles.input, width: '120px'}} 
          />
          <button onClick={handleAddItem} style={styles.addButton}>Agregar</button>
        </div>

        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Tipo</th>
                <th style={styles.th}>Descripción</th>
                <th style={styles.th}>Cant.</th>
                <th style={styles.th}>V. Unitario</th>
                <th style={styles.th}>Subtotal</th>
                <th style={{...styles.th, textAlign: 'right'}}>Acción</th>
              </tr>
            </thead>
            <tbody>
              {order.items && order.items.length > 0 ? (
                order.items.map(item => (
                  <tr key={item.id} style={styles.tr}>
                    <td style={styles.td}>
                      <span style={item.type === 'Mano de obra' ? styles.typeMano : styles.typeRepuesto}>
                        {item.type}
                      </span>
                    </td>
                    <td style={styles.td}>{item.description}</td>
                    <td style={styles.td}>{item.count}</td>
                    <td style={styles.td}>${item.unitValue.toLocaleString()}</td>
                    <td style={{...styles.td, fontWeight: '600'}}>${(item.count * item.unitValue).toLocaleString()}</td>
                    <td style={{...styles.td, textAlign: 'right'}}>
                      <button onClick={() => handleDeleteItem(item.id)} style={styles.deleteButton}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="6" style={styles.noData}>No hay ítems registrados en esta orden.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        
        <div style={styles.totalContainer}>
          <span style={styles.totalLabel}>Total de la Orden</span>
          <span style={styles.totalAmount}>${order.total.toLocaleString()}</span>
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
    fontFamily: '"Inter", sans-serif',
    color: '#1e293b',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    boxSizing: 'border-box',
  },
  loading: { padding: '40px', textAlign: 'center', color: '#64748b' },
  header: {
    marginBottom: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    padding: 0,
    width: 'fit-content'
  },
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap'
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    margin: 0,
    color: '#0f172a',
  },
  mainStatusBadge: {
    padding: '6px 16px',
    borderRadius: '99px',
    fontSize: '13px',
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  errorBanner: {
    background: '#fee2e2',
    color: '#991b1b',
    padding: '12px 20px',
    borderRadius: '10px',
    marginBottom: '24px',
    fontSize: '14px',
    border: '1px solid #fecaca'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
    marginBottom: '24px'
  },
  card: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #f1f5f9'
  },
  cardFull: {
    backgroundColor: 'white',
    padding: '24px',
    borderRadius: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #f1f5f9',
    marginBottom: '40px'
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#334155',
    marginBottom: '20px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  infoRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f1f5f9'
  },
  label: { color: '#64748b', fontSize: '14px' },
  value: { fontWeight: '600', color: '#1e293b' },
  plateBadge: {
    backgroundColor: '#1e293b',
    color: 'white',
    padding: '4px 10px',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '12px'
  },
  faultBox: { marginTop: '20px' },
  faultText: {
    backgroundColor: '#f8fafc',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '14px',
    color: '#475569',
    lineHeight: '1.5',
    marginTop: '8px',
    border: '1px solid #e2e8f0'
  },
  helpText: { fontSize: '13px', color: '#94a3b8', marginBottom: '16px' },
  statusGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))',
    gap: '10px'
  },
  statusButton: {
    padding: '10px',
    fontSize: '11px',
    fontWeight: '600',
    backgroundColor: '#f1f5f9',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    cursor: 'pointer',
    color: '#64748b',
    transition: 'all 0.2s'
  },
  statusButtonActive: {
    padding: '10px',
    fontSize: '11px',
    fontWeight: '700',
    backgroundColor: '#2563eb',
    border: '1px solid #2563eb',
    borderRadius: '8px',
    color: 'white',
    cursor: 'default'
  },
  formRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '24px',
    flexWrap: 'wrap'
  },
  input: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    fontSize: '14px',
    outline: 'none'
  },
  select: {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
    fontSize: '14px',
    cursor: 'pointer'
  },
  addButton: {
    backgroundColor: '#22c55e',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '8px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s'
  },
  tableWrapper: {
    border: '1px solid #f1f5f9',
    borderRadius: '12px',
    overflow: 'hidden'
  },
  table: { width: '100%', borderCollapse: 'collapse', fontSize: '14px' },
  th: {
    backgroundColor: '#f8fafc',
    padding: '12px 20px',
    color: '#64748b',
    fontWeight: '600',
    fontSize: '12px',
    textAlign: 'left',
    textTransform: 'uppercase'
  },
  td: { padding: '16px 20px', borderBottom: '1px solid #f1f5f9' },
  tr: { transition: 'background 0.2s' },
  typeMano: {
    backgroundColor: '#f0fdf4',
    color: '#166534',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '600'
  },
  typeRepuesto: {
    backgroundColor: '#fef2f2',
    color: '#991b1b',
    padding: '4px 8px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '600'
  },
  deleteButton: {
    color: '#ef4444',
    border: 'none',
    background: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '13px'
  },
  totalContainer: {
    marginTop: '32px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '4px'
  },
  totalLabel: { fontSize: '14px', color: '#64748b', fontWeight: '500' },
  totalAmount: { fontSize: '32px', fontWeight: '800', color: '#22c55e' },
  noData: { textAlign: 'center', padding: '40px', color: '#94a3b8' }
};

export default OrderDetail;