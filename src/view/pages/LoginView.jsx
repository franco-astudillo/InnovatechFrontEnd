import React from 'react';
import { useLoginViewModel } from '../../viewmodels/useLoginViewModel';
import CustomCard from '../../components/CustomCard';
import CustomButton from '../../components/CustomButton';
import { globalStyles, colors } from '../../components/theme';

const styles = {
container: {
display: 'flex',
justifyContent: 'center',
alignItems: 'center',
minHeight: '100vh',
backgroundColor: colors.background,
padding: '20px',
},
header: {
textAlign: 'center',
marginBottom: '10px',
},
title: {
fontSize: '24px',
fontWeight: 'bold',
color: colors.primary,
margin: '0 0 8px 0',
},
subtitle: {
fontSize: '14px',
color: colors.text,
margin: '0',
},
};

const LoginView = () => {


  const { 
    email, setEmail, 
    password, setPassword, 
    error, isLoading, handleLogin 
  } = useLoginViewModel();

  return (
    <div style={styles.container}>
      <CustomCard style={{ width: '380px', flex: 'none' }}>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={styles.header}>
            <h2 style={styles.title}>Innovatech Solutions</h2>
            <p style={styles.subtitle}>Portal de Acceso Corporativo</p>
          </div>

          {error && <div style={globalStyles.alertDanger}>{error}</div>}

          <div style={globalStyles.inputGroup}>
            <label style={globalStyles.label}>Correo</label>
            <input
              type="email"
              placeholder="ejemplo@innovatech.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={globalStyles.input}
              autoComplete = "off"
              required
            />
          </div>

          <div style={globalStyles.inputGroup}>
            <label style={globalStyles.label}>Contraseña</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={globalStyles.input}
              required
            />
          </div>

          <CustomButton type="submit" disabled={isLoading}>
            {isLoading ? 'Autenticando...' : 'Ingresar al sistema'}
          </CustomButton>
        </form>
      </CustomCard>
    </div>

  );
};



export default LoginView;