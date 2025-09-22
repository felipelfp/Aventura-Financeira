const produtosIniciais = [
    { nome: 'Guarda-Roupa Casal Luiza', valor: 1200, conquistado: false },
    { nome: 'Air Fryer Mondial Forno Oven', valor: 600, conquistado: false },
    { nome: 'Sanduicheira Britânia BGR25B', valor: 200, conquistado: false },
    { nome: 'Cadeira Gamer Belmóveis', valor: 700, conquistado: false },
    { nome: 'Cadeira Gamer Belmóveis', valor: 700, conquistado: false },
    { nome: 'Fogão Cooktop Portátil Elétrico', valor: 200, conquistado: false },
    { nome: 'Smart TV 65" LG', valor: 4000, conquistado: false },
    { nome: 'Cortina Voil c/ Forro (6 unidades)', valor: 200 * 6, conquistado: false },
    { nome: 'Penteadeira Ditália', valor: 900, conquistado: false },
    { nome: 'Secadora de Roupas Fischer', valor: 500, conquistado: false },
    { nome: 'Mesa de Escritório Anah', valor: 500, conquistado: false },
    { nome: 'Sofá Cama Retrátil E Reclinável', valor: 2500, conquistado: false },
    { nome: 'Conjunto Cama Box c/ Molas', valor: 1500, conquistado: false },
    { nome: 'Cabeceira Box Casal com Led', valor: 900, conquistado: false },
    { nome: 'Smartphone Motorola Moto G05', valor: 1500, conquistado: false },
    { nome: 'Panela de Arroz Elétrica Mondial', valor: 200, conquistado: false },
    { nome: 'Panela de Pressão Elétrica Digital Mondial', valor: 500, conquistado: false },
    { nome: 'Panela elétrica de arroz Oster', valor: 200, conquistado: false },
    { nome: 'Panela de Pressão Elétrica Britânia', valor: 500, conquistado: false },
    { nome: 'Panela Elétrica PE-28 Redonda Mondial', valor: 200, conquistado: false },
    { nome: 'Panela Elétrica Mangiare Agratto', valor: 200, conquistado: false },
    { nome: 'Pipoqueira Elétrica Popflix Mondial', valor: 250, conquistado: false },
    { nome: 'Panela Multifuncional Micro Pressão', valor: 200, conquistado: false },
    { nome: 'Monitor Gamer Curvo PCFort (2 unidades)', valor: 800 * 2, conquistado: false },
    { nome: 'Impressora Multifuncional HP', valor: 900, conquistado: false },
    { nome: 'Cafeteira Nescafé Dolce Gusto', valor: 500, conquistado: false },
    { nome: 'Suporte dois monitores', valor: 500, conquistado: false },
    { nome: 'Secador Taiff Style', valor: 200, conquistado: false },
    { nome: 'Régua Cabo Hub USB', valor: 150, conquistado: false },
    { nome: 'Conjunto Sala de Jantar', valor: 700, conquistado: false },
    { nome: 'Notebook Dell Inspiron', valor: 4000, conquistado: false },
    { nome: 'Grill Mondial G-03-RC', valor: 300, conquistado: false },
    { nome: 'Sanduicheira/Grill Britânia Press', valor: 200, conquistado: false },
    { nome: 'Panela Elet P/Fondue Oster', valor: 400, conquistado: false },
    { nome: 'Fritadeira Elétrica Air Fry Britânia', valor: 500, conquistado: false },
    { nome: 'PlayStation 5 Slim', valor: 4000, conquistado: false },
    { nome: 'PC Gamer Skill Aquarium', valor: 2500, conquistado: false },
    { nome: 'Sapateira Madesa Isis', valor: 600, conquistado: false },
    { nome: 'iPhone', valor: 3000, conquistado: false }
];

