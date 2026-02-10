// O carrinho agora armazenará itens com suas respectivas quantidades
let carrinho = [];

// PASSO 1: Centralizar os dados do cardápio em um array de objetos.
const menuItems = [
  // Pratos Principais
  { nome: "Carneiro na Brasa", preco: 49.90, imagem: "img/carneiro.jpg", alt: "Prato de Carneiro na Brasa", categoria: "comida" },
  { nome: "Baião Gourmet", preco: 39.90, imagem: "img/baiao.jpg", alt: "Prato de Baião Gourmet", categoria: "comida" },
  { nome: "Buchada de bode Artesanal", preco: 59.90, imagem: "img/buchada-de-bode-.jpg", alt: "Prato de Buchada de Bode", categoria: "comida" },
  { nome: "Camarão Pitú na Moranga", preco: 120.00, imagem: "img/camarão-moranga.jpg", alt: "Prato de Camarão na Moranga", categoria: "comida" },
  { nome: "Cuscuz Gourmet", preco: 29.90, imagem: "img/cuscuz gourmet.jpg", alt: "Prato de Cuscuz Gourmet", categoria: "comida" },
  { nome: "Polenta com Charque", preco: 39.90, imagem: "img/polenta.jpeg", alt: "Prato de Polenta com Charque", categoria: "comida" },
  { nome: "Escondidinho de Carne Seca", preco: 69.90, imagem: "img/escondidinho-de-carne-seca.jpg", alt: "Prato de Escondidinho de Carne Seca", categoria: "comida" },
  { nome: "Feijoada Caseira Completa", preco: 110.00, imagem: "img/feijoada.jpg", alt: "Prato de Feijoada Completa", categoria: "comida" },
  { nome: "Filé de Carne de Sol com Purê de Macaxeira", preco: 49.90, imagem: "img/Filé-purê.jpg", alt: "Prato de Filé de Carne de Sol", categoria: "comida" },
  { nome: "Galinhada Tradicional", preco: 99.90, imagem: "img/galinhada.jpg", alt: "Prato de Galinhada", categoria: "comida" },
  { nome: "Moqueca de Frutos do Mar", preco: 120.00, imagem: "img/moqueca.jpg", alt: "Prato de Moqueca", categoria: "comida" },
  { nome: "Arroz de Capote", preco: 99.90, imagem: "img/arroz-capote.jpg", alt: "Prato de Arroz de Capote", categoria: "comida" },
  // Sobremesas
  { nome: "Bolo de Abacaxi com Chantilly de Coco", preco: 10.90, imagem: "img/bolo-abacaxi.jpg", alt: "Fatia de Bolo de Abacaxi", categoria: "sobremesa" },
  { nome: "Bolo de Chocolate com Baba de Moça", preco: 10.90, imagem: "img/bolo-choco.jpg", alt: "Fatia de Bolo de Chocolate", categoria: "sobremesa" },
  { nome: "Bolo de Rolo com Sorvete de Milho", preco: 19.90, imagem: "img/Bolo_de_rolo_servido_com_sorvete.jpg", alt: "Bolo de Rolo com Sorvete", categoria: "sobremesa" },
  { nome: "Mingau Maranhense", preco: 15.90, imagem: "img/mingau.jpg", alt: "Tigela de Mingau Maranhense", categoria: "sobremesa" },
  { nome: "Panqueca com Doce de Leite e Sorvete de Baunilha", preco: 19.90, imagem: "img/panqueca-docedeleite-baunilha.jpg", alt: "Panqueca com Doce de Leite", categoria: "sobremesa" },
  { nome: "Pudim Tradicional", preco: 10.90, imagem: "img/pudim.jpg", alt: "Fatia de Pudim", categoria: "sobremesa" },
  { nome: "Sorvete de Tapioca com Frutas Vermelhas", preco: 15.90, imagem: "img/sorvete-tapioca-frutas-vermelhas.jpg", alt: "Sorvete de Tapioca", categoria: "sobremesa" },
  { nome: "Cartola Tradicional", preco: 19.90, imagem: "img/cartola.jpg", alt: "Sobremesa Cartola", categoria: "sobremesa" },
  // Bebidas
  { nome: "Coca-Cola 2 Litros", preco: 14.90, imagem: "img/Coca-2L.jpg", alt: "Garrafa de Coca-Cola 2L", categoria: "bebida" },
  { nome: "Coca-Cola Lata", preco: 5.90, imagem: "img/coca-lata.jpg", alt: "Lata de Coca-Cola", categoria: "bebida" },
  { nome: "Guaraná 2 Litros", preco: 14.90, imagem: "img/guarana-2L.jpg", alt: "Garrafa de Guaraná 2L", categoria: "bebida" },
  { nome: "Guaraná Lata", preco: 5.90, imagem: "img/guarana-lata.jpg", alt: "Lata de Guaraná", categoria: "bebida" },
  { nome: "São Geraldo 2 Litros", preco: 14.90, imagem: "img/sao-geraldo-2L-removebg-preview.png", alt: "Garrafa de São Geraldo 2L", categoria: "bebida" },
  { nome: "São Geraldo Lata", preco: 5.90, imagem: "img/sao-geraldo-lata.jpg", alt: "Lata de São Geraldo", categoria: "bebida" },
  { nome: "Guaraná Jesus 2 Litros", preco: 14.90, imagem: "img/guarana-jesus-garrafa.jpg", alt: "Garrafa de Guaraná Jesus 2L", categoria: "bebida" },
  { nome: "Guaraná Jesus Lata", preco: 5.90, imagem: "img/guarana-jesus-lata.jpg", alt: "Lata de Guaraná Jesus", categoria: "bebida" },
  { nome: "Cajuína Natural 450ml", preco: 9.90, imagem: "img/cajuina.jpg", alt: "Garrafa de Cajuína", categoria: "bebida" },
  { nome: "Suco de Acerola 1 Litro", preco: 19.90, imagem: "img/acerola.jpeg", alt: "Jarra de Suco de Acerola", categoria: "bebida" },
  { nome: "Suco de Maracujá 1 Litro", preco: 19.90, imagem: "img/maracuja.jpg", alt: "Jarra de Suco de Maracujá", categoria: "bebida" },
  { nome: "Suco de Laranja 1 Litro", preco: 19.90, imagem: "img/laranja.jpg", alt: "Jarra de Suco de Laranja", categoria: "bebida" },
];

