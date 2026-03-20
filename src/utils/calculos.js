export function arredondar(valor) {
  return Math.round((valor + Number.EPSILON) * 1000) / 1000;
}

export function gerarPedidosIniciais(receitasBase) {
  return receitasBase.flatMap((receita) =>
    receita.apresentacoes.map((ap) => ({
      chave: `${receita.id}-${ap.nome}`,
      receitaId: receita.id,
      produto: receita.nome,
      apresentacao: ap.nome,
      fator: ap.fator,
      qtd: 0
    }))
  );
}

export function criarMapaReceitas(receitasBase) {
  const mapa = {};
  receitasBase.forEach((receita) => {
    mapa[receita.id] = receita;
  });
  return mapa;
}

export function calcularListaCompras(pedidos, estoque, mapaReceitas) {
  const acumulado = {};

  pedidos.forEach((pedido) => {
    if (!pedido.qtd || pedido.qtd <= 0) return;

    const receita = mapaReceitas[pedido.receitaId];
    if (!receita) return;

    const multiplicador = pedido.qtd * pedido.fator;

    receita.ingredientes.forEach((ing) => {
      const chave = `${ing.nome}__${ing.un}`;

      if (!acumulado[chave]) {
        acumulado[chave] = {
          nome: ing.nome,
          un: ing.un,
          necessario: 0
        };
      }

      acumulado[chave].necessario += ing.qtd * multiplicador;
    });
  });

  return Object.values(acumulado)
    .map((item) => {
      const estoqueAtual = Number(estoque[item.nome] || 0);
      const comprar = Math.max(item.necessario - estoqueAtual, 0);

      return {
        ...item,
        necessario: arredondar(item.necessario),
        estoque: arredondar(estoqueAtual),
        comprar: arredondar(comprar)
      };
    })
    .sort((a, b) => b.comprar - a.comprar || a.nome.localeCompare(b.nome));
}