const valorGuardadoEl = document.getElementById('valor-guardado');
const valorGuardadoHeroEl = document.getElementById('valor-guardado-hero');
const valorTransacaoInput = document.getElementById('valor-transacao');
const btnAdicionar = document.getElementById('btn-adicionar');
const btnRetirar = document.getElementById('btn-retirar');
const historicoTransacoesEl = document.getElementById('historico-transacoes');
const listaProdutosEl = document.getElementById('lista-produtos');
const metaInicialEl = document.getElementById('meta-inicial');
const metaRestanteEl = document.getElementById('meta-restante');
const metaInicialPoupancaEl = document.getElementById('meta-inicial-poupanca');
const metaRestantePoupancaEl = document.getElementById('meta-restante-poupanca');
const metaTotalHeroEl = document.getElementById('meta-total-hero');
const metaRestanteHeroEl = document.getElementById('meta-restante-hero');
const progressFillEl = document.getElementById('progress-fill');
const progressPercentageEl = document.getElementById('progress-percentage');
const tabPoupanca = document.getElementById('tab-poupanca');
const tabConquistas = document.getElementById('tab-conquistas');
const secaoPoupanca = document.getElementById('secao-poupanca');
const secaoConquistas = document.getElementById('secao-conquistas');

const filtroTodos = document.getElementById('filtro-todos');
const filtroPendentes = document.getElementById('filtro-pendentes');
const filtroConquistados = document.getElementById('filtro-conquistados');

let estado = {
    valorGuardado: 0,
    historico: [],
    produtos: produtosIniciais,
    filtroAtivo: 'todos'
};

const carregarEstado = () => {
    const estadoSalvo = localStorage.getItem('estadoApp');
    if (estadoSalvo) {
        estado = JSON.parse(estadoSalvo);
        if (estado.produtos.length < produtosIniciais.length) {
            const produtosExistentes = estado.produtos.map(p => p.nome);
            const novosProdutos = produtosIniciais.filter(p => !produtosExistentes.includes(p.nome));
            estado.produtos = [...estado.produtos, ...novosProdutos];
        }
    }
};

const salvarEstado = () => {
    localStorage.setItem('estadoApp', JSON.stringify(estado));
};

const formatarMoeda = (valor) => `R$ ${valor.toFixed(2).replace('.', ',')}`;

const calcularMetas = () => {
    const valorInicial = estado.produtos.reduce((soma, item) => soma + item.valor, 0);
    const valorRestante = estado.produtos.filter(item => !item.conquistado)
                                         .reduce((soma, item) => soma + item.valor, 0);
    const progresso = valorInicial > 0 ? ((valorInicial - valorRestante) / valorInicial) * 100 : 0;
    return { valorInicial, valorRestante, progresso };
};

const atualizarProgresso = () => {
    const metas = calcularMetas();
    const progressoReal = Math.min(100, (estado.valorGuardado / metas.valorInicial) * 100);
    
    progressFillEl.style.width = `${progressoReal}%`;
    progressPercentageEl.textContent = `${Math.round(progressoReal)}%`;
    
    if (progressoReal >= 100) {
        progressFillEl.style.background = 'linear-gradient(90deg, #4CAF50, #45a049)';
        progressPercentageEl.style.color = '#4CAF50';
    } else {
        progressFillEl.style.background = 'linear-gradient(90deg, #FFD700, #FFA500)';
        progressPercentageEl.style.color = '#fff';
    }
};

