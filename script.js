// WhatsApp da Otterpet (DDI + DDD + Número)
const WHATSAPP_OTTERPET = "5555999999999";

// Catálogo de Produtos
const produtos = [
    {
        id: 1,
        nome: "Shampoo Neutro & Brilho Intenso 500ml",
        categoria: "estetica",
        categoriaLabel: "Shampoos & Perfumes",
        preco: 44.90,
        descricao: "Fórmula profissional com extrato de aloe vera para pelagem macia e fácil de escovar.",
        imagem: "https://images.unsplash.com/photo-1583947215259-38e31be8751f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        nome: "Colônia Pet Brisa Fresca 120ml",
        categoria: "estetica",
        categoriaLabel: "Shampoos & Perfumes",
        preco: 36.00,
        descricao: "Fragrância suave de longa duração sem álcool, não irrita o olfato nem a pele.",
        imagem: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        nome: "Ração Super Premium Salmão & Arroz 10kg",
        categoria: "nutricao",
        categoriaLabel: "Rações & Petiscos",
        preco: 198.00,
        descricao: "Rica em ácidos graxos essenciais que fortalecem a barreira cutânea e reduzem queda.",
        imagem: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        nome: "Snacks Naturais Desidratados Frango",
        categoria: "nutricao",
        categoriaLabel: "Rações & Petiscos",
        preco: 26.90,
        descricao: "100% peito de frango desidratado lentamente. Ideal para treino e recompensa.",
        imagem: "https://images.unsplash.com/photo-1582798358481-d199fb7347bb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        nome: "Conjunto Peitoral & Guia Turquesa",
        categoria: "acessorios",
        categoriaLabel: "Coleiras & Bandanas",
        preco: 84.90,
        descricao: "Fita acetinada super resistente com engate rápido de segurança e regulagem dupla.",
        imagem: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        nome: "Kit 3 Bandanas Estilosas Otterpet",
        categoria: "acessorios",
        categoriaLabel: "Coleiras & Bandanas",
        preco: 49.90,
        descricao: "Tecido leve em algodão com estampas exclusivas para deixar seu pet ainda mais elegante.",
        imagem: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        nome: "Mordedor Interativo Borracha Natural",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos",
        preco: 39.90,
        descricao: "Massageia a gengiva, limpa os dentes e permite rechear com pastinhas.",
        imagem: "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        nome: "Pelúcia Lontra Mascote com Apito",
        categoria: "brinquedos",
        categoriaLabel: "Brinquedos",
        preco: 45.00,
        descricao: "Costura reforçada e toque ultra macio para companhia e brincadeiras dentro de casa.",
        imagem: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=600&q=80"
    }
];

let sacola = JSON.parse(localStorage.getItem("otterpetSacola")) || [];
let categoriaAtual = "todos";
let termoBusca = "";

