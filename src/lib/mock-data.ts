import {
  AlertTriangle,
  BriefcaseBusiness,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileBarChart,
  FileText,
  FolderKanban,
  Gauge,
  HardHat,
  LayoutDashboard,
  Package,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Users,
} from "lucide-react";

export const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Buscar proveedores", href: "/buscar", icon: Search },
  { label: "Proveedores", href: "/proveedores", icon: Users },
  { label: "Categorias", href: "/categorias", icon: FolderKanban },
  { label: "Calificaciones", href: "/calificaciones", icon: Star },
  { label: "Antecedentes", href: "/antecedentes", icon: ClipboardList },
  { label: "Contrataciones", href: "/contrataciones", icon: CalendarCheck },
  { label: "Solicitudes", href: "/solicitudes", icon: BriefcaseBusiness, badge: "3" },
  { label: "Reportes", href: "/reportes", icon: FileBarChart },
  { label: "Documentacion", href: "/documentacion", icon: FileText },
  { label: "Configuracion", href: "/configuracion", icon: Settings },
];

export const quickCategories = [
  { label: "Tecnologicos", icon: "💻" },
  { label: "Insumos", icon: "📦" },
  { label: "Construccion", icon: "👷" },
  { label: "Limpieza", icon: "🧹" },
  { label: "Servicios", icon: "💼" },
];

