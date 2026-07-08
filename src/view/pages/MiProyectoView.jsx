import React, { useState } from 'react';
import { useMiProyectoViewModel } from '../../viewmodels/useMiProyectoViewModel';
import { globalStyles, colors } from '../../components/theme';
import CollapsibleCard from '../../components/CollapsibleCard';
import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { Backend } from 'firebase/ai';



const MiProyectoView = () => {
  const { proyectos, loading, error, cargarProyectos } = useMiProyectoViewModel();
  const [isOpenActivos, setIsOpenActivos] = useState(true);
  const [isOpenInactivos, setIsOpenInactivos] = useState(false);

  const proyectosActivosLista = proyectos.filter(p => p.activo);
  const proyectosInactivosLista = proyectos.filter(p => !p.activo);
  const proyectosActivosCount = proyectosActivosLista.length;


  return (
    <div style={{ padding: '10px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h2 style={{color:'#121212'}}>Resumen Corporativo de Proyectos</h2>

      {/* Tarjetas de Resumen */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', flexWrap: 'wrap' }}>
        <CustomCard>
          <h4 style={{ margin: '0 0 8px 0' }}>Total Proyectos</h4>
          <p style={{ fontSize: '22px', fontWeight: 'bold', margin: '0' }}>{loading ? '...' : proyectos.length}</p>
        </CustomCard>
        <CustomCard>
          <h4 style={{ margin: '0 0 8px 0', color: '#166534' }}>Proyectos Activos</h4>
          <p style={{ fontSize: '22px', fontWeight: 'bold', margin: '0', color: '#166534' }}>
            {loading ? '...' : proyectosActivosCount}
          </p>
        </CustomCard>

      </div>


      {error && <div style={globalStyles.alertDanger}>{error}</div>}

      {/* LISTADOS SEPARADOS POR ESTADO */}
      <CollapsibleCard title="Listado de Proyectos Activos" isOpen={isOpenActivos} setIsOpen={setIsOpenActivos}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
          <CustomButton type="button" onClick={cargarProyectos} disabled={loading}>
            {loading ? 'Actualizando...' : '🔁 Actualizar Tabla'}
          </CustomButton>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Nombre del Proyecto</th>
                <th style={globalStyles.th}>Descripción</th>
                <th style={globalStyles.th}>Estado</th>
                <th style={globalStyles.th}>Jefe de Proyecto Responsable</th>
              </tr>
            </thead>
            <tbody>
              {proyectosActivosLista.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>
                    {loading ? 'Cargando proyectos...' : 'No hay proyectos activos.'}
                  </td>
                </tr>
              ) : (
                proyectosActivosLista.map(p => (
                  <tr key={p.id}>
                    <td style={globalStyles.td}><strong>{p.nombreProyecto}</strong></td>
                    <td style={globalStyles.td}>{p.descripcionProyecto || 'Sin descripción'}</td>
                    <td style={globalStyles.td}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: '#035f26'
                      }}>
                        ACTIVO
                      </span>
                    </td>
                    <td style={{ ...globalStyles.td, color: colors.primary, fontWeight: '600' }}>{p.jefeNombre}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CollapsibleCard>

      <CollapsibleCard title="Listado de Proyectos Inactivos" isOpen={isOpenInactivos} setIsOpen={setIsOpenInactivos}>
        <div style={{ overflowX: 'auto' }}>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Nombre del Proyecto</th>
                <th style={globalStyles.th}>Descripción</th>
                <th style={globalStyles.th}>Estado</th>
                <th style={globalStyles.th}>Jefe de Proyecto Responsable</th>
              </tr>
            </thead>
            <tbody>
              {proyectosInactivosLista.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>
                    {loading ? 'Cargando proyectos...' : 'No hay proyectos inactivos.'}
                  </td>
                </tr>
              ) : (
                proyectosInactivosLista.map(p => (
                  <tr key={p.id}>
                    <td style={globalStyles.td}><strong>{p.nombreProyecto}</strong></td>
                    <td style={globalStyles.td}>{p.descripcionProyecto || 'Sin descripción'}</td>
                    <td style={globalStyles.td}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '16px',
                        fontWeight: 'bold',
                        color: '#991b1b'
                      }}>
                        INACTIVO
                      </span>
                    </td>
                    <td style={{ ...globalStyles.td, color: colors.primary, fontWeight: '600' }}>{p.jefeNombre}</td>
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

export default MiProyectoView;