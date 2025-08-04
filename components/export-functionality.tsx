"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Download,
  FileText,
  FileSpreadsheet,
  CheckCircle,
  Loader2,
} from "lucide-react";

interface ExportFunctionalityProps {
  data: any[];
  filename?: string;
}

export function ExportFunctionality({
  data,
  filename = "admybrand-analytics",
}: ExportFunctionalityProps) {
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState<"csv" | "pdf" | null>(null);

  const exportToCSV = async () => {
    setIsExporting(true);
    setExportType("csv");

    // Simulate export process
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Create CSV content
    const headers = Object.keys(data[0] || {}).join(",");
    const rows = data.map((row) => Object.values(row).join(","));
    const csvContent = [headers, ...rows].join("\n");

    // Create and download file
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}-${new Date().toISOString().split("T")[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    setIsExporting(false);
    setExportType(null);
  };

  const exportToPDF = async () => {
    try {
      setIsExporting(true);
      setExportType("pdf");

      console.log('Starting PDF generation...');
      
      // Dynamically import the required libraries
      console.log('Importing libraries...');
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;
      console.log('Libraries imported successfully');

      // Get the element you want to export
      console.log('Finding target element...');
      const element = document.querySelector('.dashboard-content') || document.body;
      if (!element) {
        throw new Error('Could not find the target element for PDF export');
      }
      console.log('Element found:', element);
      
      // Create a canvas from the element
      console.log('Creating canvas...');
      const canvas = await html2canvas(element as HTMLElement, {
        scale: 1, // Reduced scale for better compatibility
        useCORS: true,
        logging: true, // Enable logging for debugging
        allowTaint: true,
        scrollX: 0,
        scrollY: -window.scrollY,
        windowWidth: document.documentElement.offsetWidth,
        windowHeight: document.documentElement.offsetHeight,
        onclone: (clonedDoc) => {
          // Ensure all images are loaded
          const images = clonedDoc.images;
          for (let i = 0; i < images.length; i++) {
            images[i].crossOrigin = 'anonymous';
          }
        }
      }).catch(error => {
        console.error('Error in html2canvas:', error);
        throw new Error(`Canvas creation failed: ${error.message}`);
      });
      
      console.log('Canvas created successfully');

      // Create a new PDF
      console.log('Creating PDF...');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      // Calculate dimensions
      const imgData = canvas.toDataURL('image/jpeg', 0.8); // Using JPEG for better compression
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      console.log('Adding image to PDF...');
      pdf.addImage({
        imageData: imgData,
        x: 0,
        y: 0,
        width: pdfWidth,
        height: pdfHeight,
        compression: 'FAST'
      });
      
      console.log('Saving PDF...');
      const pdfName = `${filename}-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(pdfName);
      console.log('PDF saved successfully');
      
    } catch (error: unknown) {
      console.error('Error in exportToPDF:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      alert(`Failed to generate PDF: ${errorMessage}`);
      if (error instanceof Error) {
        throw error; // Re-throw to see the full error in console
      }
    } finally {
      setIsExporting(false);
      setExportType(null);
    }
  };

  return (
    <Card className="glass-card hover-lift border-0 animate-slide-up">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-gradient flex items-center space-x-2">
          <Download className="h-5 w-5 text-primary" />
          <span>Export Data</span>
        </CardTitle>
        <CardDescription>
          Export your analytics data in various formats for reporting and
          analysis
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            onClick={exportToCSV}
            disabled={isExporting}
            className="glass border-white/30 dark:border-slate-700/50 hover:bg-white/10 h-auto p-4 flex flex-col items-center space-y-2"
          >
            {isExporting && exportType === "csv" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <FileSpreadsheet className="h-6 w-6" />
            )}
            <div className="text-center">
              <div className="font-semibold">Export as CSV</div>
              <div className="text-xs text-muted-foreground">
                Spreadsheet format
              </div>
            </div>
          </Button>

          <Button
            onClick={exportToPDF}
            disabled={isExporting}
            className="glass border-white/30 dark:border-slate-700/50 hover:bg-white/10 h-auto p-4 flex flex-col items-center space-y-2"
          >
            {isExporting && exportType === "pdf" ? (
              <Loader2 className="h-6 w-6 animate-spin" />
            ) : (
              <FileText className="h-6 w-6" />
            )}
            <div className="text-center">
              <div className="font-semibold">Export as PDF</div>
              <div className="text-xs text-muted-foreground">
                Document format
              </div>
            </div>
          </Button>
        </div>

        {isExporting && (
          <div className="glass p-4 rounded-xl">
            <div className="flex items-center space-x-3">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <div>
                <p className="font-medium">
                  Exporting {exportType?.toUpperCase()}...
                </p>
                <p className="text-sm text-muted-foreground">
                  Please wait while we prepare your file
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <Badge
            variant="outline"
            className="glass border-white/30 dark:border-slate-700/50"
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            Real-time data
          </Badge>
          <Badge
            variant="outline"
            className="glass border-white/30 dark:border-slate-700/50"
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            Formatted reports
          </Badge>
          <Badge
            variant="outline"
            className="glass border-white/30 dark:border-slate-700/50"
          >
            <CheckCircle className="h-3 w-3 mr-1" />
            Multiple formats
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