export const stats = [
  { label: "Total Proveedores", value: "1.248", note: "+12% vs mes anterior", icon: Users, color: "text-blue-600", bg: "bg-blue-100", line: "#2563eb" },
  { label: "Proveedores Activos", value: "987", note: "79% del total", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-100", line: "#10b981" },
  { label: "Mejor Calificados", value: "156", note: "Promedio > 85/100", icon: Star, color: "text-orange-500", bg: "bg-orange-100", line: "#f97316" },
  { label: "Docs por vencer", value: "23", note: "Proximos 30 dias", icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-100", line: "#f43f5e" },
];

export const categories = [
  { label: "Tecnologicos", total: "245 proveedores", icon: "💻", bg: "bg-blue-100", risk: "Bajo", growth: "+18%" },
  { label: "Insumos de oficina", total: "183 proveedores", icon: "🎁", bg: "bg-orange-100", risk: "Medio", growth: "+9%" },
  { label: "Construccion", total: "312 proveedores", icon: "👷", bg: "bg-amber-100", risk: "Medio", growth: "+12%" },
  { label: "Limpieza", total: "156 proveedores", icon: "🧹", bg: "bg-emerald-100", risk: "Bajo", growth: "+6%" },
  { label: "Alimentos", total: "98 proveedores", icon: "🍎", bg: "bg-rose-100", risk: "Alto", growth: "+3%" },
  { label: "Servicios profesionales", total: "130 proveedores", icon: "👤", bg: "bg-violet-100", risk: "Bajo", growth: "+11%" },
  { label: "Transporte", total: "74 proveedores", icon: "🚐", bg: "bg-sky-100", risk: "Medio", growth: "+5%" },
  { label: "Mantenimiento", total: "50 proveedores", icon: "🛠️", bg: "bg-slate-100", risk: "Bajo", growth: "+2%" },
];

export const suppliers = [
  { slug: "tecnosoluciones-sa", name: "TecnoSoluciones S.A.", type: "Tecnologicos", city: "CABA", status: "Activo", score: 92, rating: "4.9", tag: "Muy confiable", contracts: "12 contrataciones", cuit: "30-71458210-8", docs: "Completa", phone: "3814551200", icon: ShieldCheck },
  { slug: "compumax-srl", name: "CompuMax SRL", type: "Tecnologicos", city: "CABA", status: "Activo", score: 87, rating: "4.6", tag: "Confiable", contracts: "9 contrataciones", cuit: "30-68542113-2", docs: "Completa", phone: "3814552200", icon: Gauge },
  { slug: "digital-office-sa", name: "Digital Office SA", type: "Tecnologicos", city: "GBA", status: "Observado", score: 82, rating: "4.4", tag: "Bueno", contracts: "7 contrataciones", cuit: "30-70214851-1", docs: "Duda", phone: "3814553300", icon: Gauge },
  { slug: "insumos-del-centro", name: "Insumos del Centro", type: "Insumos de oficina", city: "Tucuman", status: "Activo", score: 88, rating: "4.7", tag: "Confiable", contracts: "8 contrataciones", cuit: "30-69021477-4", docs: "Completa", phone: "3814554400", icon: Package },
  { slug: "construcciones-del-sur", name: "Construcciones del Sur", type: "Construccion", city: "Tucuman", status: "Activo", score: 90, rating: "4.8", tag: "Muy confiable", contracts: "15 contrataciones", cuit: "30-71190472-9", docs: "Completa", phone: "3814555500", icon: HardHat },
];

export const usageInsights = [
  { label: "Proveedor mas usado", value: "Construcciones del Sur", note: "15 contrataciones registradas" },
  { label: "Pedido mas solicitado", value: "Notebooks", note: "Renovacion tecnologica" },
  { label: "Busqueda mas frecuente", value: "Limpieza", note: "18 consultas este mes" },
];

export function getWhatsappHref(phone: string, supplierName: string) {
  const cleanPhone = phone.replace(/\D/g, "");
  const message = encodeURIComponent(`Hola ${supplierName}, te contactamos desde ProveedIA para consultar disponibilidad y documentacion.`);
  return `https://wa.me/549${cleanPhone}?text=${message}`;
}

export const recommended = [
  { rank: 1, slug: "tecnosoluciones-sa", name: "TecnoSoluciones S.A.", area: "Tecnologicos", city: "CABA", score: 92, rating: "4.9", label: "Excelente", color: "#22c55e", details: ["Cumplimiento 96%", "Entregas a tiempo 94%"] },
  { rank: 2, slug: "compumax-srl", name: "CompuMax SRL", area: "Tecnologicos", city: "CABA", score: 87, rating: "4.6", label: "Muy bueno", color: "#2563eb", details: ["Cumplimiento 90%", "Entregas a tiempo 88%"] },
  { rank: 3, slug: "digital-office-sa", name: "Digital Office SA", area: "Tecnologicos", city: "GBA", score: 82, rating: "4.4", label: "Bueno", color: "#7c3aed", details: ["Cumplimiento 85%", "Entregas a tiempo 82%"] },
];

export const activities = [
  { icon: Star, text: "TecnoSoluciones S.A. fue calificado", time: "Hace 2 horas", meta: "4.9", color: "bg-emerald-100 text-emerald-600" },
  { icon: Search, text: "Nueva solicitud: Servicio de limpieza edificios", time: "Hace 4 horas", color: "bg-blue-100 text-blue-600" },
  { icon: FileText, text: "Insumos del Centro actualizo documentacion", time: "Hace 1 dia", color: "bg-orange-100 text-orange-600" },
  { icon: Users, text: "Se genero una terna para Compra de sillas", time: "Hace 1 dia", color: "bg-violet-100 text-violet-600" },
];
export const purchaseRequests = [
  {
    slug: "servicio-limpieza-edificios",
    title: "Servicio de limpieza edificios",
    description: "Contratacion de servicio integral de limpieza para dependencias municipales con cobertura semanal y reposicion de insumos basicos.",
    categoryName: "Limpieza",
    budget: "$9.8M",
    priority: "Alta",
    status: "Buscando terna",
    dueDate: "20 Jun 2026",
    requester: "Compras generales",
    createdAt: "12 Jun 2026",
    criteria: ["Documentacion vigente", "Cobertura en edificios publicos", "Antecedentes sin alertas graves", "Capacidad operativa comprobable"],
    requiredDocuments: ["Constancia fiscal", "Seguro / ART", "Nomina de personal", "Habilitacion municipal"],
    candidates: ["construcciones-del-sur", "insumos-del-centro", "digital-office-sa"],
  },
  {
    slug: "compra-sillas-ergonomicas",
    title: "Compra de sillas ergonomicas",
    description: "Adquisicion de sillas ergonomicas para oficinas administrativas, con garantia minima de 12 meses y entrega parcial por area.",
    categoryName: "Insumos de oficina",
    budget: "$4.2M",
    priority: "Media",
    status: "Borrador",
    dueDate: "24 Jun 2026",
    requester: "Administracion",
    createdAt: "10 Jun 2026",
    criteria: ["Precio competitivo", "Entrega dentro de 15 dias", "Garantia documentada", "Experiencia con organismos publicos"],
    requiredDocuments: ["Constancia fiscal", "Catalogo tecnico", "Garantia", "Declaracion jurada"],
    candidates: ["insumos-del-centro", "compumax-srl", "digital-office-sa"],
  },
  {
    slug: "renovacion-notebooks",
    title: "Renovacion de notebooks",
    description: "Compra de notebooks para renovar equipos de areas tecnicas, con soporte postventa y documentacion de garantia.",
    categoryName: "Tecnologicos",
    budget: "$18.4M",
    priority: "Alta",
    status: "Terna recomendada",
    dueDate: "28 Jun 2026",
    requester: "Sistemas",
    createdAt: "08 Jun 2026",
    criteria: ["Score mayor a 80", "Documentacion completa", "Entrega a tiempo", "Soporte tecnico local"],
    requiredDocuments: ["Constancia fiscal", "Garantia fabricante", "Ficha tecnica", "Declaracion jurada"],
    candidates: ["tecnosoluciones-sa", "compumax-srl", "digital-office-sa"],
  },
];

export const recommendationReports = [
  {
    slug: "renovacion-notebooks",
    requestSlug: "renovacion-notebooks",
    generatedAt: "14 Jun 2026",
    summary: "Se recomienda priorizar TecnoSoluciones S.A. por mejor combinacion de confianza, documentacion completa y cumplimiento historico.",
    suppliers: [
      { slug: "tecnosoluciones-sa", rank: 1, price: "$18.1M", score: 92, fit: "Excelente", rationale: "Mayor score, documentacion completa y soporte tecnico comprobado." },
      { slug: "compumax-srl", rank: 2, price: "$17.8M", score: 87, fit: "Muy bueno", rationale: "Precio competitivo y buen historial, con menor volumen reciente." },
      { slug: "digital-office-sa", rank: 3, price: "$18.0M", score: 82, fit: "Bueno", rationale: "Cumple requisitos tecnicos, pero tiene documentacion por vencer." },
    ],
  },
  {
    slug: "servicio-limpieza-edificios",
    requestSlug: "servicio-limpieza-edificios",
    generatedAt: "16 Jun 2026",
    summary: "Terna preliminar para validar disponibilidad operativa y documentacion laboral antes de avanzar.",
    suppliers: [
      { slug: "construcciones-del-sur", rank: 1, price: "$9.5M", score: 90, fit: "Muy confiable", rationale: "Buen cumplimiento operativo y antecedentes validados." },
      { slug: "insumos-del-centro", rank: 2, price: "$9.2M", score: 88, fit: "Confiable", rationale: "Documentacion completa y respuesta rapida a cambios." },
      { slug: "digital-office-sa", rank: 3, price: "$8.9M", score: 82, fit: "Bueno", rationale: "Oferta conveniente, pendiente revisar vencimientos documentales." },
    ],
  },  {
    slug: "compra-sillas-ergonomicas",
    requestSlug: "compra-sillas-ergonomicas",
    generatedAt: "16 Jun 2026",
    summary: "Terna preliminar para comparar precio, garantia y capacidad de entrega en mobiliario administrativo.",
    suppliers: [
      { slug: "insumos-del-centro", rank: 1, price: "$4.0M", score: 88, fit: "Confiable", rationale: "Mejor encaje por rubro, documentacion completa y experiencia en insumos." },
      { slug: "compumax-srl", rank: 2, price: "$4.1M", score: 87, fit: "Muy bueno", rationale: "Buen cumplimiento historico y entrega ordenada, aunque menos especifico en mobiliario." },
      { slug: "digital-office-sa", rank: 3, price: "$3.9M", score: 82, fit: "Bueno", rationale: "Precio menor, sujeto a regularizar documentacion por vencer." },
    ],
  },
];

export function getPurchaseRequest(slug: string) {
  return purchaseRequests.find((request) => request.slug === slug);
}

export function getRecommendationReport(slug: string) {
  return recommendationReports.find((report) => report.slug === slug || report.requestSlug === slug);
}

export function getSupplierBySlug(slug: string) {
  return suppliers.find((supplier) => supplier.slug === slug);
}


