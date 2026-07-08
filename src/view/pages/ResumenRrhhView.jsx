import React, { useState } from 'react';
import { useResumenRrhhViewModel } from '../../viewmodels/useResumenRrhhViewModel';
// Importamos el ViewModel de recursos solo para traer la lista de trabajadores
import { useRecursosViewModel } from '../../viewmodels/useRecursosViewModel';
import CollapsibleCard from '../../components/CollapsibleCard';
import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { globalStyles, colors } from '../../components/theme';

const ResumenRrhhView = () => {

  const { kpis, loading, refreshKpis } = useResumenRrhhViewModel();
  const { usuarios } = useRecursosViewModel(); // Traemos la lista de usuarios

  // Estados para controlar si las listas están abiertas o colapsadas
  const [isOpenOnline, setIsOpenOnline] = useState(true);
  const [isOpenOffline, setIsOpenOffline] = useState(false);

  const usuariosOnline = usuarios?.filter(u => u.activo);
  const usuariosOffline = usuarios?.filter(u => !u.activo);

  return (
    <div style={{ padding: '10px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{color:'#121212'}}>Resumen del Personal (KPI de Recursos)</h2>
        <CustomButton onClick={refreshKpis} disabled={loading}>
          {loading ? 'Actualizando...' : '🔁 Actualizar Datos'}
        </CustomButton>
      </div>

      {/* Tarjetas Informativas Generales */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', flexWrap: 'wrap' }}>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Colaboradores Activos</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>{loading ? '...' : kpis.totalPersonal}</p>
        </CustomCard>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Cargos Registrados</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>{loading ? '...' : kpis.totalCargos}</p>
        </CustomCard>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Categorías (Roles)</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>{loading ? '...' : kpis.totalCategorias}</p>
        </CustomCard>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Sueldo Promedio</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>{loading ? '...' : `$${kpis.sueldoPromedio.toLocaleString()}`}</p>
        </CustomCard>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '20px', marginBottom: '20px' }}>

        {/* Distribución por Cargo */}
        <CustomCard>
          <h3>Distribución por Cargos</h3>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Cargo</th>
                <th style={globalStyles.th}>Cantidad de Trabajadores</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="2" style={{ ...globalStyles.td, textAlign: 'center' }}>Cargando datos...</td></tr>
              ) : kpis.distribucionCargos.length === 0 ? (
                <tr><td colSpan="2" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>No hay información de cargos.</td></tr>
              ) : (
                kpis.distribucionCargos.map((cargo, index) => (
                  <tr key={index}>
                    <td style={globalStyles.td}>{cargo.nombreCargo}</td>
                    <td style={globalStyles.td}>{cargo.cantidad} {cargo.cantidad === 1 ? 'Trabajador' : 'Trabajadores'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </CustomCard>

        {/* Distribución por Categoría */}
        <CustomCard>
          <h3>Distribución por Categorías / Permisos</h3>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Categoría</th>
                <th style={globalStyles.th}>Cantidad de Trabajadores</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="2" style={{ ...globalStyles.td, textAlign: 'center' }}>Cargando datos...</td></tr>
              ) : kpis.distribucionCategorias.length === 0 ? (
                <tr><td colSpan="2" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>No hay información de categorías.</td></tr>
              ) : (
                kpis.distribucionCategorias.map((cat, index) => (
                  <tr key={index}>
                    <td style={globalStyles.td}><strong>{cat.categoria}</strong></td>
                    <td style={globalStyles.td}>{cat.cantidad} {cat.cantidad === 1 ? 'Trabajador' : 'Trabajadores'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

        </CustomCard>
      </div>

      {/* Listado de Trabajadores Separados por Estado */}
      <CollapsibleCard title="Trabajadores en Línea" isOpen={isOpenOnline} setIsOpen={setIsOpenOnline}>
        {usuariosOnline && usuariosOnline.length > 0 && (
          <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#555' }}>
            Total en línea: <strong>{usuariosOnline.length}</strong>
          </p>
        )}
        <div style={{ overflowX: 'auto' }}>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Nombre</th>
                <th style={globalStyles.th}>Email</th>
                <th style={globalStyles.th}>Cargo</th>
                <th style={globalStyles.th}>Categoría</th>
                <th style={globalStyles.th}>Sueldo</th>
                <th style={globalStyles.th}>Actividad</th>
              </tr>
            </thead>
            <tbody>
              {!usuariosOnline || usuariosOnline.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>
                    {loading ? 'Cargando trabajadores...' : 'No hay trabajadores en línea.'}
                  </td>
                </tr>
              ) : (
                usuariosOnline.map(u => (
                  <tr key={u.id}>
                    <td style={globalStyles.td}>{u.nombre}</td>
                    <td style={globalStyles.td}>{u.email}</td>
                    <td style={globalStyles.td}>{u.cargo?.nombreCargo || 'N/A'}</td>
                    <td style={globalStyles.td}>{u.categoria?.categoria || 'N/A'}</td>
                    <td style={globalStyles.td}>${u.sueldo?.toLocaleString() || '0'}</td>
                    <td style={globalStyles.td}>
                      <span style={{ color: 'green', fontWeight: 'bold' }}>En Línea</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      <CollapsibleCard title="Trabajadores Desconectados" isOpen={isOpenOffline} setIsOpen={setIsOpenOffline}>
        {usuariosOffline && usuariosOffline.length > 0 && (
          <p style={{ margin: '0 0 10px 0', fontSize: '0.9rem', color: '#555' }}>
            Total desconectados: <strong>{usuariosOffline.length}</strong>
          </p>
        )}
        <div style={{ overflowX: 'auto' }}>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Nombre</th>
                <th style={globalStyles.th}>Email</th>
                <th style={globalStyles.th}>Cargo</th>
                <th style={globalStyles.th}>Categoría</th>
                <th style={globalStyles.th}>Sueldo</th>
                <th style={globalStyles.th}>Actividad</th>
              </tr>
            </thead>
            <tbody>
              {!usuariosOffline || usuariosOffline.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>
                    {loading ? 'Cargando trabajadores...' : 'No hay trabajadores desconectados.'}
                  </td>
                </tr>
              ) : (
                usuariosOffline.map(u => (
                  <tr key={u.id}>
                    <td style={globalStyles.td}>{u.nombre}</td>
                    <td style={globalStyles.td}>{u.email}</td>
                    <td style={globalStyles.td}>{u.cargo?.nombreCargo || 'N/A'}</td>
                    <td style={globalStyles.td}>{u.categoria?.categoria || 'N/A'}</td>
                    <td style={globalStyles.td}>${u.sueldo?.toLocaleString() || '0'}</td>
                    <td style={globalStyles.td}>
                      <span style={{ color: 'red', fontWeight: 'bold' }}>Desconectado</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>
        
    </div>
  );
};

export default ResumenRrhhView;

