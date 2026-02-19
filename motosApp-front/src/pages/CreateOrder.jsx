import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CreateOrder = () => {
  const navigate = useNavigate();
  
  const [plateSearch, setPlateSearch] = useState('');
  const [motoData, setMotoData] = useState(null);
  const [isMotoNotFound, setIsMotoNotFound] = useState(false);
  const [faultDescription, setFaultDescription] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [newClient, setNewClient] = useState({ name: '', phone: '', email: '' });
  const [newMoto, setNewMoto] = useState({ brand: '', model: '', cylinder: '' });

  const handleSearch = async () => {
    setErrorMsg('');
    setIsMotoNotFound(false);
    setMotoData(null);

    if (!plateSearch) {
      setErrorMsg('Ingrese una placa para buscar');
      return;
    }

    try {
      const response = await api.get(`/bikes?plate=${plateSearch}`);
      if (response.data && response.data.length > 0) {
        setMotoData(response.data[0]);
      } else {
        setIsMotoNotFound(true);
      }
    } catch (error) {
      console.error(error);
      setIsMotoNotFound(true);
    }
  };

  const handleQuickRegister = async () => {
    try {
      const clientRes = await api.post('/clients', newClient);
      const createdClient = clientRes.data;

      const motoPayload = {
        ...newMoto,
        placa: plateSearch,
        clienteId: createdClient.id
      };
      
      const motoRes = await api.post('/bikes', motoPayload);
      setMotoData(motoRes.data);
      setIsMotoNotFound(false);
      setErrorMsg('');
    } catch (error) {
      setErrorMsg(error.response?.data?.error || 'Error en el registro rápido');
    }
  };

  const handleCreateOrder = async () => {
    if (!faultDescription) {
      setErrorMsg('La descripción del fallo es obligatoria');
      return;
    }

    try {
      const orderPayload = {
        motoId: motoData.id,
        entryDate: new Date().toISOString().split('T')[0],
        faultDescription: faultDescription
      };

      await api.post('/work-orders', orderPayload);
      navigate('/');
    } catch (error) {
      setErrorMsg(error.response?.data?.error || 'Error al crear la orden');
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <button onClick={() => navigate('/')} style={styles.backButton}>
          ← Cancelar y volver
        </button>
        <h2 style={styles.title}>Nueva Orden de Trabajo</h2>
        <p style={styles.subtitle}>Busca un vehículo registrado o crea un nuevo perfil de cliente.</p>
      </div>

      {errorMsg && (
        <div style={styles.errorBanner}>
          {errorMsg}
        </div>
      )}

      {/* Buscador de Placa */}
      <div style={styles.card}>
        <h3 style={styles.cardTitle}>Paso 1: Identificar Vehículo</h3>
        <div style={styles.searchGroup}>
          <input 
            type="text" 
            placeholder="Ingrese placa (ej. ABC-123)" 
            value={plateSearch}
            onChange={(e) => setPlateSearch(e.target.value.toUpperCase())}
            style={styles.inputSearch}
          />
          <button onClick={handleSearch} style={styles.primaryButton}>
            Buscar Moto
          </button>
        </div>
      </div>

      {/* Registro Rápido (Si no existe) */}
      {isMotoNotFound && (
        <div style={styles.cardFadeIn}>
          <div style={styles.alertInfo}>
            No encontramos la placa <strong>{plateSearch}</strong>. Completa el registro rápido para continuar.
          </div>
          
          <div style={styles.formGrid}>
            <div style={styles.formSection}>
              <h4 style={styles.sectionTitle}>Datos del Cliente</h4>
              <input type="text" placeholder="Nombre completo" value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})} style={styles.input} />
              <input type="number" placeholder="Teléfono de contacto" value={newClient.phone} onChange={e => setNewClient({...newClient, phone: e.target.value})} style={styles.input} />
              <input type="email" placeholder="Email (Opcional)" value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})} style={styles.input} />
            </div>

            <div style={styles.formSection}>
              <h4 style={styles.sectionTitle}>Datos de la Moto</h4>
              <div style={styles.plateInputMock}>{plateSearch}</div>
              <input type="text" placeholder="Marca (ej. Yamaha)" value={newMoto.brand} onChange={e => setNewMoto({...newMoto, brand: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Modelo (ej. MT-03)" value={newMoto.model} onChange={e => setNewMoto({...newMoto, model: e.target.value})} style={styles.input} />
              <input type="text" placeholder="Cilindraje" value={newMoto.cylinder} onChange={e => setNewMoto({...newMoto, cylinder: e.target.value})} style={styles.input} />
            </div>
          </div>

          <button onClick={handleQuickRegister} style={styles.successButton}>
            Registrar Cliente y Moto
          </button>
        </div>
      )}

      {/* Creación de Orden (Si existe o se acaba de registrar) */}
      {motoData && (
        <div style={styles.cardFadeIn}>
          <h3 style={styles.cardTitle}>Paso 2: Detalles del Ingreso</h3>
          <div style={styles.selectionInfo}>
            <span style={styles.plateBadge}>{motoData.placa}</span>
            <span style={styles.selectionText}>{motoData.brand} {motoData.model} - {motoData.cylinder}cc</span>
          </div>
          
          <textarea 
            placeholder="Describe aquí el fallo reportado por el cliente o el motivo del mantenimiento..."
            value={faultDescription}
            onChange={(e) => setFaultDescription(e.target.value)}
            style={styles.textarea}
          />

          <button onClick={handleCreateOrder} style={styles.primaryButtonFull}>
            Generar Orden de Trabajo
          </button>
        </div>
      )}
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
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  header: {
    width: '100%',
    maxWidth: '800px',
    marginBottom: '32px'
  },
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#64748b',
    cursor: 'pointer',
    fontSize: '14px',
    marginBottom: '16px',
    padding: 0
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  subtitle: {
    color: '#64748b',
    fontSize: '15px',
    marginTop: '4px'
  },
  card: {
    backgroundColor: 'white',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '800px',
    marginBottom: '24px',
    border: '1px solid #f1f5f9'
  },
  cardFadeIn: {
    backgroundColor: 'white',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    width: '100%',
    maxWidth: '800px',
    marginBottom: '24px',
    border: '1px solid #f1f5f9',
    animation: 'fadeIn 0.3s ease-in'
  },
  cardTitle: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '20px'
  },
  searchGroup: {
    display: 'flex',
    gap: '12px'
  },
  inputSearch: {
    flex: 1,
    padding: '14px 20px',
    borderRadius: '12px',
    border: '2px solid #e2e8f0',
    fontSize: '16px',
    outline: 'none',
    fontWeight: '600'
  },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid #e2e8f0',
    marginBottom: '12px',
    fontSize: '14px',
    outline: 'none'
  },
  textarea: {
    width: '100%',
    height: '150px',
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    marginBottom: '24px',
    fontSize: '15px',
    fontFamily: 'inherit',
    outline: 'none',
    resize: 'none',
    backgroundColor: '#fcfcfd'
  },
  primaryButton: {
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '12px 24px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  primaryButtonFull: {
    width: '100%',
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '16px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '16px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
  },
  successButton: {
    width: '100%',
    backgroundColor: '#10b981',
    color: 'white',
    padding: '14px',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '600',
    cursor: 'pointer'
  },
  errorBanner: {
    width: '100%',
    maxWidth: '800px',
    background: '#fee2e2',
    color: '#991b1b',
    padding: '12px 20px',
    borderRadius: '10px',
    marginBottom: '24px',
    fontSize: '14px',
    border: '1px solid #fecaca'
  },
  alertInfo: {
    backgroundColor: '#eff6ff',
    color: '#1e40af',
    padding: '16px',
    borderRadius: '10px',
    fontSize: '14px',
    marginBottom: '24px',
    border: '1px solid #dbeafe'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '32px',
    marginBottom: '24px'
  },
  sectionTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#334155',
    marginBottom: '16px'
  },
  plateInputMock: {
    backgroundColor: '#1e293b',
    color: 'white',
    padding: '10px',
    borderRadius: '8px',
    textAlign: 'center',
    fontWeight: '800',
    marginBottom: '12px',
    letterSpacing: '1px'
  },
  selectionInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    backgroundColor: '#f1f5f9',
    padding: '16px',
    borderRadius: '12px',
    marginBottom: '24px'
  },
  plateBadge: {
    backgroundColor: '#1e293b',
    color: 'white',
    padding: '6px 12px',
    borderRadius: '6px',
    fontWeight: '800',
    fontSize: '14px'
  },
  selectionText: {
    fontWeight: '600',
    color: '#334155'
  }
};

export default CreateOrder;