const filtrarProdutos = (filtro) => {
    estado.filtroAtivo = filtro;
    
    document.querySelectorAll('.filtro-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`filtro-${filtro}`).classList.add('active');
    
    renderizarProdutos();
    salvarEstado();
};

const renderizarProdutos = () => {
    listaProdutosEl.innerHTML = '';
    
    let produtosFiltrados = estado.produtos;
    
    switch (estado.filtroAtivo) {
        case 'pendentes':
            produtosFiltrados = estado.produtos.filter(produto => !produto.conquistado);
            break;
        case 'conquistados':
            produtosFiltrados = estado.produtos.filter(produto => produto.conquistado);
            break;
        default:
            produtosFiltrados = estado.produtos;
    }
    
    produtosFiltrados.forEach((produto, index) => {
        const indexOriginal = estado.produtos.findIndex(p => p === produto);
        
        const div = document.createElement('div');
        div.classList.add('item-produto');
        if (produto.conquistado) {
            div.classList.add('conquistado');
        }

        const infoDiv = document.createElement('div');
        infoDiv.classList.add('info-item');
        
        const nomeItem = document.createElement('h3');
        nomeItem.textContent = produto.nome;
        
        const valorItem = document.createElement('p');
        valorItem.classList.add('valor-item');
        valorItem.textContent = formatarMoeda(produto.valor);

        infoDiv.appendChild(nomeItem);
        infoDiv.appendChild(valorItem);

        const btnConquistar = document.createElement('button');
        btnConquistar.classList.add('btn-conquistar');
        if (produto.conquistado) {
            btnConquistar.classList.add('conquistado');
        }
        btnConquistar.dataset.index = indexOriginal;

        btnConquistar.addEventListener('click', () => {
            estado.produtos[indexOriginal].conquistado = !estado.produtos[indexOriginal].conquistado;
            
            if (navigator.vibrate && estado.produtos[indexOriginal].conquistado) {
                navigator.vibrate(200);
            }
            
            salvarEstado();
            renderizarTudo();
        });

        div.appendChild(infoDiv);
        div.appendChild(btnConquistar);
        listaProdutosEl.appendChild(div);
        
        setTimeout(() => {
            div.style.opacity = '1';
            div.style.transform = 'translateY(0)';
        }, index * 50);
    });
};

const renderizarTudo = () => {
    valorGuardadoEl.textContent = formatarMoeda(estado.valorGuardado);
    valorGuardadoHeroEl.textContent = formatarMoeda(estado.valorGuardado);

    historicoTransacoesEl.innerHTML = '';
    if (estado.historico.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Nenhuma transação ainda. Comece sua jornada!';
        li.style.opacity = '0.6';
        li.style.fontStyle = 'italic';
        li.style.borderLeft = '4px solid #888';
        historicoTransacoesEl.appendChild(li);
    } else {
        estado.historico.slice(-10).reverse().forEach((transacao, index) => {
            const li = document.createElement('li');
            li.classList.add(transacao.tipo);
            const data = new Date(transacao.data).toLocaleDateString('pt-BR');
            const hora = new Date(transacao.data).toLocaleTimeString('pt-BR', { 
                hour: '2-digit', 
                minute: '2-digit' 
            });
            li.innerHTML = `
                <strong>${data} ${hora}</strong><br>
                ${transacao.tipo === 'deposito' ? '💰 Depósito' : '💸 Retirada'}: ${formatarMoeda(transacao.valor)}
            `;
            
            li.style.opacity = '0';
            li.style.transform = 'translateX(-20px)';
            historicoTransacoesEl.appendChild(li);
            
            setTimeout(() => {
                li.style.opacity = '1';
                li.style.transform = 'translateX(0)';
            }, index * 100);
        });
    }

    renderizarProdutos();

    const metas = calcularMetas();
    metaInicialEl.textContent = formatarMoeda(metas.valorInicial);
    metaRestanteEl.textContent = formatarMoeda(metas.valorRestante);
    metaInicialPoupancaEl.textContent = formatarMoeda(metas.valorInicial);
    metaRestantePoupancaEl.textContent = formatarMoeda(metas.valorRestante);
    metaTotalHeroEl.textContent = formatarMoeda(metas.valorInicial);
    metaRestanteHeroEl.textContent = formatarMoeda(metas.valorRestante);
    
    atualizarProgresso();
    
    salvarEstado();
};

const adicionarValor = () => {
    const valor = parseFloat(valorTransacaoInput.value);
    if (isNaN(valor) || valor <= 0) {
        mostrarNotificacao("Por favor, digite um valor válido.", "erro");
        return;
    }
    
    estado.valorGuardado += valor;
    estado.historico.push({ 
        tipo: 'deposito', 
        valor: valor, 
        data: new Date().toISOString() 
    });
    
    mostrarNotificacao(`💰 R$ ${valor.toFixed(2).replace('.', ',')} adicionado com sucesso!`, "sucesso");
    renderizarTudo();
    valorTransacaoInput.value = '';
    
    btnAdicionar.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btnAdicionar.style.transform = 'scale(1)';
    }, 150);
};

