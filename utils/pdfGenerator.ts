
import jsPDF from 'jspdf';
import { Company, Equipment, Collaborator, SoftwareLicense } from '../types';

// Helper to convert SVG Base64 to PNG Base64 for jsPDF
const svgToPng = (svgBase64: string, width: number, height: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = svgBase64;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/png'));
      } else {
        reject('Canvas context failed');
      }
    };
    img.onerror = reject;
  });
};

const formatDate = (d?: Date) => {
  const date = d || new Date();
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

// Firma de Flower: imagen en public/firma-flower.png (siempre en el bloque Atentamente)
let firmaFlowerDataUrlCache: string | null = null;

const loadFirmaFlowerImage = (): Promise<string | null> => {
  if (firmaFlowerDataUrlCache) return Promise.resolve(firmaFlowerDataUrlCache);
  return fetch('/firma-flower.png')
    .then((r) => r.blob())
    .then(
      (blob) =>
        new Promise<string | null>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve((reader.result as string) || null);
          reader.onerror = () => reject(null);
          reader.readAsDataURL(blob);
        })
    )
    .then((dataUrl) => {
      if (dataUrl) firmaFlowerDataUrlCache = dataUrl;
      return dataUrl;
    })
    .catch(() => null);
};

// Bloque de firma Gestión TIC (siempre igual en ambas actas): Atentamente, + firma Flower + línea + Flower Emilson Paz Rivera + Asistente TIC
const drawGestionTICSignatureBlock = (
  doc: jsPDF,
  margin: number,
  startY: number,
  signatureDataUrl: string | null
): number => {
  let y = startY;
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.text('Atentamente,', margin, y);
  y += 10;

  if (signatureDataUrl) {
    try {
      doc.addImage(signatureDataUrl, 'PNG', margin, y - 2, 55, 18);
      y += 20;
    } catch {
      doc.setLineWidth(0.3);
      doc.line(margin, y, margin + 55, y);
      y += 6;
    }
  }
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 55, y);
  y += 6;

  doc.setFont('helvetica', 'bold');
  doc.text('Flower Emilson Paz Rivera', margin, y);
  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.text('Asistente TIC', margin, y);
  y += 14;
  return y;
};

// Tipo de equipo en texto para el ASUNTO (ej: "computador portátil")
const getEquipmentTypeLabel = (type: string): string => {
  const labels: Record<string, string> = {
    Laptop: 'computador portátil',
    Desktop: 'computador de escritorio',
    Servidor: 'servidor',
    Tablet: 'tablet',
    Smartphone: 'teléfono inteligente',
    Periférico: 'periférico'
  };
  return labels[type] || type.toLowerCase();
};