// PASSO 2: Função para renderizar (desenhar) os itens do cardápio na tela.
function renderizarCardapio(itens) {
  const cardapioGrid = document.querySelector(".cardapio-grid");
  if (!cardapioGrid) return; // Encerra se o elemento não for encontrado

  cardapioGrid.innerHTML = ""; // Limpa o conteúdo existente para evitar duplicação

  itens.forEach(item => {
    // Cria o HTML de cada card
    const cardHTML = `
      <div class="item-cardapio" data-categoria="${item.categoria}">
        <img src="${item.imagem}" alt="${item.alt}" />
        <h3>${item.nome}</h3>
        <p>R$ ${item.preco.toFixed(2).replace('.', ',')}</p>
        <button class="btn-add" data-nome="${item.nome}" data-preco="${item.preco}">Adicionar</button>
      </div>
    `;
    // Adiciona o card gerado ao grid do cardápio
    cardapioGrid.insertAdjacentHTML('beforeend', cardHTML);
  });
}

// REESCRITO: Adiciona um item ao carrinho ou incrementa sua quantidade
function adicionarAoCarrinho(nome, preco) {
  const itemExistente = carrinho.find(item => item.nome === nome);

  if (itemExistente) {
    // Se o item já existe, apenas aumenta a quantidade
    itemExistente.quantidade++;
  } else {
    // Se for um item novo, adiciona ao carrinho com quantidade 1
    carrinho.push({ nome, preco, quantidade: 1 });
  }

  atualizarCarrinho();
}

// NOVO: Função para aumentar a quantidade de um item no carrinho
function aumentarQuantidade(nome) {
  const item = carrinho.find(item => item.nome === nome);
  if (item) {
    item.quantidade++;
    atualizarCarrinho();
  }
}

// NOVO: Função para diminuir a quantidade de um item no carrinho
function diminuirQuantidade(nome) {
  const item = carrinho.find(item => item.nome === nome);
  if (item) {
    item.quantidade--;
    if (item.quantidade === 0) {
      // Remove o item do carrinho se a quantidade chegar a zero
      carrinho = carrinho.filter(i => i.nome !== nome);
    }
    atualizarCarrinho();
  }
}

