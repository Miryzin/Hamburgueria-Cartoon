
const SALVAR_NO_NAVEGADOR = true;

// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Hambúrguer Mordecai & Rigby",
        descricao: "Dois discos de carne, cheddar duplo e bacon, porque os dois nunca fazem nada sozinhos.",
        preco: 25.90,
        imagem: "https://fashionistando.uai.com.br/wp-content/uploads/sites/11/2018/05/belo-horizonte-burger-fest-the-taste-burger-the-taste-melted10.jpg",
    },
    {
        id: 2,
        nome: "Fininho do Coragem",
        descricao: "Smash fininho e crocante, com queijo derretido e cebola caramelizada. 'O que é que você faz com o pão?'",
        preco: 19.90,
        imagem: "https://pastelitoscaruaru.s3.us-east-2.amazonaws.com/product/560212503.jpg",
    },
    {
        id: 3,
        nome: "Dexter, o Pequeno Gênio",
        descricao: "Montagem científica: carne, queijo, cebola roxa e molho secreto num pão de laboratório.",
        preco: 21.90,
        imagem: "https://recipes-specialingredientseurope.b-cdn.net/wp-content/uploads/2023/04/black_burger_buns_activated_charcoal.jpg",
    },
    {
        id: 4,
        nome: "Mandíbula do Samurai Jack",
        descricao: "Costela desfiada com molho barbecue defumado, do tipo que exige silêncio e foco.",
        preco: 24.90,
        imagem: "https://ogimg.infoglobo.com.br/in/22318020-42b-a9d/FT1086A/HOB_Costela-BBQ_Credito-Ezio-Philot-e-Vinicius-Oliveira-1.jpg",
    },
    {
        id: 5,
        nome: "Pernalonga... quer dizer, do Coelho",
        descricao: "Se quiser puxar pro lado Looney, um burger de cenoura e cream cheese",
        preco: 17.90,
        imagem: "https://i.metroimg.com/UNhRtcV_Fj9viC2BltZXKoZ4kz60WIgIU96h5MPDLQ8/rs:fill:1200:1200:1/g:no/q:85/f:webp/plain/https://images.metroimg.com/2024/05/07142035/hamburguer-de-cenoura-.jpg",
    },
    {
        id: 6,
        nome: "Shake Scooby Snack",
        descricao: "Aveia, canela e caramelo, com um biscoito de cachorro em cima. Cremoso e reconfortante, do jeito que o Salsicha pediria.",
        preco: 13.00,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8AMZC6poFjAKZla9fX6-DvsGHft8HWghaCiyhgIT1HoxG3Gl0oPONfqI&s=10",
    },
    {
        id: 7,
        nome: "Tom e Jerry — Shake Perseguição",
        descricao: "Duas camadas que não se misturam: chocolate embaixo, morango em cima, com uma linha de calda dividindo. Mexer é a graça.",
        preco: 13.00,
        imagem: "https://cloudfront-us-east-1.images.arcpublishing.com/estadao/NU4WMTEVNZDBDMU3AOBTYYP5YA.jpeg",
    },
    {
        id: 8,
        nome: "Os Flintstones — Shake Bedrock",
        descricao: "Baunilha com pedaços de biscoito esmagado, tipo pedra britada.",
        preco: 13.00,
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQY46xrnQotWDalSUM2RAn2vU2L6fTeHnc7TQFm4MzsbXhP-Iyi-sY1rKw&s=10",
    },
];

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-image");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-cafe h-100" onclick="abrirModal(${produto.id})">
                

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.descricao}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text text-muted small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

// FINALIZAR PEDIDO
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    alert("Pedido realizado com sucesso!");

    carrinho = [];
    atualizarCarrinho();
});

// SALVAR CARRINHO NO NAVEGADOR
function salvarCarrinho() {
    if (SALVAR_NO_NAVEGADOR) {
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
    }
}

// CARREGAR CARRINHO SALVO
function carregarCarrinho() {
    if (SALVAR_NO_NAVEGADOR) {
        try {
            const dados = localStorage.getItem("carrinho");

            if (dados) {
                carrinho = JSON.parse(dados);
            }

        } catch (erro) {
            console.error("Erro ao carregar o carrinho:", erro);
            carrinho = [];
        }

        avisoStorage.textContent = "Salvando no navegador";

    } else {
        avisoStorage.textContent = "Sem salvar: o carrinho some ao recarregar";
    }
}

carregarCarrinho();
renderizarProdutos();
renderizarCarrinho();