// Elementos DOM
const productsGrid = document.getElementById("productsGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const searchInput = document.getElementById("searchInput");
const cartBtn = document.getElementById("openCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const sendOrderBtn = document.getElementById("sendOrderBtn");
const toast = document.getElementById("toast");

// Formatar em Real (R$)
function formatarReal(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

// Renderizar Produtos
function renderizarProdutos() {
    productsGrid.innerHTML = "";

    const filtrados = produtos.filter(prod => {
        const bateCategoria = categoriaAtual === "todos" || prod.categoria === categoriaAtual;
        const bateBusca = prod.nome.toLowerCase().includes(termoBusca.toLowerCase()) ||
                          prod.descricao.toLowerCase().includes(termoBusca.toLowerCase());
        return bateCategoria && bateBusca;
    });

    if (filtrados.length === 0) {
        productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#666;">Nenhum produto encontrado com esse filtro.</p>`;
        return;
    }

    filtrados.forEach(prod => {
        const card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${prod.imagem}" alt="${prod.nome}" class="product-img">
            <div class="product-body">
                <span class="product-cat">${prod.categoriaLabel}</span>
                <h3 class="product-title">${prod.nome}</h3>
                <p class="product-desc">${prod.descricao}</p>
                <div class="product-footer">
                    <span class="product-price">${formatarReal(prod.preco)}</span>
                    <button class="add-btn" onclick="adicionarSacola(${prod.id})">
                        <i class="fas fa-cart-plus"></i> Adicionar
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// Eventos de Filtro e Busca
filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        categoriaAtual = btn.dataset.category;
        renderizarProdutos();
    });
});

searchInput.addEventListener("input", (e) => {
    termoBusca = e.target.value;
    renderizarProdutos();
});

// Adicionar à Sacola
function adicionarSacola(id) {
    const existente = sacola.find(item => item.id === id);
    if (existente) {
        existente.qtd++;
    } else {
        const prod = produtos.find(p => p.id === id);
        sacola.push({ ...prod, qtd: 1 });
    }
    salvarSacola();
    exibirToast("Item adicionado à sacola Otterpet!");
}

function alterarQtd(id, delta) {
    const item = sacola.find(i => i.id === id);
    if (!item) return;

    item.qtd += delta;
    if (item.qtd <= 0) {
        sacola = sacola.filter(i => i.id !== id);
    }
    salvarSacola();
}

function removerProduto(id) {
    sacola = sacola.filter(i => i.id !== id);
    salvarSacola();
}

function salvarSacola() {
    localStorage.setItem("otterpetSacola", JSON.stringify(sacola));
    atualizarSacolaUI();
}

function atualizarSacolaUI() {
    const totalQtd = sacola.reduce((soma, item) => soma + item.qtd, 0);
    cartCount.textContent = totalQtd;

    if (sacola.length === 0) {
        cartItems.innerHTML = `<p class="empty-msg">Sua sacola está vazia.<br>Adicione produtos da loja!</p>`;
        cartTotal.textContent = "R$ 0,00";
        return;
    }

    cartItems.innerHTML = "";
    let valorTotal = 0;

    sacola.forEach(item => {
        valorTotal += item.preco * item.qtd;
        const row = document.createElement("div");
        row.className = "cart-item";
        row.innerHTML = `
            <img src="${item.imagem}" alt="${item.nome}">
            <div class="cart-item-details">
                <h4>${item.nome}</h4>
                <span>${formatarReal(item.preco)}</span>
                <div class="qty-controls">
                    <button onclick="alterarQtd(${item.id}, -1)">-</button>
                    <span>${item.qtd}</span>
                    <button onclick="alterarQtd(${item.id}, 1)">+</button>
                </div>
            </div>
            <button class="del-btn" onclick="removerProduto(${item.id})" aria-label="Remover">
                <i class="fas fa-trash-alt"></i>
            </button>
        `;
        cartItems.appendChild(row);
    });

    cartTotal.textContent = formatarReal(valorTotal);
}

// Abrir / Fechar Gaveta do Carrinho
function abrirSacola() {
    cartDrawer.classList.add("open");
    cartOverlay.classList.add("active");
}

function fecharSacola() {
    cartDrawer.classList.remove("open");
    cartOverlay.classList.remove("active");
}

cartBtn.addEventListener("click", abrirSacola);
closeCartBtn.addEventListener("click", fecharSacola);
cartOverlay.addEventListener("click", fecharSacola);

// Enviar Pedido de Produtos via WhatsApp
sendOrderBtn.addEventListener("click", () => {
    if (sacola.length === 0) {
        alert("Sua sacola está vazia!");
        return;
    }

    const nome = document.getElementById("clientName").value.trim();
    const endereco = document.getElementById("clientAddress").value.trim();
    const pagamento = document.getElementById("clientPayment").value;

    if (!nome || !endereco) {
        alert("Por favor, informe seu nome e o endereço de entrega (ou 'Retirar na loja').");
        return;
    }

    let msg = `🐾 *PEDIDO LOJA - OTTERPET* 🐾\n\n`;
    msg += `*Cliente:* ${nome}\n`;
    msg += `*Entrega:* ${endereco}\n`;
    msg += `*Pagamento:* ${pagamento}\n\n`;
    msg += `*Produtos:*\n`;

    let total = 0;
    sacola.forEach(item => {
        const sub = item.preco * item.qtd;
        total += sub;
        msg += `• ${item.qtd}x ${item.nome} - ${formatarReal(sub)}\n`;
    });

    msg += `\n*Total: ${formatarReal(total)}*`;

    window.open(`https://wa.me/${WHATSAPP_OTTERPET}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Agendamento de Banho & Tosa
function selecionarServico(nomeServico) {
    document.getElementById("serviceSelect").value = nomeServico;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
}

document.getElementById("bookingForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const tutor = document.getElementById("tutorName").value.trim();
    const pet = document.getElementById("petName").value.trim();
    const porte = document.getElementById("petSize").value;
    const servico = document.getElementById("serviceSelect").value;
    const data = document.getElementById("bookingDate").value.split("-").reverse().join("/");
    const taxi = document.getElementById("taxiDog").checked ? "Sim" : "Não (levo até o local)";

    const msg = `✂️ *AGENDAMENTO - OTTERPET ESTÉTICA ANIMAL* 🛁\n\n` +
                `Olá! Gostaria de verificar disponibilidade:\n` +
                `• *Tutor:* ${tutor}\n` +
                `• *Pet:* ${pet}\n` +
                `• *Porte:* ${porte}\n` +
                `• *Serviço:* ${servico}\n` +
                `• *Data:* ${data}\n` +
                `• *Táxi Dog:* ${taxi}`;

    window.open(`https://wa.me/${WHATSAPP_OTTERPET}?text=${encodeURIComponent(msg)}`, "_blank");
});

// Toast Notification
function exibirToast(mensagem) {
    toast.textContent = mensagem;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}

// Menu Mobile
document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("navLinks").classList.toggle("active");
});

// Inicialização
renderizarProdutos();
atualizarSacolaUI();