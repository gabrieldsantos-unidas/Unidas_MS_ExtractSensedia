import * as XLSX from 'xlsx';
import { ExtractedData } from './types';

export function exportToExcel(data: ExtractedData[], filename: string = 'export.xlsx'): void {
  const worksheetData = [
    ['DATA/HORA', 'URL', 'MÉTODO', 'BODY'],
    ...data.map(item => [item.dateTime, item.url, item.method, item.body])
  ];

  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

  const colWidths = [
    { wch: 20 },
    { wch: 50 },
    { wch: 10 },
    { wch: 80 }
  ];
  worksheet['!cols'] = colWidths;

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Dados');

  XLSX.writeFile(workbook, filename);
}
