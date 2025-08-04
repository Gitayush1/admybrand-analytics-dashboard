import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export interface ExportOptions {
  data?: any[];
  elementId?: string;
  filename: string;
}

export const exportToCSV = (options: ExportOptions) => {
  try {
    const { data, filename } = options;
    if (!data || !Array.isArray(data) || data.length === 0) {
      throw new Error('No data provided for CSV export');
    }

    // Create CSV content
    const headers = Object.keys(data[0] || {}).join(',');
    const rows = data.map((row) => Object.values(row).join(','));
    const csvContent = [headers, ...rows].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    return true;
  } catch (error) {
    console.error('Error in exportToCSV:', error);
    throw error;
  }
};

export const exportToPDF = async (options: ExportOptions) => {
  try {
    const { elementId = 'dashboard-content', filename } = options;
    
    // Dynamically import the required libraries
    const jsPDF = (await import('jspdf')).default;
    const html2canvas = (await import('html2canvas')).default;

    // Get the element you want to export
    const element = document.getElementById(elementId) || document.body;
    if (!element) {
      throw new Error(`Could not find element with ID: ${elementId}`);
    }
    
    // Create a canvas from the element
    const canvas = await html2canvas(element as HTMLElement, {
      scale: 1,
      useCORS: true,
      logging: false,
      allowTaint: true,
      scrollX: 0,
      scrollY: -window.scrollY,
      windowWidth: document.documentElement.offsetWidth,
      windowHeight: document.documentElement.offsetHeight,
    });

    // Create a new PDF
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    // Calculate dimensions
    const imgData = canvas.toDataURL('image/jpeg', 0.8);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    // Add image to PDF
    pdf.addImage({
      imageData: imgData,
      x: 0,
      y: 0,
      width: pdfWidth,
      height: pdfHeight,
      compression: 'FAST'
    });
    
    // Save the PDF
    pdf.save(`${filename}-${new Date().toISOString().split('T')[0]}.pdf`);
    
    return true;
  } catch (error) {
    console.error('Error in exportToPDF:', error);
    throw error;
  }
};
