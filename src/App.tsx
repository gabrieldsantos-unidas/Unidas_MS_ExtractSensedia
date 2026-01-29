import { useState } from 'react';
import { Upload, Download, FileJson, CheckCircle, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { parseJsonAndExtractData } from './jsonParser';
import { exportToExcel } from './excelExporter';
import { ExtractedData } from './types';

function App() {
  const [extractedData, setExtractedData] = useState<ExtractedData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [fileName, setFileName] = useState<string>('');
  const [showHelp, setShowHelp] = useState(false);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setFileName(file.name);

    try {
      const text = await file.text();
      const jsonData = JSON.parse(text);
      const data = parseJsonAndExtractData(jsonData);
      setExtractedData(data);
    } catch (error) {
      console.error('Erro ao processar arquivo:', error);
      alert('Erro ao processar o arquivo JSON. Verifique o formato.');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExport = () => {
    if (extractedData.length === 0) return;
    exportToExcel(extractedData, 'sensedia-export.xlsx');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <FileJson className="w-12 h-12 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-slate-800 mb-2">
              Conversor JSON para Excel
            </h1>
            <p className="text-slate-600">
              Extraia URL, Método e Body do campo sensedia.trace e exporte para planilha
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg mb-8 overflow-hidden">
            <button
              onClick={() => setShowHelp(!showHelp)}
              className="w-full px-8 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-blue-600" />
                <span className="text-lg font-semibold text-slate-800">
                  Como funciona esta aplicação?
                </span>
              </div>
              {showHelp ? (
                <ChevronUp className="w-5 h-5 text-slate-600" />
              ) : (
                <ChevronDown className="w-5 h-5 text-slate-600" />
              )}
            </button>

            {showHelp && (
              <div className="px-8 py-6 border-t border-slate-200 bg-slate-50">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      Formato do JSON esperado
                    </h3>
                    <p className="text-slate-600 mb-3">
                      O arquivo JSON deve seguir o formato do Sensedia API Gateway, contendo:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                      <li>
                        <strong>hits.hits[]:</strong> Array com os registros de chamadas
                      </li>
                      <li>
                        <strong>_source.sensedia.trace:</strong> String JSON contendo os detalhes da requisição
                      </li>
                      <li>
                        <strong>@timestamp:</strong> Data e hora da requisição (formato ISO 8601)
                      </li>
                      <li>
                        <strong>http.url e http.method:</strong> Campos alternativos caso o trace não contenha os dados
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      O que a aplicação extrai?
                    </h3>
                    <p className="text-slate-600 mb-3">
                      Para cada registro no JSON, a aplicação procura dentro do campo <code className="bg-slate-200 px-2 py-1 rounded">sensedia.trace</code> os seguintes dados:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                      <li>
                        <strong>DATA/HORA:</strong> Timestamp da requisição formatado como dd/mm/aaaa hh:mm:ss
                      </li>
                      <li>
                        <strong>URL:</strong> Endpoint da API chamado (extraído de data.log.url)
                      </li>
                      <li>
                        <strong>MÉTODO:</strong> Verbo HTTP usado (POST, GET, PUT, DELETE, etc.)
                      </li>
                      <li>
                        <strong>BODY:</strong> Corpo da requisição enviado para a API
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">
                      Arquivo Excel gerado
                    </h3>
                    <p className="text-slate-600 mb-3">
                      O arquivo Excel exportado terá o nome <code className="bg-slate-200 px-2 py-1 rounded">sensedia-export.xlsx</code> e conterá uma planilha com 4 colunas:
                    </p>
                    <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="bg-slate-100">
                            <th className="text-left py-2 px-3 font-semibold text-slate-700 border-r">DATA/HORA</th>
                            <th className="text-left py-2 px-3 font-semibold text-slate-700 border-r">URL</th>
                            <th className="text-left py-2 px-3 font-semibold text-slate-700 border-r">MÉTODO</th>
                            <th className="text-left py-2 px-3 font-semibold text-slate-700">BODY</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-t">
                            <td className="py-2 px-3 text-slate-600 border-r">19/01/2026 14:16:09</td>
                            <td className="py-2 px-3 text-slate-600 border-r">https://api.exemplo.com/v1/endpoint</td>
                            <td className="py-2 px-3 text-slate-600 border-r">POST</td>
                            <td className="py-2 px-3 text-slate-600">{"{"}"campo":"valor"{"}"}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      <strong>Nota:</strong> A aplicação suporta arquivos JSON grandes com milhares de registros.
                      O processamento é feito localmente no seu navegador, garantindo a privacidade dos dados.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex flex-col items-center justify-center">
              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 rounded-xl hover:border-blue-500 transition-colors bg-slate-50 hover:bg-blue-50"
              >
                <Upload className="w-16 h-16 text-slate-400 mb-4" />
                <span className="text-lg font-medium text-slate-700 mb-2">
                  Clique para selecionar o arquivo JSON
                </span>
                <span className="text-sm text-slate-500">
                  Suporta arquivos JSON grandes (10000+ linhas)
                </span>
                <input
                  id="file-upload"
                  type="file"
                  accept=".json"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {isProcessing && (
                <div className="mt-6 text-center">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <p className="mt-2 text-slate-600">Processando arquivo...</p>
                </div>
              )}

              {fileName && !isProcessing && (
                <div className="mt-6 flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">{fileName}</span>
                </div>
              )}
            </div>
          </div>

          {extractedData.length > 0 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800">
                    Dados Extraídos
                  </h2>
                  <p className="text-slate-600 mt-1">
                    {extractedData.length} registros encontrados
                  </p>
                </div>
                <button
                  onClick={handleExport}
                  className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md hover:shadow-lg"
                >
                  <Download className="w-5 h-5" />
                  Exportar para Excel
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-slate-200">
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 bg-slate-50 w-48">
                        DATA/HORA
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 bg-slate-50">
                        URL
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 bg-slate-50 w-32">
                        MÉTODO
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-slate-700 bg-slate-50">
                        BODY
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {extractedData.slice(0, 50).map((item, index) => (
                      <tr
                        key={index}
                        className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="py-3 px-4 text-sm text-slate-600 whitespace-nowrap">
                          {item.dateTime}
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-600 max-w-md truncate">
                          {item.url}
                        </td>
                        <td className="py-3 px-4 text-sm font-medium text-slate-800">
                          <span
                            className={`px-2 py-1 rounded ${
                              item.method === 'POST'
                                ? 'bg-blue-100 text-blue-700'
                                : item.method === 'GET'
                                ? 'bg-green-100 text-green-700'
                                : item.method === 'PUT'
                                ? 'bg-yellow-100 text-yellow-700'
                                : item.method === 'DELETE'
                                ? 'bg-red-100 text-red-700'
                                : 'bg-slate-100 text-slate-700'
                            }`}
                          >
                            {item.method}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-slate-600 max-w-lg truncate">
                          {item.body}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {extractedData.length > 50 && (
                  <div className="mt-4 text-center text-sm text-slate-500">
                    Mostrando 50 de {extractedData.length} registros. Exporte para
                    ver todos.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
