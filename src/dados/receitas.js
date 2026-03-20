export const receitasBase = [
  {
    id: "mamamia",
    nome: "Mamamia",
    rendimento: "1 receita = 17 rolos",
    apresentacoes: [{ nome: "Rolos", fator: 1 / 17 }],
    ingredientes: [
      { nome: "Presunto", qtd: 2, un: "kg" },
      { nome: "Calabresa", qtd: 0.6, un: "kg" },
      { nome: "Bacon", qtd: 0.2, un: "kg" },
      { nome: "Cebola", qtd: 0.4, un: "kg" },
      { nome: "Catupiry", qtd: 0.4, un: "kg" },
      { nome: "Molho vermelho", qtd: 7.5, un: "kg" }
    ]
  },
  {
    id: "quibe",
    nome: "Quibe",
    rendimento: "1 receita = 18 kg",
    apresentacoes: [{ nome: "KG", fator: 1 / 18 }],
    ingredientes: [
      { nome: "Carne moída", qtd: 4.5, un: "kg" },
      { nome: "Bacon", qtd: 1.5, un: "kg" },
      { nome: "Trigo para quibe", qtd: 2, un: "kg" },
      { nome: "Maionese", qtd: 1.3, un: "kg" },
      { nome: "Cebola", qtd: 1.2, un: "kg" },
      { nome: "Tomate", qtd: 2.5, un: "kg" },
      { nome: "Cheiro verde", qtd: 6, un: "maços" },
      { nome: "Caldo de carne", qtd: 0.19, un: "kg" },
      { nome: "Alho", qtd: 0.04, un: "kg" },
      { nome: "Pimenta síria", qtd: 0.06, un: "kg" },
      { nome: "Tempero sírio", qtd: 0.03, un: "kg" },
      { nome: "Hortelã", qtd: 1, un: "maços" }
    ]
  },
  {
    id: "sorrentino",
    nome: "Sorrentino",
    rendimento: "1 receita = 28 (600g) / 57 (400g) / 40 (1kg)",
    apresentacoes: [
      { nome: "600g", fator: 1 / 28 },
      { nome: "400g", fator: 1 / 57 },
      { nome: "1kg", fator: 1 / 40 }
    ],
    ingredientes: [
      { nome: "Tomate cereja", qtd: 0.6, un: "kg" },
      { nome: "Búfala", qtd: 2.5, un: "kg" },
      { nome: "Molho pesto", qtd: 0.53, un: "kg" },
      { nome: "Mussarela recheio", qtd: 0.88, un: "kg" },
      { nome: "Molho branco", qtd: 6, un: "kg" }
    ]
  },
  {
    id: "escondidinho",
    nome: "Escondidinho",
    rendimento: "1 receita = 44 unidades",
    apresentacoes: [{ nome: "Unidade", fator: 1 / 44 }],
    ingredientes: [
      { nome: "Mandioca", qtd: 12, un: "kg" },
      { nome: "Carne seca", qtd: 4.6, un: "kg" },
      { nome: "Catupiry", qtd: 2.3, un: "kg" },
      { nome: "Nata", qtd: 2.3, un: "kg" }
    ]
  },
  {
    id: "gnocchi-batata",
    nome: "Gnocchi de Batata",
    rendimento: "1 receita = 7 kg",
    apresentacoes: [
      { nome: "400g", fator: 0.4 / 7 },
      { nome: "1kg", fator: 1 / 7 }
    ],
    ingredientes: [
      { nome: "Batata rosa", qtd: 5.2, un: "kg" },
      { nome: "Queijo parmesão", qtd: 0.3, un: "kg" },
      { nome: "Semolina", qtd: 1.5, un: "kg" },
      { nome: "Sal", qtd: 0.05, un: "kg" },
      { nome: "Gemas", qtd: 5, un: "und" }
    ]
  }
];