import React, { useState } from 'react';
import { useMetricasViewModel } from '../../viewmodels/useMetricasViewmodel';
import CollapsibleCard from '../../components/CollapsibleCard';
import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { globalStyles, colors } from '../../components/theme';

const MetricasView = () => {

  const { metricas, proyectos, kpis, loading, refreshMetricas } = useMetricasViewModel();
  const [isOpenListado, setIsOpenListado] = useState(true);

  const obtenerNombreProyecto = (id) => {
    if (!id) return 'Global / Sin Asignar';
    const proyecto = proyectos.find(p => p.id === id);
    return proyecto ? proyecto.nombreProyecto || proyecto.nombre : `Proyecto ID: ${id}`;
  };

  return (
    <div style={{ padding: '10px', maxWidth: '1200px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{color:'#121212'}}>Dashboard de Métricas e Indicadores</h2>
        <CustomButton onClick={refreshMetricas} disabled={loading}>
          {loading ? 'Actualizando...' : '🔁 Actualizar Datos'}
        </CustomButton>
      </div>

      {/* Tarjetas Informativas Generales */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '25px', flexWrap: 'wrap' }}>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Métricas Históricas Registradas</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>
            {loading ? '...' : kpis.totalMetricas}
          </p>
        </CustomCard>
        <CustomCard>
          <h4 style={{ margin: '0 0 10px 0' }}>Última Sincronización</h4>
          <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '0' }}>
            {loading ? '...' : kpis.ultimaActualizacion}
          </p>
        </CustomCard>
      </div>

      {/* Listado de Métricas de Solo Lectura */}
      <CollapsibleCard title="Registro Histórico" isOpen={isOpenListado} setIsOpen={setIsOpenListado}>
        <div style={{ overflowX: 'auto' }}>
          <table style={globalStyles.table}>
            <thead>
              <tr>
                <th style={globalStyles.th}>Nombre Proyecto</th>
                <th style={globalStyles.th}>(%) Realizado</th>
                <th style={globalStyles.th}>Última Actualización</th>
              </tr>
            </thead>
            <tbody>
              {!metricas || metricas.length === 0 ? (
                <tr>
                  <td colSpan="3" style={{ ...globalStyles.td, textAlign: 'center', fontStyle: 'italic' }}>
                    {loading ? 'Sincronizando métricas...' : 'El sistema aún no ha autogenerado métricas.'}
                  </td>
                </tr>
              ) : (
                metricas.map(m => (
                  <tr key={m.id}>
                    <td style={globalStyles.td}><strong>{obtenerNombreProyecto(m.proyectoId)}</strong></td>
                    <td style={globalStyles.td}>{m.valorCalculado}%</td>
                    <td style={globalStyles.td}>{new Date(m.fechaCalculo).toLocaleDateString()}</td>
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

export default MetricasView;