// REESCRITO: Atualiza a exibição do carrinho com os novos controles
function atualizarCarrinho() {
  const lista = document.getElementById("lista-carrinho");
  const totalEl = document.getElementById("total");
  const qtdItensEl = document.getElementById("quantidade-itens");

  lista.innerHTML = "";
  let total = 0;
  let totalItens = 0;

  carrinho.forEach(item => {
    const subtotal = item.preco * item.quantidade;
    total += subtotal;
    totalItens += item.quantidade;

    const li = document.createElement("li");
    li.classList.add('item-carrinho'); // Adiciona uma classe para melhor estilização
    li.innerHTML = `
      <div class="item-info">
        <span>${item.nome}</span>
        <span>R$ ${subtotal.toFixed(2).replace('.', ',')}</span>
      </div>
      <div class="item-controles">
        <button class="btn-diminuir" data-nome="${item.nome}">-</button>
        <span class="quantidade">${item.quantidade}</span>
        <button class="btn-aumentar" data-nome="${item.nome}">+</button>
      </div>
    `;
    lista.appendChild(li);
  });

  totalEl.textContent = total.toFixed(2).replace('.', ',');
  qtdItensEl.textContent = totalItens;
}


// === LÓGICA DO MODAL E PEDIDO VIA WHATSAPP ===
document.addEventListener("DOMContentLoaded", () => {

    // PASSO 3: Chamar a função para renderizar o cardápio assim que a página carregar.
    renderizarCardapio(menuItems);


    // Delegação de evento para os botões "Adicionar" no grid do cardápio
    document.querySelector('.cardapio-grid').addEventListener('click', (e) => {
        if (e.target && e.target.classList.contains('btn-add')) {
            const nome = e.target.dataset.nome;
            const preco = parseFloat(e.target.dataset.preco);
            adicionarAoCarrinho(nome, preco);
        }
    });

    // Delegação de evento para os controles de quantidade no carrinho
    document.getElementById('lista-carrinho').addEventListener('click', (e) => {
        const target = e.target;
        if (target) {
            const nome = target.dataset.nome;
            if (target.classList.contains('btn-aumentar')) {
                aumentarQuantidade(nome);
            } else if (target.classList.contains('btn-diminuir')) {
                diminuirQuantidade(nome);
            }
        }
    });
    
    // Referências aos botões e ao modal
    const btnFinalizar = document.getElementById("finalizar");
    const modalFinalizacao = document.getElementById("modal-finalizacao");
    const btnConfirmar = document.getElementById("confirmar-pedido");
    const btnCancelar = document.getElementById("cancelar-pedido");
    const inputEndereco = document.getElementById("endereco");
    const campoTroco = document.getElementById("campo-troco");
    const inputValorPago = document.getElementById("valor-pago");
    
    // Esconder/mostrar o campo de endereço com base na opção de entrega
    const radiosEntrega = document.querySelectorAll('input[name="entrega"]');
    radiosEntrega.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'Retirada') {
                inputEndereco.style.display = 'none';
            } else {
                inputEndereco.style.display = 'block';
            }
        });
    });

    // Mostrar campo de troco apenas para "Dinheiro"
    const radiosPagamento = document.querySelectorAll('input[name="pagamento"]');
    radiosPagamento.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'Dinheiro') {
                campoTroco.style.display = 'block';
            } else {
                campoTroco.style.display = 'none';
            }
        });
    });

    // Evento para abrir o modal
    btnFinalizar.addEventListener("click", () => {
        if (carrinho.length === 0) {
            alert("O carrinho está vazio!");
            return;
        }
        modalFinalizacao.style.display = "flex";
    });

    // Evento para confirmar o pedido e enviar via WhatsApp
    btnConfirmar.addEventListener("click", () => {
        const entregaOuRetirada = document.querySelector('input[name="entrega"]:checked').value;
        const endereco = entregaOuRetirada === "Entrega" ? inputEndereco.value : "Retirada no local";
        const pagamento = document.querySelector('input[name="pagamento"]:checked').value;

        const totalPedido = carrinho.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

        // Monta a mensagem para o WhatsApp com quebras de linha (`\n`)
        let mensagem = `*NOVO PEDIDO* 🍔\n\n`; 
        carrinho.forEach((item) => {
            // Inclui a quantidade na mensagem
            mensagem += `*${item.quantidade}x* ${item.nome} - R$ ${item.preco.toFixed(2)}\n`;
        });

        mensagem += `\n-------------------------------\n`;
        mensagem += `*TOTAL DO PEDIDO:* R$ ${totalPedido.toFixed(2)}\n\n`;
        mensagem += `*DETALHES DA ENTREGA:*\n`;
        mensagem += `*Opção:* ${entregaOuRetirada}\n`;
        
        if (entregaOuRetirada === "Entrega") {
            if (!endereco) {
                alert("Por favor, digite seu endereço.");
                return;
            }
            mensagem += `*Endereço:* ${endereco}\n`;
        }
        
        mensagem += `*Forma de Pagamento:* ${pagamento}\n`;

        // Adiciona a informação do troco se o pagamento for em dinheiro
        if (pagamento === 'Dinheiro') {
            const valorPago = parseFloat(inputValorPago.value.replace(',', '.')) || 0;
            if (valorPago > 0 && valorPago < totalPedido) {
                alert("Por favor, digite um valor válido para o troco.");
                return;
            }
            const troco = valorPago - totalPedido;
            mensagem += `*Valor pago:* R$ ${valorPago.toFixed(2)}\n`;
            mensagem += `*Troco para:* R$ ${troco.toFixed(2)}\n`;
        }

        const telefone = "5599999999999"; // Substitua pelo seu número
        
        // Usa a função encodeURIComponent() para converter toda a mensagem
        const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

        window.open(url, "_blank");
        modalFinalizacao.style.display = "none";
        
        // Limpar o carrinho e atualizar a visualização
        carrinho = [];
        atualizarCarrinho();
    });

    // Evento para cancelar o pedido e fechar o modal
    btnCancelar.addEventListener("click", () => {
        modalFinalizacao.style.display = "none";
    });
});

