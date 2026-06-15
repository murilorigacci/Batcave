import { useState, useEffect } from 'react';
import { supabase } from '../config/supabase';

export default function BatcaveDashboard() {
  const [activeTab, setActiveTab] = useState('monitoramento');
  const [ideias, setIdeias] = useState([]);
  const [novaIdeia, setNovaIdeia] = useState('');
  const [loading, setLoading] = useState(false);

  // Fichas Criminais Estáticas
  const viloes = [
    { nome: 'Coringa', status: 'FORAGIDO', ameaca: 'CRÍTICO', local: 'Desconhecido', cor: 'border-purple-600 text-purple-400' },
    { nome: 'Pinguim', status: 'PRESO', ameaca: 'ALTO', local: 'Asilo Arkham', cor: 'border-blue-600 text-blue-400' },
    { nome: 'Charada', status: 'SOB INVESTIGAÇÃO', ameaca: 'ALTO', local: 'Distrito Industrial', cor: 'border-emerald-600 text-emerald-400' }
  ];

  // Arsenal Estático
  const arsenal = [
    { item: 'Batmóvel v2.4', status: 'PRONTO', carga: '98%', desc: 'Motor de turbina a jato, blindagem imune a RPG.' },
    { item: 'Batarangue Tático', status: 'ESTOQUE OK', carga: 'N/A', desc: 'Liga de titânio, sensor de proximidade integrado.' },
    { item: 'Traje de Kevlar (Mark VIII)', status: 'DANIFICADO', carga: '84%', desc: 'Resistência térmica aprimorada, placas de fibra de carbono.' }
  ];

  // Buscar ideias do Supabase ao carregar a tela
  useEffect(() => {
    buscarIdeias();
  }, []);

  async function buscarIdeias() {
    try {
      const { data, error } = await supabase
        .from('ideias')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setIdeias(data || []);
    } catch (error) {
      console.error('Erro ao buscar ocorrências:', error.message);
    }
  }

  // Enviar uma nova ocorrência/ideia para o Supabase
  async function cadastrarOcorrencia(e) {
    e.preventDefault();
    if (!novaIdeia.trim()) return;

    setLoading(true);
    try {
      const { error } = await supabase
        .from('ideias')
        .insert([{ descricao: novaIdeia }]);

      if (error) throw error;

      setNovaIdeia('');
      buscarIdeias(); // Atualiza a lista na tela
    } catch (error) {
      alert('Falha ao enviar dados para o satélite da Batcaverna.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-mono p-4 md:p-8 selection:bg-emerald-500 selection:text-slate-950">

      {/* HEADER TÁTICO */}
      <header className="max-w-6xl mx-auto border-b border-emerald-500/30 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-4xl font-black text-emerald-400 tracking-wider flex items-center gap-2 uppercase animate-pulse">
            🦇 BATCAVERNA // OS_v4.12
          </h1>
          <p className="text-xs text-emerald-600 tracking-widest mt-1 uppercase">
            Sistema de Monitoramento Criptografado de Gotham City
          </p>
        </div>

        <div className="bg-slate-900 border border-emerald-500/20 px-4 py-2 rounded text-xs text-emerald-400/80 space-y-1 w-full md:w-auto">
          <div>STATUS DA REDE: <span className="text-emerald-400 font-bold animate-pulse">● ONLINE</span></div>
          <div>SINAL DE SATÉLITE: <span className="text-emerald-400 font-bold">100%</span></div>
          <div>TERMINAL: <span className="text-slate-400">BAT-MAIN-01</span></div>
        </div>
      </header>

      {/* MENUS / ABAS DE NAVEGAÇÃO */}
      <nav className="max-w-6xl mx-auto mb-8 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveTab('monitoramento')}
          className={`px-4 py-2 text-xs md:text-sm font-bold border transition-all duration-200 ${activeTab === 'monitoramento' ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'}`}
        >
          [01] MONITORAMENTO GOTHAM (SUPABASE)
        </button>
        <button
          onClick={() => setActiveTab('arkham')}
          className={`px-4 py-2 text-xs md:text-sm font-bold border transition-all duration-200 ${activeTab === 'arkham' ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'}`}
        >
          [02] ARKHAM FILES
        </button>
        <button
          onClick={() => setActiveTab('arsenal')}
          className={`px-4 py-2 text-xs md:text-sm font-bold border transition-all duration-200 ${activeTab === 'arsenal' ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'border-slate-800 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'}`}
        >
          [03] ARSENAL E EQUIPAMENTOS
        </button>
      </nav>

      {/* CONTEÚDO PRINCIPAL CONTIDO NA ABA ATIVA */}
      <main className="max-w-6xl mx-auto">

        {/* ABA 1: MONITORAMENTO SUPABASE */}
        {activeTab === 'monitoramento' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* FORMULÁRIO DE ENVIO */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded shadow-xl h-fit">
              <h3 className="text-emerald-400 font-bold mb-4 flex items-center gap-2 border-b border-slate-800 pb-2">
                // REGISTRAR NOVA OCORRÊNCIA
              </h3>
              <form onSubmit={cadastrarOcorrencia} className="space-y-4">
                <div>
                  <label className="block text-xs text-slate-400 mb-2 uppercase">Relatório de Atividade / Insights</label>
                  <textarea
                    value={novaIdeia}
                    onChange={(e) => setNovaIdeia(e.target.value)}
                    placeholder="Ex: Movimentação suspeita nos docas de Gotham às 03h..."
                    rows="4"
                    className="w-full bg-slate-950 border border-slate-800 rounded p-3 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 resize-none transition-all placeholder:text-slate-700"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 text-slate-950 font-bold py-2 px-4 rounded text-xs tracking-wider uppercase transition-all duration-150 shadow-md"
                >
                  {loading ? 'TRANSMITINDO...' : 'ENVIAR PARA O BANCO DE DADOS'}
                </button>
              </form>
            </div>

            {/* FEED DE OCORRÊNCIAS VINDAS DO SUPABASE */}
            <div className="lg:col-span-2 space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-emerald-400 font-bold flex items-center gap-2">
                  // LOG DE REGISTROS DO BANCO DE DADOS
                </h3>
                <span className="text-xs bg-slate-900 border border-slate-800 px-2 py-1 rounded text-slate-400">
                  {ideias.length} REGISTRO(S)
                </span>
              </div>

              {ideias.length === 0 ? (
                <div className="border border-dashed border-slate-800 rounded p-8 text-center text-slate-500 text-sm">
                  Nenhum registro tático encontrado na tabela 'ideias'.
                </div>
              ) : (
                <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                  {ideias.map((ideia) => (
                    <div key={ideia.id} className="bg-slate-900/60 border border-slate-800 p-4 rounded hover:border-emerald-500/30 transition-all group">
                      <div className="flex justify-between items-center mb-2 text-[10px] text-slate-500">
                        <span className="text-emerald-600 font-bold group-hover:text-emerald-400 transition-colors">ID: #{ideia.id}</span>
                        <span>{new Date(ideia.created_at).toLocaleString('pt-BR')}</span>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">{ideia.descricao}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* ABA 2: ARKHAM FILES */}
        {activeTab === 'arkham' && (
          <div>
            <h3 className="text-emerald-400 font-bold mb-6 border-b border-slate-800 pb-2">// FICHAS CRIMINAIS INTERATIVAS</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {viloes.map((vilao, idx) => (
                <div key={idx} className={`bg-slate-900 border-l-4 ${vilao.cor.split(' ')[0]} border-y border-r border-slate-800 p-5 rounded shadow-lg`}>
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="text-lg font-bold text-slate-100">{vilao.nome}</h4>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${vilao.cor}`}>{vilao.status}</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between border-b border-slate-800/50 pb-1">
                      <span className="text-slate-500">NÍVEL DE AMEAÇA:</span>
                      <span className="font-bold text-red-500">{vilao.ameaca}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">ÚLTIMO PARADEIRO:</span>
                      <span className="text-slate-300">{vilao.local}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 3: ARSENAL */}
        {activeTab === 'arsenal' && (
          <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded shadow-xl">
            <table className="w-full text-left text-xs md:text-sm">
              <thead className="bg-slate-950 text-emerald-400 uppercase tracking-wider border-b border-slate-800 text-[11px]">
                <tr>
                  <th className="p-4">// Equipamento</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Carga / Integridade</th>
                  <th className="p-4">Especificações Técnicas</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                {arsenal.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-950/40 transition-colors">
                    <td className="p-4 font-bold text-slate-100">{item.item}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${item.status === 'PRONTO' || item.status === 'ESTOQUE OK' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20' : 'bg-red-950/40 text-red-400 border-red-500/20'}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 font-mono">{item.carga}</td>
                    <td className="p-4 text-slate-400 text-xs">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </main>
    </div>
  );
}