const retirarValor = () => {
    const valor = parseFloat(valorTransacaoInput.value);
    if (isNaN(valor) || valor <= 0) {
        mostrarNotificacao("Por favor, digite um valor válido.", "erro");
        return;
    }
    if (valor > estado.valorGuardado) {
        mostrarNotificacao("Você não pode retirar um valor maior do que o que tem guardado!", "erro");
        return;
    }
    
    estado.valorGuardado -= valor;
    estado.historico.push({ 
        tipo: 'retirada', 
        valor: valor, 
        data: new Date().toISOString() 
    });
    
    mostrarNotificacao(`💸 R$ ${valor.toFixed(2).replace('.', ',')} retirado com sucesso!`, "aviso");
    renderizarTudo();
    valorTransacaoInput.value = '';
    
    btnRetirar.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btnRetirar.style.transform = 'scale(1)';
    }, 150);
};

const alternarAbas = (abaId) => {
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.querySelectorAll('.tab-button').forEach(button => {
        button.classList.remove('active');
    });

    document.getElementById(abaId).classList.add('active');
    document.getElementById(`tab-${abaId.split('-')[1]}`).classList.add('active');
};

const mostrarNotificacao = (mensagem, tipo = "info") => {
    const notificacaoExistente = document.querySelector('.notificacao');
    if (notificacaoExistente) {
        notificacaoExistente.remove();
    }
    
    const notificacao = document.createElement('div');
    notificacao.classList.add('notificacao', tipo);
    notificacao.textContent = mensagem;
    
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        z-index: 1000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
   
    switch (tipo) {
        case 'sucesso':
            notificacao.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
            break;
        case 'erro':
            notificacao.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
            break;
        case 'aviso':
            notificacao.style.background = 'linear-gradient(135deg, #FF9800, #F57C00)';
            break;
        default:
            notificacao.style.background = 'linear-gradient(135deg, #2196F3, #1976D2)';
    }
    
    document.body.appendChild(notificacao);
    

    setTimeout(() => {
        notificacao.style.transform = 'translateX(0)';
    }, 100);
    
   
    setTimeout(() => {
        notificacao.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notificacao.parentNode) {
                notificacao.remove();
            }
        }, 300);
    }, 3000);
};


const configurarEventosInput = () => {
    valorTransacaoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
           
            if (e.shiftKey) {
                retirarValor();
            } else {
                adicionarValor();
            }
        }
    });
    
  
    valorTransacaoInput.addEventListener('input', (e) => {
        let valor = e.target.value;
        
        valor = valor.replace(/[^\d.,]/g, '');
      
        valor = valor.replace(',', '.');
        e.target.value = valor;
    });
};


document.addEventListener('DOMContentLoaded', () => {
    carregarEstado();
    renderizarTudo();

  
    btnAdicionar.addEventListener('click', adicionarValor);
    btnRetirar.addEventListener('click', retirarValor);
    tabPoupanca.addEventListener('click', () => alternarAbas('secao-poupanca'));
    tabConquistas.addEventListener('click', () => alternarAbas('secao-conquistas'));
    
   
    filtroTodos.addEventListener('click', () => filtrarProdutos('todos'));
    filtroPendentes.addEventListener('click', () => filtrarProdutos('pendentes'));
    filtroConquistados.addEventListener('click', () => filtrarProdutos('conquistados'));
    
    
    configurarEventosInput();
    
   
    if (estado.filtroAtivo) {
        filtrarProdutos(estado.filtroAtivo);
    }
    
  
    setTimeout(() => {
        mostrarNotificacao("🎉 Bem-vindo à sua jornada de conquistas financeiras!", "sucesso");
    }, 1000);
});