// === FILTRO E PESQUISA ===
document.addEventListener("DOMContentLoaded", () => {
    const linksFiltro = {
        todos: document.getElementById('filtro-todos'), // Adicionar se quiser um botão "Todos"
        comida: document.getElementById('filtro-comida'),
        sobremesa: document.getElementById('filtro-sobremesa'),
        bebida: document.getElementById('filtro-bebida') 
    };

    function atualizarAtivo(chaveAtiva) {
        for (const chave in linksFiltro) {
            if (linksFiltro[chave]) {
                if (chave === chaveAtiva) {
                    linksFiltro[chave].classList.add('ativo');
                } else {
                    linksFiltro[chave].classList.remove('ativo');
                }
            }
        }
    }

    function filtrarItens(categoria) {
        const itens = document.querySelectorAll('.item-cardapio');
        itens.forEach(item => {
            if (categoria === 'todos' || item.dataset.categoria === categoria) {
                item.style.display = 'flex'; // Usar flex para manter o layout do card
            } else {
                item.style.display = 'none';
            }
        });
    }

    if (linksFiltro.comida) {
        linksFiltro.comida.addEventListener('click', e => {
            e.preventDefault();
            filtrarItens('comida');
            atualizarAtivo('comida');
        });
    }

    if (linksFiltro.sobremesa) {
        linksFiltro.sobremesa.addEventListener('click', e => {
            e.preventDefault();
            filtrarItens('sobremesa');
            atualizarAtivo('sobremesa');
        });
    }

    if (linksFiltro.bebida) {
        linksFiltro.bebida.addEventListener('click', e => {
            e.preventDefault();
            filtrarItens('bebida');
            atualizarAtivo('bebida');
        });
    }

    filtrarItens('comida');
    atualizarAtivo('comida');

    document.getElementById('pesquisa').addEventListener('input', function () {
        const termo = this.value.toLowerCase();
        const itens = document.querySelectorAll('.item-cardapio');

        itens.forEach(item => {
            const nome = item.querySelector('h3').textContent.toLowerCase();
            item.style.display = nome.includes(termo) ? 'flex' : 'none';
        });
    });
});

// === NEWSLETTER ===
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        newsletterMessage.textContent = `Obrigado por assinar, ${newsletterEmail.value}!`;
        newsletterEmail.value = "";
    });
}
