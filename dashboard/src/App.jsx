import { useEffect, useState } from 'react';

export default function DashboardAnaliseSentimentos() {
const [dados, setDados] = useState([]);

useEffect(() => {

  fetch('http://localhost:3001/mensagens')
    .then(response => response.json())
    .then(data => {
      setDados(data);
    });
}, []);

  const positivos = dados.filter(d => d.sentimento === 'positivo').length;
  const negativos = dados.filter(d => d.sentimento === 'negativo').length;
  const neutros = dados.filter(d => d.sentimento === 'neutro').length;

  const total = dados.length;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Dashboard de Análise de Sentimentos
          </h1>
          <p className="text-gray-600">
            Integração WhatsApp + IA + PostgreSQL + n8n
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-gray-500 text-sm mb-2">Total de Mensagens</h2>
            <p className="text-4xl font-bold text-gray-800">{total}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-gray-500 text-sm mb-2">Positivas</h2>
            <p className="text-4xl font-bold text-green-600">{positivos}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-gray-500 text-sm mb-2">Negativas</h2>
            <p className="text-4xl font-bold text-red-600">{negativos}</p>
          </div>

          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-gray-500 text-sm mb-2">Neutras</h2>
            <p className="text-4xl font-bold text-yellow-500">{neutros}</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Distribuição dos Sentimentos
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Positivo</span>
                <span className="text-sm text-gray-700">{positivos}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-green-500 h-4 rounded-full"
                  style={{ width: `${(positivos / total) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Negativo</span>
                <span className="text-sm text-gray-700">{negativos}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-red-500 h-4 rounded-full"
                  style={{ width: `${(negativos / total) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-gray-700">Neutro</span>
                <span className="text-sm text-gray-700">{neutros}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-yellow-400 h-4 rounded-full"
                  style={{ width: `${(neutros / total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              Mensagens Registradas
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-4 font-semibold text-gray-700">ID</th>
                  <th className="p-4 font-semibold text-gray-700">Telefone</th>
                  <th className="p-4 font-semibold text-gray-700">Mensagem</th>
                  <th className="p-4 font-semibold text-gray-700">Sentimento</th>
                  <th className="p-4 font-semibold text-gray-700">Data</th>
                </tr>
              </thead>

              <tbody>
                {dados.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{item.id}</td>
                    <td className="p-4">{item.numero_aluno}</td>
                    <td className="p-4">{item.mensagem}</td>
                    <td className="p-4">
                      <span
                        className={`px-4 py-1 rounded-full text-sm font-medium ${
                          item.sentimento === 'positivo'
                            ? 'bg-green-100 text-green-700'
                            : item.sentimento === 'negativo'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {item.sentimento}
                      </span>
                    </td>
                    <td className="p-4">{item.timestamp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
