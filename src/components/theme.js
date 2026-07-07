/**
 * SISTEMA DE DISEÑO - INNOVATECH
 * Este archivo es el centro de mando visual de la aplicación.
 * Cualquier cambio aquí se reflejará en todos los componentes y vistas.
 */

// 1. PALETA DE COLORES (Tokens Base)
export const palette = {
  // Neutros
  white: '#ffffff',
  black: '#000000',
  grey50: '#f9f9f9',
  grey100: '#f3f4f6',
  grey200: '#e5e7eb',
  grey300: '#d1d5db',
  grey400: '#9ca3af',
  grey500: '#6b7280',
  grey600: '#4b5563',
  grey700: '#374151',
  grey800: '#1f2937',
  grey900: '#111827',
  
  // Primarios e Identidad
  primaryMain: '#0a1ed3',    // Azul Innovatech
  primaryLight: '#dbd384',   // Dorado/Crema
  
  // Semánticos
  success: '#035f26',        // Verde Éxito
  successLight: '#166534',
  danger: '#dc2626',         // Rojo Error
  dangerBg: '#ff0000',
  dangerLight: '#b91c1c',
  warning: '#ca8a04',        // Dorado Alerta
  warningBg: '#fef9c3',      // Fondo Amarillo Alerta
  
  // Otros
  borderDefault: '#777',
  tableHeader: '#e0e0e0',
  errorLightBg: '#fef2f2',
  errorLightBorder: '#fca5a5',
};

// 2. MAPEO SEMÁNTICO DE COLORES
// Para evitar hardcodear colores, usamos nombres basados en su función.
export const colors = {
  primary: palette.black,
  primaryBg: palette.primaryLight,
  accent: palette.primaryMain,
  
  background: palette.grey50,
  cardBg: palette.grey100,
  
  text: '#334155', // Mantenido por compatibilidad con el original
  textSecondary: palette.grey500,
  textMuted: palette.grey400,
  
  border: palette.borderDefault,
  
  success: palette.success,
  successAlt: palette.successLight,
  
  danger: palette.black,
  dangerBg: palette.dangerBg,
  dangerText: palette.dangerLight,
  
  warning: palette.warning,
  warningBg: palette.warningBg,
  
  error: palette.danger,
  errorBg: palette.errorLightBg,
  errorBorder: palette.errorLightBorder,
  
  white: palette.white,
  black: palette.black,
};

// 3. TIPOGRAFÍA
export const typography = {
  sizes: {
    xs: '11px',
    sm: '12px',
    md: '13px',
    base: '14px',
    lg: '16px',
    xl: '22px',
    xxl: '24px',
    huge: '28px',
    giant: '32px',
    remSmall: '0.9rem',
  },
  weights: {
    light: '300',
    regular: '400',
    medium: '500',
    semiBold: '600',
    bold: '700',
  },
  styles: {
    italic: 'italic',
    normal: 'normal',
  }
};

// 4. ESPACIADO Y DIMENSIONES
export const spacing = {
  xs: '4px',
  sm: '8px',
  md: '10px',
  lg: '15px',
  xl: '20px',
  xxl: '25px',
};