// --- CARTA DE ENTREGA DE RECURSOS / EQUIPOS (según estructura oficial) ---
export const generateHandoverPDF = async (
  company: Company,
  equipment: Equipment,
  collaborator: Collaborator
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  let y = 15;

  // Logo (opcional)
  try {
    const logoPng = await svgToPng(company.logo, 300, 100);
    doc.addImage(logoPng, 'PNG', margin, 8, 35, 12);
  } catch (e) {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(company.name.toUpperCase(), margin, 14);
  }

  // Lugar y fecha (ej: Caloto- Cauca, 14-07-2025)
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const location = company.name; // Puedes usar una sede si la tienes en el tipo Company
  doc.text(`${location}, ${formatDate()}`, margin, y + 12);
  y += 18;

  // PARA: [Nombre]
  doc.setFont('helvetica', 'bold');
  doc.text('PARA:', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(`${collaborator.firstName} ${collaborator.lastName}`, margin + 22, y);
  y += 7;

  // ASUNTO: Entrega de [tipo]
  doc.setFont('helvetica', 'bold');
  doc.text('ASUNTO:', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.text(`Entrega de ${getEquipmentTypeLabel(equipment.type)}`, margin + 22, y);
  y += 10;

  // Párrafo intro
  const intro = `Para proveer una herramienta necesaria para desempeñar sus labores en la compañía, se hace entrega de ${getEquipmentTypeLabel(equipment.type)} con las siguientes características:`;
  doc.setFontSize(10);
  const introLines = doc.splitTextToSize(intro, pageWidth - 2 * margin);
  doc.text(introLines, margin, y);
  y += introLines.length * 5 + 5;

  // Características (Marca, Memoria, Procesador, Serial como en la carta)
  doc.setFont('helvetica', 'normal');
  doc.text(`Marca: ${equipment.brand}`, margin, y);
  y += 5;
  if (equipment.ram) {
    doc.text(`Memoria: ${equipment.ram}`, margin, y);
    y += 5;
  }
  if (equipment.processor) {
    doc.text(`Procesador: ${equipment.processor}`, margin, y);
    y += 5;
  }
  doc.text(`Serial: ${equipment.serialNumber}`, margin, y);
  y += 10;

  // Párrafos de políticas (según texto de la Carta de Entrega)
  const policy1 = `Le recordamos que es un requisito de la empresa el cumplimiento integral de la política de seguridad informática, especialmente no realizar modificaciones ni instalaciones NO autorizadas en el Software sin previa revisión y aprobación del Coordinador de TIC, y no acceder a páginas con contenido potencialmente dañino para la unidad y la red de datos en general.`;
  doc.text(doc.splitTextToSize(policy1, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policy1, pageWidth - 2 * margin).length * 5 + 4;

  const policy2 = `El equipo de cómputo que aquí se entrega es y será de la empresa en todo momento, en caso de terminación del contrato de trabajo o la entrega de un nuevo equipo, se deberá hacer la devolución si la empresa lo solicita.`;
  doc.text(doc.splitTextToSize(policy2, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policy2, pageWidth - 2 * margin).length * 5 + 4;

  const policy3 = `En caso de daño, el colaborador debe devolverlo a la empresa para su reparación o cambio, absteniéndose de realizar intervenciones por su cuenta o con terceros.`;
  doc.text(doc.splitTextToSize(policy3, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policy3, pageWidth - 2 * margin).length * 5 + 4;

  const policy4 = `El colaborador se compromete a cuidar al máximo el equipo de cómputo asignado por la empresa y debe tener en cuenta que este equipo estará a su disposición durante cinco años.`;
  doc.text(doc.splitTextToSize(policy4, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policy4, pageWidth - 2 * margin).length * 5 + 4;

  const policy5 = `El colaborador autoriza expresamente a la empresa mediante este documento a descontar de salarios y liquidación de prestaciones el valor del equipo cuando en cualquiera de los casos anteriores no lo devuelva a la empresa.`;
  doc.text(doc.splitTextToSize(policy5, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policy5, pageWidth - 2 * margin).length * 5 + 10;

  // Si no cabe en una página, nueva página
  if (y > 240) {
    doc.addPage();
    y = 20;
  }

  // Bloque firma Gestión TIC (Atentamente + firma Flower + nombre y cargo)
  const firmaFlower = await loadFirmaFlowerImage();
  y = drawGestionTICSignatureBlock(doc, margin, y, firmaFlower);

  // RECIBIDO A SATISFACCIÓN (más espacio entre texto y línea; nombre más cerca de la línea)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('RECIBIDO A SATISFACCIÓN', margin, y);
  y += 16;
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 65, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.text(`${collaborator.firstName} ${collaborator.lastName}`, margin, y);

  doc.save(`Carta_Entrega_Equipo_${equipment.serialNumber}_${collaborator.lastName}.pdf`);
};

// --- ACTA ENTREGA DE SOFTWARE - ACUERDO DE USO (según estructura oficial) ---
export const generateLicenseHandoverPDF = async (
  company: Company,
  license: SoftwareLicense,
  assignee: Collaborator | Equipment,
  assigneeType: 'person' | 'equipment'
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  const margin = 20;
  const CODE = 'B170R';
  const VERSION = '1';

  const addHeader = (pageNum: number, totalPages: number, firstPageStartY?: number) => {
    const startY = pageNum === 1 && firstPageStartY != null ? firstPageStartY : 12;
    let y = startY;
    // Nombre de la empresa solo en página 1 cuando no hay logo (logo ya la muestra)
    if (pageNum === 1 && firstPageStartY !== 24) {
      doc.setFontSize(9);
      doc.setFont('helvetica', 'bold');
      doc.text(company.name.toUpperCase(), margin, y);
      y += 5;
    }
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('SISTEMA DE GESTIÓN TIC', margin, y);
    y += 5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('ACTA ENTREGA DE SOFTWARE', margin, y);
    y += 5;
    doc.text('ACUERDO DE USO', margin, y);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    // Cuadro alrededor de Código, Versión, GESTION TIC, Fecha y Departamento
    const boxY = y - 1;
    const boxH = 11;
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.2);
    doc.rect(margin, boxY, pageWidth - 2 * margin, boxH);
    doc.text(`Código: ${CODE}`, margin + 2, y + 3);
    doc.text(`Versión: ${VERSION}`, margin + 35, y + 3);
    doc.text(`GESTION TIC CORPORATIVO`, margin + 70, y + 3);
    doc.text(`Fecha: ${formatDate()}`, margin + 2, y + 8);
    const depto = assigneeType === 'person' ? (assignee as Collaborator).area : 'TIC';
    doc.text(`Departamento: ${depto}`, margin + 50, y + 8);
    y += boxH + 2;
    return y;
  };

  // Logo de la empresa siempre en el acta de entrega (página 1)
  let headerStartY = 12;
  try {
    if (company.logo) {
      const logoPng = await svgToPng(company.logo, 300, 100);
      doc.addImage(logoPng, 'PNG', margin, 8, 35, 12);
      headerStartY = 24;
    }
  } catch {
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text(company.name.toUpperCase(), margin, 14);
  }

  let y = addHeader(1, 2, headerStartY);

  // Párrafo intro (texto exacto del acta)
  const intro = `La compañía a través de Gestión TIC ha adquirido copias debidamente licenciadas del Software ${license.name} del Fabricante ${license.vendor}, bajo el siguiente esquema de licenciamiento:`;
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(doc.splitTextToSize(intro, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(intro, pageWidth - 2 * margin).length * 5 + 6;

  doc.text(`1. Tipo de Licencia: ${license.type}`, margin, y);
  y += 5;
  const qty = license.totalSlots ?? 1;
  doc.text(`2. Cantidad: ${qty}`, margin, y);
  y += 5;
  const duracion = license.expirationDate ? `Hasta ${license.expirationDate}` : 'PERMANENTE';
  doc.text(`3. Duración: ${duracion}`, margin, y);
  y += 5;
  doc.text(`Código de Instalación y/o Serial: ${license.key || 'N/A'}`, margin, y);
  y += 8;

  const policyCopy = `Las copias licenciadas y registradas de los programas son instaladas en los computadores de la empresa y se han hecho copias de seguridad en concordancia con los acuerdos de las licencias y las políticas de la Compañía. No se pueden hacer copias de los programas o de su documentación sin el consentimiento expreso por escrito de quien provee el software.`;
  doc.text(doc.splitTextToSize(policyCopy, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(policyCopy, pageWidth - 2 * margin).length * 5 + 6;

  const responsibleName = assigneeType === 'person'
    ? `${(assignee as Collaborator).firstName} ${(assignee as Collaborator).lastName}`
    : `Equipo ${(assignee as Equipment).serialNumber}`;

  const userParagraph = `En calidad de usuario final como licencia individual, Gestión TIC provee a usted de una copia registrada del Software ${license.name} así como de la licencia del mismo. El presente acuerdo lo autoriza al uso del software en el sitio de instalación en las cantidades descritas, bajo la responsabilidad directa de: ${responsibleName}, quien reporta los siguientes datos de contacto:`;
  doc.text(doc.splitTextToSize(userParagraph, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(userParagraph, pageWidth - 2 * margin).length * 5 + 6;

  // 4 datos en formato "N. Etiqueta: valor" con espacio uniforme
  const collab = assigneeType === 'person' ? (assignee as Collaborator) : null;
  const phone = collab && (collab as any).phone ? (collab as any).phone : '_________________';
  const email = collab ? (collab.email || '_________________') : '_________________';
  const depto = collab ? (collab.area || '_________________') : '_________________';
  const cargo = collab ? (collab.cargo || '_________________') : '_________________';
  doc.text(`1. Teléfono Celular: ${phone}`, margin, y);
  y += 6;
  doc.text(`2. E-Mail: ${email}`, margin, y);
  y += 6;
  doc.text(`3. Departamento: ${depto}`, margin, y);
  y += 6;
  doc.text(`4. Cargo: ${cargo}`, margin, y);
  y += 8;

  // Página 1 termina con los dos párrafos de compromiso (como en el acta de referencia)
  const commit1 = `Quien se compromete y responsabiliza a NO realizar o permitir la Divulgación, copia o extensión de la licencia a terceros, así como reportar a Gestión TIC cualquier anomalía o cambio en el uso y/o funcionamiento del mismo y realizar acciones sólo bajo autorización expresa del mismo.`;
  doc.setFontSize(10);
  doc.text(doc.splitTextToSize(commit1, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(commit1, pageWidth - 2 * margin).length * 5 + 6;

  const commit2 = `Cualquier violación al presente documento está sujeta a las leyes y procedimientos vigentes para la violación de los derechos de autor, de conformidad con lo establecido en B1701E - POLÍTICAS DE SEGURIDAD INFORMÁTICA PARA USUARIO FINAL, anexa a este documento.`;
  doc.text(doc.splitTextToSize(commit2, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(commit2, pageWidth - 2 * margin).length * 5 + 8;

  // --- PÁGINA 2 --- (solo “Teniendo pleno conocimiento...” y firmas)
  doc.addPage();
  y = addHeader(2, 2);

  const firmaIntro = `Teniendo pleno conocimiento de las políticas de utilización de programas informáticos de La empresa y acordando cumplir con ellas, en constancia firman:`;
  doc.text(doc.splitTextToSize(firmaIntro, pageWidth - 2 * margin), margin, y);
  y += doc.splitTextToSize(firmaIntro, pageWidth - 2 * margin).length * 5 + 10;

  // Bloque firma Gestión TIC (Atentamente + firma Flower + nombre y cargo)
  const firmaFlower = await loadFirmaFlowerImage();
  y = drawGestionTICSignatureBlock(doc, margin, y, firmaFlower);

  doc.setFont('helvetica', 'bold');
  doc.text('Empleado que recibe:', margin, y);
  y += 16;
  doc.setLineWidth(0.3);
  doc.line(margin, y, margin + 65, y);
  y += 7;
  doc.setFont('helvetica', 'normal');
  doc.text(responsibleName, margin, y);
  y += 12;
  doc.text('C.C. ___________________________', margin, y);

  const filename = assigneeType === 'person'
    ? `Acta_Entrega_Software_${license.name}_${(assignee as Collaborator).lastName}.pdf`
    : `Acta_Entrega_Software_${license.name}_${(assignee as Equipment).serialNumber}.pdf`;
  doc.save(filename);
};
