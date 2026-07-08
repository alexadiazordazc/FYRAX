/** Regímenes fiscales comunes en México (SAT) */
export const TAX_REGIMES = [
  { value: "601", label: "General de Ley Personas Morales" },
  { value: "603", label: "Personas Morales con Fines no Lucrativos" },
  { value: "605", label: "Sueldos y Salarios e Ingresos Asimilados a Salarios" },
  { value: "606", label: "Arrendamiento" },
  { value: "607", label: "Régimen de Enajenación o Adquisición de Bienes" },
  { value: "608", label: "Demás ingresos" },
  { value: "610", label: "Residentes en el Extranjero sin Establecimiento Permanente en México" },
  { value: "611", label: "Ingresos por Dividendos (socios y accionistas)" },
  { value: "612", label: "Personas Físicas con Actividades Empresariales y Profesionales" },
  { value: "614", label: "Ingresos por intereses" },
  { value: "615", label: "Régimen de los ingresos por obtención de premios" },
  { value: "616", label: "Sin obligaciones fiscales" },
  { value: "621", label: "Incorporación Fiscal" },
  { value: "625", label: "Régimen de las Actividades Empresariales con ingresos a través de Plataformas Tecnológicas" },
  { value: "626", label: "Régimen Simplificado de Confianza" },
] as const;

/** Usos de CFDI más comunes */
export const CFDI_USES = [
  { value: "G01", label: "Adquisición de mercancías" },
  { value: "G02", label: "Devoluciones, descuentos o bonificaciones" },
  { value: "G03", label: "Gastos en general" },
  { value: "I01", label: "Construcciones" },
  { value: "I02", label: "Mobilario y equipo de oficina por inversiones" },
  { value: "I03", label: "Equipo de transporte" },
  { value: "I04", label: "Equipo de computo y accesorios" },
  { value: "I05", label: "Dados, troqueles, moldes, matrices y herramental" },
  { value: "I06", label: "Comunicaciones telefónicas" },
  { value: "I07", label: "Comunicaciones satelitales" },
  { value: "I08", label: "Otra maquinaria y equipo" },
  { value: "D01", label: "Honorarios médicos, dentales y gastos hospitalarios" },
  { value: "D02", label: "Gastos médicos por incapacidad o discapacidad" },
  { value: "D03", label: "Gastos funerales" },
  { value: "D04", label: "Donativos" },
  { value: "D05", label: "Intereses reales efectivamente pagados por créditos hipotecarios" },
  { value: "D06", label: "Aportaciones voluntarias al SAR" },
  { value: "D07", label: "Primas por seguros de gastos médicos" },
  { value: "D08", label: "Gastos de transportación escolar obligatoria" },
  { value: "D09", label: "Depósitos en cuentas para el ahorro, primas que tengan como base planes de pensiones" },
  { value: "D10", label: "Pagos por servicios educativos (colegiaturas)" },
  { value: "S01", label: "Sin efectos fiscales" },
  { value: "CP01", label: "Pagos" },
  { value: "CN01", label: "Nómina" },
] as const;

export const APP_NAME = "FYRA";
export const APP_TAGLINE = "Simplifica tu facturación";

export const INVOICE_STATUS_LABELS = {
  pending: "Pendiente",
  processing: "En proceso",
  completed: "Facturada",
  error: "Error",
} as const;

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Inicio", icon: "LayoutDashboard" },
  { href: "/request", label: "Solicitar", icon: "ScanLine" },
  { href: "/wallet", label: "Billetera", icon: "Wallet" },
  { href: "/profile", label: "Perfil", icon: "User" },
] as const;
