import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

export const exportToCSV = (data: any[], fileName: string) => {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

export const exportToPDF = (headers: string[], data: any[][], title: string, fileName: string) => {
  const doc = new jsPDF();
  
  // Cyberpunk Style for PDF
  doc.setFillColor(10, 10, 10);
  doc.rect(0, 0, 210, 297, 'F');
  
  doc.setTextColor(16, 185, 129); // Emerald
  doc.setFontSize(20);
  doc.text("GREENVAULT", 14, 22);
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.text(title, 14, 32);
  
  doc.setFontSize(10);
  doc.setTextColor(150, 150, 150);
  doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 40);

  (doc as any).autoTable({
    head: [headers],
    body: data,
    startY: 50,
    theme: 'grid',
    styles: {
      fillColor: [30, 30, 30],
      textColor: [255, 255, 255],
      fontSize: 8,
      cellPadding: 3,
    },
    headStyles: {
      fillColor: [16, 185, 129],
      textColor: [0, 0, 0],
      fontStyle: 'bold',
    },
    alternateRowStyles: {
      fillColor: [20, 20, 20],
    },
    margin: { top: 50 },
  });

  doc.save(`${fileName}.pdf`);
};
