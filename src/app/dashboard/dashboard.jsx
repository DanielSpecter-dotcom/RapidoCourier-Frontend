import React, { useEffect, useState } from 'react';
import { Package, Circle, Users, Tag, Search } from 'lucide-react';
import { useAuthContext } from '../../context/AuthContext';
import { buscarPaquetes } from '../../services/paqueteService';
import { buscarClientes } from '../../services/clienteService';
import { listarCategorias } from '../../services/categoriaService';
import { Spinner } from '../../common/components/ui/Spinner';
import { Link } from 'react-router';

export function Dashboard() {
  const { userEmail, userRole, isAdmin, isOperador } = useAuthContext();
  const [metrics, setMetrics] = useState({
    totalPaquetes: 0,
    registrados: 0,
    transito: 0,
    entregados: 0,
    totalClientes: 0,
    totalCategorias: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadMetrics() {
      setLoading(true);
      setError(null);
      try {
        // Obtener paquetes para contar estados
        const { data: pkgData } = await buscarPaquetes();
        const pkgs = pkgData.data || [];

        // Obtener clientes
        let clientsCount = 0;
        try {
          const { data: clientData } = await buscarClientes('');
          clientsCount = (clientData.data || []).length;
        } catch (e) {
          console.warn('No se pudo obtener la cantidad de clientes', e);
        }

        // Obtener categorías
        let categoriesCount = 0;
        try {
          const { data: catData } = await listarCategorias();
          categoriesCount = (catData.data || []).length;
        } catch (e) {
          console.warn('No se pudo obtener la cantidad de categorías', e);
        }

        const regCount = pkgs.filter(p => p.estadoActual === 'REGISTRADO').length;
        const transCount = pkgs.filter(p => p.estadoActual === 'EN_TRANSITO').length;
        const entCount = pkgs.filter(p => p.estadoActual === 'ENTREGADO').length;

        setMetrics({
          totalPaquetes: pkgs.length,
          registrados: regCount,
          transito: transCount,
          entregados: entCount,
          totalClientes: clientsCount,
          totalCategorias: categoriesCount
        });
      } catch (err) {
        console.error('Error al cargar las métricas del panel', err);
        setError('No se pudieron cargar todas las métricas. Conectando con el servidor...');
      } finally {
        setLoading(false);
      }
    }
    loadMetrics();
  }, []);

  return (
    <div className="dashboard-view animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <header className="dashboard-header-premium">
        <div>
          <h1 className="font-extrabold">
            Bienvenido, {userEmail}
          </h1>
          <p className="text-muted" style={{ marginTop: '0.4rem', fontSize: '0.95rem' }}>
            Panel de control para la gestión de envíos y logística. Rol actual: <strong style={{ color: 'var(--color-secondary)' }}>{userRole ? userRole.replace('ROLE_', '') : ''}</strong>
          </p>
        </div>
      </header>

      {error && (
        <div className="auth-error" style={{ margin: 0 }}>
          {error}
        </div>
      )}

      {loading ? (
        <Spinner size="lg" />
      ) : (
        <>
          <div className="metrics-grid-premium">
            <div className="metric-card-premium metric-card-total">
              <div className="metric-icon-wrapper"><Package size={22} /></div>
              <span className="metric-title">Total Envíos</span>
              <span className="metric-value">{metrics.totalPaquetes}</span>
            </div>

            <div className="metric-card-premium metric-card-registrado">
              <div className="metric-icon-wrapper"><Circle size={22} fill="#eab308" color="#eab308" /></div>
              <span className="metric-title">Registrados</span>
              <span className="metric-value">{metrics.registrados}</span>
            </div>

            <div className="metric-card-premium metric-card-transito">
              <div className="metric-icon-wrapper"><Circle size={22} fill="#3b82f6" color="#3b82f6" /></div>
              <span className="metric-title">En Tránsito</span>
              <span className="metric-value">{metrics.transito}</span>
            </div>

            <div className="metric-card-premium metric-card-entregado">
              <div className="metric-icon-wrapper"><Circle size={22} fill="#22c55e" color="#22c55e" /></div>
              <span className="metric-title">Entregados</span>
              <span className="metric-value">{metrics.entregados}</span>
            </div>

            <div className="metric-card-premium metric-card-clientes">
              <div className="metric-icon-wrapper"><Users size={22} /></div>
              <span className="metric-title">Clientes</span>
              <span className="metric-value">{metrics.totalClientes}</span>
            </div>

            <div className="metric-card-premium metric-card-categorias">
              <div className="metric-icon-wrapper"><Tag size={22} /></div>
              <span className="metric-title">Categorías</span>
              <span className="metric-value">{metrics.totalCategorias}</span>
            </div>
          </div>

          <div className="quick-actions-section">
            <h2 className="quick-actions-title">
              Accesos Rápidos
            </h2>
            <div className="action-tiles-grid">
              {(isAdmin || isOperador) && (
                <>
                  <Link id="tile-quick-pkg" to="/app/paquetes" className="action-tile tile-envio">
                    <span className="action-tile-icon"><Package size={24} /></span>
                    <span className="action-tile-title">Registrar Envío</span>
                    <span className="action-tile-desc">Crear una nueva orden de entrega en el sistema</span>
                  </Link>
                  <Link id="tile-quick-client" to="/app/clientes" className="action-tile tile-cliente">
                    <span className="action-tile-icon"><Users size={24} /></span>
                    <span className="action-tile-title">Registrar Cliente</span>
                    <span className="action-tile-desc">Añadir remitentes y destinatarios</span>
                  </Link>
                </>
              )}
              <Link id="tile-quick-cat" to="/app/categorias" className="action-tile tile-categoria">
                <span className="action-tile-icon"><Tag size={24} /></span>
                <span className="action-tile-title">Ver Categorías</span>
                <span className="action-tile-desc">Gestionar tipos de paquetes y embalajes</span>
              </Link>
              <Link id="tile-quick-rastreo" to="/rastreo" className="action-tile tile-rastreo">
                <span className="action-tile-icon"><Search size={24} /></span>
                <span className="action-tile-title">Rastrear Paquete</span>
                <span className="action-tile-desc">Consulta rápida del historial de trazabilidad</span>
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
export default Dashboard;
