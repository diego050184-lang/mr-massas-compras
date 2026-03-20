import { useEffect, useMemo, useState } from "react";
import { supabase } from "./lib/supabase";
import { estoqueInicial } from "./dados/estoque";
import { receitasBase } from "./dados/receitas";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  gerarPedidosIniciais,
  criarMapaReceitas,
  calcularListaCompras
} from "./utils/calculos";

export default function App() {
  const [pedidos, setPedidos] = useState(() => {
  const salvo = localStorage.getItem("mrmassas_pedidos");

  if (salvo) {
    return JSON.parse(salvo);
  }

  return gerarPedidosIniciais(receitasBase);
});
  const [estoque, setEstoque] = useState(() => {
  const salvo = localStorage.getItem("mrmassas_estoque");
  return salvo ? JSON.parse(salvo) : estoqueInicial;
});

  const [busca, setBusca] = useState("");
  const [statusSupabase, setStatusSupabase] = useState("testando...");

  useEffect(() => {
    localStorage.setItem("mrmassas_estoque", JSON.stringify(estoque));
  }, [estoque]);

 useEffect(() => {
  async function testarConexao() {
    try {
      const { data, error, status } = await supabase
        .from("insumos")
        .select("*")
        .limit(5);

      console.log("STATUS:", status);
      console.log("DADOS:", data);
      console.log("ERRO:", error);

      if (error) {
        setStatusSupabase(`erro: ${error.message}`);
      } else {
        setStatusSupabase(`conectado: ${data?.length ?? 0} registro(s)`);
      }
    } catch (erro) {
      console.error("ERRO GERAL:", erro);
      setStatusSupabase(`erro geral: ${erro.message}`);
    }
  }

  testarConexao();
}, []);

function limparPedidos() {
  const zerados = gerarPedidosIniciais(receitasBase);
  setPedidos(zerados);
  localStorage.setItem("mrmassas_pedidos", JSON.stringify(zerados));
}

function resetarEstoque() {
  setEstoque(estoqueInicial);
  localStorage.setItem("mrmassas_estoque", JSON.stringify(estoqueInicial));
}

function exportarExcel() {
  if (listaCompras.length === 0) {
    alert("Nenhum item para exportar");
    return;
  }

  const dados = listaCompras.map((item) => ({
    Insumo: item.nome,
    Necessario: `${item.necessario} ${item.un}`,
    Estoque: `${item.estoque} ${item.un}`,
    Comprar: `${item.comprar} ${item.un}`
  }));

  const ws = XLSX.utils.json_to_sheet(dados);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Compras");

  const excelBuffer = XLSX.write(wb, {
    bookType: "xlsx",
    type: "array"
  });

  const fileData = new Blob([excelBuffer], {
    type: "application/octet-stream"
  });

  saveAs(fileData, "lista_compras_mr_massas.xlsx");
}

  const mapaReceitas = useMemo(() => criarMapaReceitas(receitasBase), []);

    const listaCompras = useMemo(() => {
    return calcularListaCompras(pedidos, estoque, mapaReceitas);
  }, [pedidos, estoque, mapaReceitas]);

  const pedidosFiltrados = pedidos.filter((p) =>
    `${p.produto} ${p.apresentacao}`.toLowerCase().includes(busca.toLowerCase())
  );

  const totalPedidos = pedidos.reduce((soma, item) => soma + Number(item.qtd || 0), 0);
  const totalInsumos = listaCompras.filter((i) => i.necessario > 0).length;
  const totalComprar = listaCompras.filter((i) => i.comprar > 0).length;

  return (
    <div style={styles.page}>
      <div style={styles.headerTopo}>
        <div>
          <h1 style={styles.h1}>Sistema de Compras • Mr. Massas</h1>
          <p style={styles.sub}>
            Lance os pedidos e o sistema calcula automaticamente os insumos necessários.
          </p>
          <p style={{ color: "#2563eb", fontWeight: "bold" }}>
             Supabase: {statusSupabase}
          </p>
        </div>

        <div style={styles.acoesTopo}>
          <button style={styles.btnSecundario} onClick={limparPedidos}>
            Limpar pedidos
          </button>
          <button style={styles.btnPerigo} onClick={resetarEstoque}>
            Resetar estoque
          </button>
          <button style={styles.btnSecundario} onClick={exportarExcel}>
            Exportar Excel
          </button>
        </div>
      </div>

        <div style={styles.cards}>
          <div style={styles.cardResumo}>
            <div style={styles.numero}>{totalPedidos}</div>
            <div style={styles.legenda}>itens lançados</div>
          </div>
          <div style={styles.cardResumo}>
            <div style={styles.numero}>{totalInsumos}</div>
            <div style={styles.legenda}>insumos impactados</div>
          </div>
          <div style={styles.cardResumo}>
            <div style={styles.numero}>{totalComprar}</div>
            <div style={styles.legenda}>itens para comprar</div>
          </div>
        </div>

        <div style={styles.gridPrincipal}>
          <div style={styles.box}>
            <h2 style={styles.h2}>Pedidos</h2>
            <input
              style={styles.inputBusca}
              placeholder="Buscar produto..."
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
            />

            <div style={styles.listaPedidos}>
              {pedidosFiltrados.map((pedido) => (
                <div key={pedido.chave} style={styles.itemPedido}>
                  <div>
                    <div style={styles.itemTitulo}>{pedido.produto}</div>
                    <div style={styles.itemSub}>{pedido.apresentacao}</div>
                  </div>

                  <div style={styles.controles}>
                    <button
                      style={styles.btn}
                      onClick={() =>
                        setPedidos((anterior) =>
                          anterior.map((p) =>
                            p.chave === pedido.chave
                              ? { ...p, qtd: Math.max(Number(p.qtd || 0) - 1, 0) }
                              : p
                          )
                        )
                      }
                    >
                      -
                    </button>

                    <input
                      type="number"
                      min="0"
                      value={pedido.qtd}
                      style={styles.inputQtd}
                      onChange={(e) =>
                        setPedidos((anterior) =>
                          anterior.map((p) =>
                            p.chave === pedido.chave
                              ? { ...p, qtd: Number(e.target.value || 0) }
                              : p
                          )
                        )
                      }
                    />

                    <button
                      style={styles.btn}
                      onClick={() =>
                        setPedidos((anterior) =>
                          anterior.map((p) =>
                            p.chave === pedido.chave
                              ? { ...p, qtd: Number(p.qtd || 0) + 1 }
                              : p
                          )
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.box}>
            <h2 style={styles.h2}>Lista de compras</h2>

            <div style={styles.tabelaWrap}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Insumo</th>
                    <th style={styles.th}>Necessário</th>
                    <th style={styles.th}>Estoque</th>
                    <th style={styles.th}>Comprar</th>
                  </tr>
                </thead>
                <tbody>
                  {listaCompras.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={styles.tdVazio}>
                        Lance os pedidos para gerar a compra.
                      </td>
                    </tr>
                  ) : (
                    listaCompras.map((item) => (
                      <tr key={`${item.nome}-${item.un}`}>
                        <td style={styles.td}>{item.nome}</td>
                        <td style={styles.td}>
                          {item.necessario} {item.un}
                        </td>
                        <td style={styles.td}>
                          {item.estoque} {item.un}
                        </td>
                        <td
                          style={{
                            ...styles.td,
                            color: item.comprar > 0 ? "#b91c1c" : "#15803d",
                            fontWeight: 700
                          }}
                        >
                          {item.comprar} {item.un}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div style={styles.gridSecundario}>
          <div style={styles.box}>
            <h2 style={styles.h2}>Estoque atual</h2>
            <p style={styles.sub}>
              Ajuste aqui o saldo atual para a lista de compras sair certa.
            </p>

            <div style={styles.estoqueGrid}>
              {Object.keys(estoque).map((nome) => {
                const unidade = listaCompras.find((i) => i.nome === nome)?.un || "";

                return (
                  <div key={nome} style={styles.estoqueItem}>
                    <div style={styles.itemTitulo}>{nome}</div>
                    <div style={styles.estoqueLinha}>
                      <input
                        type="number"
                        step="0.01"
                        value={estoque[nome] ?? 0}
                        style={styles.inputQtd}
                        onChange={(e) =>
                          setEstoque((anterior) => ({
                            ...anterior,
                            [nome]: Number(e.target.value || 0)
                          }))
                        }
                      />
                      <span style={styles.unBadge}>{unidade}</span>
                    </div>
                    </div>
                 );
              })}
          </div>        
        </div>
      
          <div style={styles.box}>
            <h2 style={styles.h2}>Receitas carregadas</h2>
            <div style={{ maxHeight: 420, overflowY: "auto" }}>
              {receitasBase.map((receita) => (
                <div key={receita.id} style={styles.receitaItem}>
                  <div style={styles.receitaTopo}>
                    <strong>{receita.nome}</strong>
                    <span style={styles.rendimento}>{receita.rendimento}</span>
                  </div>

                  <div style={styles.receitaIngredientes}>
                    {receita.ingredientes.map((ing, idx) => (
                      <div key={idx} style={styles.ingLinha}>
                        <span>{ing.nome}</span>
                        <span>
                          {ing.qtd} {ing.un}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
     );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#f4f6f8",
    padding: 24,
    fontFamily: "Arial, sans-serif"
  },
  container: {
    maxWidth: 1400,
    margin: "0 auto"
  },
  header: {
    marginBottom: 20
  },
  h1: {
    margin: 0,
    fontSize: 32,
    color: "#111827"
  },
  h2: {
    marginTop: 0,
    marginBottom: 12,
    fontSize: 22,
    color: "#111827"
  },
  sub: {
    color: "#6b7280",
    marginTop: 6
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
    marginBottom: 20
  },
  cardResumo: {
    background: "#fff",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  },
  numero: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827"
  },
  legenda: {
    color: "#6b7280",
    marginTop: 6
  },
  gridPrincipal: {
    display: "grid",
    gridTemplateColumns: "1.2fr 1fr",
    gap: 20,
    marginBottom: 20
  },
  gridSecundario: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 20
  },
  box: {
    background: "#fff",
    borderRadius: 18,
    padding: 20,
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)"
  },
  inputBusca: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #d1d5db",
    marginBottom: 16,
    fontSize: 16
  },
  listaPedidos: {
    display: "grid",
    gap: 12,
    maxHeight: 500,
    overflowY: "auto"
  },
  itemPedido: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: 14,
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center"
  },
  itemTitulo: {
    fontWeight: "bold",
    color: "#111827"
  },
  itemSub: {
    color: "#6b7280",
    fontSize: 14,
    marginTop: 3
  },
  controles: {
    display: "flex",
    alignItems: "center",
    gap: 8
  },
  btn: {
    width: 36,
    height: 36,
    borderRadius: 10,
    border: "1px solid #d1d5db",
    background: "#fff",
    cursor: "pointer",
    fontSize: 18
  },
  inputQtd: {
    width: 70,
    padding: 10,
    textAlign: "center",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 16
  },
  tabelaWrap: {
    maxHeight: 520,
    overflowY: "auto",
    border: "1px solid #e5e7eb",
    borderRadius: 12
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    textAlign: "left",
    padding: 12,
    background: "#f9fafb",
    borderBottom: "1px solid #e5e7eb",
    position: "sticky",
    top: 0
  },
  td: {
    padding: 12,
    borderBottom: "1px solid #f1f5f9"
  },
  tdVazio: {
    padding: 20,
    textAlign: "center",
    color: "#6b7280"
  },
  estoqueGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 12
  },
  estoqueItem: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: 12
  },
  estoqueLinha: {
    display: "flex",
    gap: 8,
    alignItems: "center",
    marginTop: 8
  },
  unBadge: {
    background: "#eef2ff",
    color: "#3730a3",
    borderRadius: 999,
    padding: "6px 10px",
    fontSize: 12,
    fontWeight: "bold"
  },
  receitaItem: {
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: 14,
    marginBottom: 12
  },
  receitaTopo: {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    marginBottom: 10
  },
  rendimento: {
    color: "#6b7280",
    fontSize: 13
  },
  receitaIngredientes: {
    display: "grid",
    gap: 6
  },
  ingLinha: {
    display: "flex",
    justifyContent: "space-between",
    background: "#f9fafb",
    borderRadius: 8,
    padding: "8px 10px",
    fontSize: 14
  },
  headerTopo: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  gap: 16,
  marginBottom: 20,
  flexWrap: "wrap"
},
acoesTopo: {
  display: "flex",
  gap: 10,
  flexWrap: "wrap"
},
btnSecundario: {
  padding: "12px 16px",
  borderRadius: 10,
  border: "1px solid #d1d5db",
  background: "#ffffff",
  cursor: "pointer",
  fontWeight: "bold"
},
btnPerigo: {
  padding: "12px 16px",
  borderRadius: 10,
  border: "1px solid #fecaca",
  background: "#fee2e2",
  color: "#991b1b",
  cursor: "pointer",
  fontWeight: "bold"
},
};