// 5. ESTILOS GLOBALES COMPUESTOS
// Estos estilos consumen los tokens anteriores para asegurar consistencia total.
export const globalStyles = {
// Layout General
pageContainer: {
padding: spacing.md,
maxWidth: '1200px',
margin: '0 auto',
fontFamily: 'sans-serif',
},
dashboardGrid: {
display: 'flex',
gap: spacing.xl,
marginBottom: spacing.xxl,
flexWrap: 'wrap',
},
// Componentes de Contenedor
card: { 
padding: spacing.lg, 
border: `1px solid ${palette.black}`, 
flex: '1 1 150px', 
backgroundColor: colors.cardBg 
},
cardTitle: {
margin: `0 0 ${spacing.md} 0`,
fontWeight: typography.weights.bold,
},
section: { 
padding: spacing.lg, 
border: `1px solid ${palette.black}`, 
backgroundColor: colors.background 
},

  
  // Formulario e Inputs
  input: { 
    padding: spacing.sm, 
    border: `1px solid ${colors.border}`, 
    fontSize: typography.sizes.base, 
    width: '100%', 
    boxSizing: 'border-box', 
    outline: 'none' 
  },
  inputError: { 
    padding: spacing.sm, 
    border: `2px solid ${colors.error}`, 
    backgroundColor: colors.errorBg, 
    fontSize: typography.sizes.base, 
    width: '100%', 
    boxSizing: 'border-box', 
    outline: 'none' 
  },
  errorText: { 
    color: colors.error, 
    fontSize: typography.sizes.sm, 
    marginTop: '2px', 
    fontWeight: typography.weights.bold 
  },
  label: { 
    fontSize: typography.sizes.md, 
    fontWeight: typography.weights.medium, 
    color: colors.text 
  },
  inputGroup: { 
    display: 'flex', 
    gap: spacing.sm, 
    marginBottom: spacing.lg 
  },
  
  // Listas y Tablas
  list: { 
    paddingLeft: '0', 
    listStyle: 'none', 
    margin: '0' 
  },
  listItem: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: '6px', 
    borderBottom: `1px solid ${palette.grey200}`, 
    paddingBottom: '6px' 
  },
  formGrid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', 
    gap: spacing.lg 
  },
  table: { 
    width: '100%', 
    borderCollapse: 'collapse', 
    border: `1px solid ${palette.black}`, 
    marginTop: '5px' 
  },
  th: { 
    padding: spacing.sm, 
    border: `1px solid ${palette.black}`, 
    backgroundColor: palette.tableHeader, 
    textAlign: 'left', 
    whiteSpace: 'nowrap' 
  },
  td: { 
    padding: spacing.sm, 
    border: `1px solid ${palette.black}`, 
    verticalAlign: 'middle' 
  },
  
  // Botones
  btn: { 
    padding: '8px 12px', 
    cursor: 'pointer', 
    border: `1px solid ${palette.black}`, 
    backgroundColor: colors.accent, 
    color: colors.white, 
    whiteSpace: 'nowrap' 
  },
  btnEdit: { 
    padding: '5px 10px', 
    cursor: 'pointer', 
    border: `1px solid ${colors.primary}`, 
    backgroundColor: colors.primaryBg, 
    color: colors.black, 
    fontWeight: typography.weights.semiBold, 
    whiteSpace: 'nowrap' 
  },
  btnDanger: { 
    padding: '5px 10px', 
    cursor: 'pointer', 
    border: `1px solid ${colors.danger}`, 
    backgroundColor: colors.dangerBg, 
    color: colors.white, 
    fontWeight: typography.weights.semiBold, 
    whiteSpace: 'nowrap' 
  },

  // Tipografías Especiales
  kpiValue: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    margin: 0,
  },
  kpiValueLarge: {
    fontSize: typography.sizes.giant,
    fontWeight: typography.weights.bold,
    margin: 0,
  },
  textSecondarySmall: {
    margin: `0 0 ${spacing.md} 0`,
    fontSize: typography.sizes.remSmall,
    color: colors.textSecondary,
  },
  btnSmall: {
    fontSize: typography.sizes.sm,
    padding: `${spacing.xs} ${spacing.sm}`,
  },

  // Componentes Colapsables
  collapsibleHeader: {
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    cursor: 'pointer', 
    userSelect: 'none'
  },
  collapsibleHeaderActive: {
    borderBottom: `1px solid ${palette.black}`,
    paddingBottom: spacing.md,
  },
  collapsibleToggle: {
    fontSize: typography.sizes.base, 
    fontWeight: typography.weights.bold 
  },
  collapsibleContent: {
    marginTop: spacing.lg
  },

  // Alertas y Notificaciones
  alertDanger: { 
    color: colors.dangerText, 
    backgroundColor: colors.errorBg, 
    padding: spacing.md, 
    border: `1px solid ${colors.errorBorder}`, 
    marginTop: spacing.md, 
    borderRadius: '4px' 
  },

  alertWarning: {
    color: colors.warning,
    backgroundColor: colors.warningBg,
    padding: spacing.md,
    border: `1px solid ${colors.warning}`,
    marginTop: spacing.md,
    borderRadius: '4px',
  }
};
