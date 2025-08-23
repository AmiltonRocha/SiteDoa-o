// Variáveis globais
let donationCount = 0;
let totalPoints = 0;
let currentAchievement = 'bronze';

// Catálogo de produtos Livelo
const liveloProducts = [
    {
        id: 1,
        name: "Voucher iFood R$50",
        description: "Vale-refeição para usar em qualquer restaurante parceiro",
        category: "vouchers",
        points: 100,
        image: "🍕",
        available: true
    },
    {
        id: 2,
        name: "Voucher Uber R$30",
        description: "Crédito para viagens de transporte urbano",
        category: "vouchers",
        points: 80,
        image: "🚗",
        available: true
    },
    {
        id: 3,
        name: "Voucher Netflix 1 Mês",
        description: "Assinatura premium por 30 dias",
        category: "vouchers",
        points: 150,
        image: "📺",
        available: true
    },
    {
        id: 4,
        name: "Voucher Spotify Premium",
        description: "Música sem anúncios por 1 mês",
        category: "vouchers",
        points: 120,
        image: "🎵",
        available: true
    },
    {
        id: 5,
        name: "Cupom Amazon R$25",
        description: "Desconto em produtos da loja online",
        category: "vouchers",
        points: 60,
        image: "📦",
        available: true
    },
    {
        id: 6,
        name: "Voucher Cinemark",
        description: "Ingresso para qualquer filme em cartaz",
        category: "experiences",
        points: 200,
        image: "🎬",
        available: true
    },
    {
        id: 7,
        name: "Voucher Shopping",
        description: "R$100 em compras em lojas parceiras",
        category: "vouchers",
        points: 180,
        image: "🛍️",
        available: true
    },
    {
        id: 8,
        name: "Voucher Academia",
        description: "1 mês de acesso a academias parceiras",
        category: "experiences",
        points: 250,
        image: "💪",
        available: true
    },
    {
        id: 9,
        name: "Voucher Restaurante",
        description: "R$80 em restaurantes premium",
        category: "vouchers",
        points: 160,
        image: "🍽️",
        available: true
    },
    {
        id: 10,
        name: "Voucher Viagem",
        description: "R$200 em hotéis e pacotes turísticos",
        category: "experiences",
        points: 400,
        image: "✈️",
        available: true
    },
    {
        id: 11,
        name: "Voucher Livros",
        description: "R$60 em livrarias parceiras",
        category: "products",
        points: 120,
        image: "📚",
        available: true
    },
    {
        id: 12,
        name: "Voucher Games",
        description: "R$100 em lojas de jogos digitais",
        category: "products",
        points: 200,
        image: "🎮",
        available: true
    }
];

// Elementos DOM
const donationModal = document.getElementById('donationModal');
const successModal = document.getElementById('successModal');

// Estado do usuário
let isLoggedIn = false;
let currentUser = null;

// Função para verificar se o usuário está logado
function checkLoginStatus() {
    const portalSection = document.getElementById('portal');
    const liveloSection = document.getElementById('livelo');
    const navLivelo = document.getElementById('navLivelo');
    const navPortal = document.getElementById('navPortal');
    const navLogin = document.getElementById('navLogin');
    const navSignup = document.getElementById('navSignup');
    const navUserInfo = document.getElementById('navUserInfo');
    
    if (isLoggedIn && currentUser) {
        // Usuário logado - mostrar seções e informações do usuário
        if (portalSection) portalSection.style.display = 'block';
        if (liveloSection) liveloSection.style.display = 'block';
        if (navLivelo) navLivelo.style.display = 'block';
        if (navPortal) navPortal.style.display = 'block';
        if (navLogin) navLogin.style.display = 'none';
        if (navSignup) navSignup.style.display = 'none';
        if (navUserInfo) navUserInfo.style.display = 'block';
        
        // Atualizar mensagens de boas-vindas
        updateWelcomeMessages();
        
        // Exibir produtos do catálogo Livelo
        displayProducts();
    } else {
        // Usuário não logado - esconder seções
        if (portalSection) portalSection.style.display = 'none';
        if (liveloSection) liveloSection.style.display = 'none';
        if (navLivelo) navLivelo.style.display = 'none';
        if (navPortal) navPortal.style.display = 'none';
        if (navLogin) navLogin.style.display = 'block';
        if (navSignup) navSignup.style.display = 'block';
        if (navUserInfo) navUserInfo.style.display = 'none';
    }
}

// Função para atualizar mensagens de boas-vindas
function updateWelcomeMessages() {
    if (currentUser) {
        const portalWelcome = document.getElementById('portalWelcomeMessage');
        const navUserName = document.getElementById('navUserName');
        const liveloPoints = document.getElementById('liveloPointsDisplay');
        
        if (portalWelcome) {
            portalWelcome.textContent = `Bem-vindo, ${currentUser.firstName}!`;
        }
        if (navUserName) {
            navUserName.textContent = currentUser.firstName;
        }
        if (liveloPoints) {
            liveloPoints.textContent = currentUser.points || 240;
        }
    }
}

// Função de logout
function logout() {
    isLoggedIn = false;
    currentUser = null;
    checkLoginStatus();
    
    // Fechar modais abertos
    closeLoginModal();
    closeSignupModal();
    closeDonationModal();
    closeSuccessModal();
    
    // Mostrar mensagem de logout
    alert('Logout realizado com sucesso!');
}

// Estado do wizard de cadastro
let currentStep = 1;
const totalSteps = 3;

// ===== FUNÇÕES DE AUTENTICAÇÃO =====

// Abrir modal de login
function openLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Limpar formulário
        const form = document.getElementById('loginForm');
        if (form) form.reset();
    }
}

// Função para processar login
function processLogin(email, password) {
    // Simular validação de login (em um projeto real, seria uma API)
    if (email && password) {
        // Simular usuário logado
        currentUser = {
            firstName: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
            lastName: 'Usuário',
            email: email,
            points: 240,
            hasCardRegistered: false, // Indica se o usuário tem cartão cadastrado
            savedCard: null // Dados do cartão salvo (se houver)
        };
        
        isLoggedIn = true;
        
        // Fechar modal de login
        closeLoginModal();
        
        // Atualizar interface
        checkLoginStatus();
        
        // Mostrar modal de sucesso
        showSuccessLoginModal();
        
        return true;
    }
    return false;
}

// Função para processar cadastro
function processSignup(formData) {
    // Simular criação de conta (em um projeto real, seria uma API)
    if (formData.firstName && formData.email && formData.password) {
        // Criar usuário
        currentUser = {
            firstName: formData.firstName,
            lastName: formData.lastName || '',
            email: formData.email,
            phone: formData.phone || '',
            points: 100, // Pontos iniciais para novos usuários
            hasCardRegistered: false, // Indica se o usuário tem cartão cadastrado
            savedCard: null // Dados do cartão salvo (se houver)
        };
        
        isLoggedIn = true;
        
        // Fechar modal de cadastro
        closeSignupModal();
        
        // Atualizar interface
        checkLoginStatus();
        
        // Mostrar modal de sucesso
        showSuccessLoginModal();
        
        return true;
    }
    return false;
}

// Função para mostrar modal de sucesso no login
function showSuccessLoginModal() {
    const modal = document.getElementById('successLoginModal');
    if (modal && currentUser) {
        // Atualizar informações do usuário no modal
        const loggedUserName = document.getElementById('loggedUserName');
        const loggedUserFullName = document.getElementById('loggedUserFullName');
        const loggedUserEmail = document.getElementById('loggedUserEmail');
        
        if (loggedUserName) loggedUserName.textContent = currentUser.firstName;
        if (loggedUserFullName) loggedUserFullName.textContent = `${currentUser.firstName} ${currentUser.lastName}`;
        if (loggedUserEmail) loggedUserEmail.textContent = currentUser.email;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Função para fechar modal de sucesso no login
function closeSuccessLoginModal() {
    const modal = document.getElementById('successLoginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Função para ir para o portal
function goToPortal() {
    closeSuccessLoginModal();
    const portalSection = document.getElementById('portal');
    if (portalSection) {
        portalSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== FUNÇÕES DO CATÁLOGO LIVELO =====

// Função para exibir produtos do catálogo
function displayProducts(products = liveloProducts) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    
    productsGrid.innerHTML = '';
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">
                <span class="product-emoji">${product.image}</span>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-category">${getCategoryLabel(product.category)}</div>
            </div>
            <div class="product-actions">
                <div class="product-points">
                    <span class="points-icon">⭐</span>
                    <span class="points-amount">${product.points}</span>
                </div>
                <button class="btn-exchange" onclick="openExchangeModal(${product.id})">
                    <i class="fas fa-exchange-alt"></i>
                    Trocar
                </button>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Função para obter label da categoria
function getCategoryLabel(category) {
    const labels = {
        'vouchers': '🎫 Vouchers',
        'products': '🛍️ Produtos',
        'experiences': '🎯 Experiências'
    };
    return labels[category] || category;
}

// Função para filtrar produtos
function filterProducts() {
    const categoryFilter = document.querySelector('.category-filter').value;
    const pointsFilter = document.querySelector('.points-filter').value;
    
    let filteredProducts = liveloProducts;
    
    // Filtro por categoria
    if (categoryFilter !== 'all') {
        filteredProducts = filteredProducts.filter(product => product.category === categoryFilter);
    }
    
    // Filtro por pontos
    if (pointsFilter !== 'all') {
        switch (pointsFilter) {
            case 'low':
                filteredProducts = filteredProducts.filter(product => product.points <= 100);
                break;
            case 'medium':
                filteredProducts = filteredProducts.filter(product => product.points > 100 && product.points <= 500);
                break;
            case 'high':
                filteredProducts = filteredProducts.filter(product => product.points > 500);
                break;
        }
    }
    
    displayProducts(filteredProducts);
}

// Função para abrir modal de troca
function openExchangeModal(productId) {
    const product = liveloProducts.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('exchangeModal');
    if (!modal) return;
    
    // Preencher informações do produto
    document.getElementById('exchangeProductImage').innerHTML = `<span class="product-emoji-large">${product.image}</span>`;
    document.getElementById('exchangeProductName').textContent = product.name;
    document.getElementById('exchangeProductDescription').textContent = product.description;
    document.getElementById('exchangePointsCost').textContent = `${product.points} pontos`;
    
    // Calcular pontos restantes
    const currentPoints = currentUser ? currentUser.points : 240;
    const remainingPoints = currentPoints - product.points;
    document.getElementById('exchangePointsRemaining').textContent = `${remainingPoints} pontos`;
    
    // Verificar se tem pontos suficientes
    const confirmBtn = modal.querySelector('.btn-success');
    if (remainingPoints < 0) {
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Pontos Insuficientes';
        confirmBtn.style.opacity = '0.5';
    } else {
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = '<i class="fas fa-check"></i> Confirmar Troca';
        confirmBtn.style.opacity = '1';
    }
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal de troca
function closeExchangeModal() {
    const modal = document.getElementById('exchangeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Função para confirmar troca
function confirmExchange() {
    const productName = document.getElementById('exchangeProductName').textContent;
    const pointsCost = parseInt(document.getElementById('exchangePointsCost').textContent);
    
    // Atualizar pontos do usuário
    if (currentUser) {
        currentUser.points -= pointsCost;
        updateWelcomeMessages();
    }
    
    // Fechar modal de troca
    closeExchangeModal();
    
    // Mostrar modal de sucesso
    showSuccessExchangeModal(productName, pointsCost);
}

// Função para mostrar modal de sucesso na troca
function showSuccessExchangeModal(productName, pointsSpent) {
    const modal = document.getElementById('successExchangeModal');
    if (!modal) return;
    
    // Preencher informações do recibo
    document.getElementById('receiptProductName').textContent = productName;
    document.getElementById('receiptPointsSpent').textContent = `${pointsSpent} pontos`;
    document.getElementById('receiptDate').textContent = new Date().toLocaleDateString('pt-BR');
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal de sucesso na troca
function closeSuccessExchangeModal() {
    const modal = document.getElementById('successExchangeModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Função para visualizar histórico de trocas
function viewExchangeHistory() {
    alert('Histórico de trocas será implementado em breve!');
    closeSuccessExchangeModal();
}

// ===== FUNÇÕES DE DOAÇÃO RECORRENTE =====

// Estado da doação recorrente
let recurringDonationConfig = {
    amount: 2,
    frequency: 'monthly',
    startDate: null,
    isActive: false,
    nextDonation: null
};

// Abrir modal de doação recorrente
function openRecurringDonationModal() {
    const modal = document.getElementById('recurringDonationModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Limpar campos de cartão
        clearCardFields();
        
        // Definir data mínima como hoje
        const startDateInput = document.getElementById('startDate');
        if (startDateInput) {
            const today = new Date().toISOString().split('T')[0];
            startDateInput.min = today;
            startDateInput.value = today;
        }
        
        // Atualizar resumo
        updateRecurringSummary();
    }
}

// Limpar campos de cartão
function clearCardFields() {
    const cardFields = [
        'cardNumber',
        'cardName', 
        'cardExpiry',
        'cardCvv'
    ];
    
    cardFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            field.value = '';
        }
    });
    
    // Resetar ícone da bandeira
    const cardBrandIcon = document.getElementById('cardBrandIcon');
    if (cardBrandIcon) {
        cardBrandIcon.className = 'card-brand-icon';
        cardBrandIcon.innerHTML = '<i class="fas fa-credit-card"></i>';
    }
}

// Formatação automática para número do cartão
function formatCardNumber(input) {
    // Remove todos os caracteres que não são números
    let value = input.value.replace(/\D/g, '');
    
    // Adiciona espaços a cada 4 dígitos
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    
    // Limita a 19 caracteres (16 dígitos + 3 espaços)
    if (value.length > 19) {
        value = value.substring(0, 19);
    }
    
    input.value = value;
    
    // Detectar bandeira automaticamente
    detectCardBrand(value.replace(/\s/g, ''));
}

// Detectar bandeira do cartão automaticamente
function detectCardBrand(cardNumber) {
    const cardBrandIcon = document.getElementById('cardBrandIcon');
    if (!cardBrandIcon) return;
    
    let brand = '';
    
    // Remover espaços e pegar apenas números
    const cleanNumber = cardNumber.replace(/\D/g, '');
    
    if (cleanNumber.length >= 4) {
        // Visa: começa com 4
        if (cleanNumber.startsWith('4')) {
            brand = 'visa';
        }
        // Mastercard: começa com 5 ou 2
        else if (cleanNumber.startsWith('5') || cleanNumber.startsWith('2')) {
            brand = 'mastercard';
        }
        // American Express: começa com 34 ou 37
        else if (cleanNumber.startsWith('34') || cleanNumber.startsWith('37')) {
            brand = 'amex';
        }
        // Elo: faixas específicas
        else if (cleanNumber.startsWith('636368') || 
                 cleanNumber.startsWith('438935') || 
                 cleanNumber.startsWith('504175') ||
                 cleanNumber.startsWith('627780')) {
            brand = 'elo';
        }
        // Hipercard: começa com 606282
        else if (cleanNumber.startsWith('606282')) {
            brand = 'hipercard';
        }
    }
    
    // Atualizar ícone da bandeira
    cardBrandIcon.className = 'card-brand-icon ' + brand;
    
    // Atualizar ícone baseado na bandeira
    if (brand === 'visa') {
        cardBrandIcon.innerHTML = '<i class="fab fa-cc-visa"></i>';
    } else if (brand === 'mastercard') {
        cardBrandIcon.innerHTML = '<i class="fab fa-cc-mastercard"></i>';
    } else if (brand === 'amex') {
        cardBrandIcon.innerHTML = '<i class="fab fa-cc-amex"></i>';
    } else if (brand === 'elo') {
        cardBrandIcon.innerHTML = '<i class="fas fa-credit-card"></i>';
    } else if (brand === 'hipercard') {
        cardBrandIcon.innerHTML = '<i class="fas fa-credit-card"></i>';
    } else {
        cardBrandIcon.innerHTML = '<i class="fas fa-credit-card"></i>';
        cardBrandIcon.className = 'card-brand-icon unknown';
    }
}

// Formatação automática para data de validade
function formatCardExpiry(input) {
    // Remove todos os caracteres que não são números
    let value = input.value.replace(/\D/g, '');
    
    // Validar mês (01-12)
    if (value.length >= 2) {
        let month = value.substring(0, 2);
        if (parseInt(month) > 12) {
            month = '12';
            value = month + value.substring(2);
        } else if (parseInt(month) === 0) {
            month = '01';
            value = month + value.substring(2);
        }
        
        // Adiciona a barra após 2 dígitos
        value = month + '/' + value.substring(2, 4);
    }
    
    input.value = value;
}

// Formatação automática para CVV (apenas números)
function formatCardCVV(input) {
    // Remove todos os caracteres que não são números
    let value = input.value.replace(/\D/g, '');
    
    // Limita a 4 dígitos
    if (value.length > 4) {
        value = value.substring(0, 4);
    }
    
    input.value = value;
}

// Fechar modal de doação recorrente
function closeRecurringDonationModal() {
    const modal = document.getElementById('recurringDonationModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Alternar entre abas do modal
function switchRecurringTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    const tabButtons = document.querySelectorAll('.tab-button');
    
    // Esconder todas as abas
    tabs.forEach(tab => tab.classList.remove('active'));
    tabButtons.forEach(btn => btn.classList.remove('active'));
    
    // Mostrar aba selecionada
    const selectedTab = document.getElementById(tabName + 'Tab');
    const selectedButton = document.querySelector(`[onclick="switchRecurringTab('${tabName}')"]`);
    
    if (selectedTab) selectedTab.classList.add('active');
    if (selectedButton) selectedButton.classList.add('active');
}

// Selecionar valor da doação
function selectAmount(amount) {
    // Atualizar configuração
    recurringDonationConfig.amount = amount;
    
    // Remover seleção anterior de todos os botões
    const amountButtons = document.querySelectorAll('.amount-option');
    amountButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Encontrar o botão que foi clicado usando data-amount
    let selectedButton = null;
    
    amountButtons.forEach(btn => {
        const dataAmount = btn.getAttribute('data-amount');
        
        // Verificar se é o botão correspondente ao valor usando data-amount
        if (dataAmount && parseFloat(dataAmount) === amount) {
            selectedButton = btn;
        }
        
        // Fallback: verificar pelo texto se não tem data-amount
        if (!selectedButton && !dataAmount) {
            const btnText = btn.textContent.trim();
            if (btnText === `R$ ${amount.toFixed(2).replace('.', ',')}`) {
                selectedButton = btn;
            }
        }
    });
    
    if (selectedButton) {
        selectedButton.classList.add('selected');
    }
    
    // Esconder input personalizado
    const customInput = document.getElementById('customAmountInput');
    if (customInput) {
        customInput.style.display = 'none';
    }
    
    updateRecurringSummary();
}

// Mostrar input de valor personalizado
function showCustomAmount() {
    const customInput = document.getElementById('customAmountInput');
    if (customInput) {
        customInput.style.display = 'block';
        
        // Limpar seleção dos botões
        const amountButtons = document.querySelectorAll('.amount-option');
        amountButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Selecionar botão "Outro valor"
        const customButton = document.querySelector('.amount-option.custom');
        if (customButton) customButton.classList.add('selected');
    }
}

// Atualizar resumo da doação recorrente
function updateRecurringSummary() {
    const summaryAmount = document.getElementById('summaryAmount');
    const summaryFrequency = document.getElementById('summaryFrequency');
    const summaryNextDate = document.getElementById('summaryNextDate');
    const summaryPoints = document.getElementById('summaryPoints');
    
    if (summaryAmount) {
        summaryAmount.textContent = `R$ ${recurringDonationConfig.amount.toFixed(2).replace('.', ',')}`;
    }
    
    if (summaryFrequency) {
        const frequencyLabels = {
            'monthly': 'Mensal',
            'quarterly': 'Trimestral',
            'yearly': 'Anual'
        };
        summaryFrequency.textContent = frequencyLabels[recurringDonationConfig.frequency] || 'Mensal';
    }
    
    if (summaryNextDate) {
        const startDate = document.getElementById('startDate')?.value;
        if (startDate) {
            const nextDate = calculateNextDonationDate(startDate, recurringDonationConfig.frequency);
            summaryNextDate.textContent = nextDate.toLocaleDateString('pt-BR');
        }
    }
    
    if (summaryPoints) {
        const points = calculateMonthlyPoints(recurringDonationConfig.amount, recurringDonationConfig.frequency);
        summaryPoints.textContent = `+${points} pontos`;
    }
}

// Calcular próxima data de doação
function calculateNextDonationDate(startDate, frequency) {
    const date = new Date(startDate);
    
    switch (frequency) {
        case 'monthly':
            date.setMonth(date.getMonth() + 1);
            break;
        case 'quarterly':
            date.setMonth(date.getMonth() + 3);
            break;
        case 'yearly':
            date.setFullYear(date.getFullYear() + 1);
            break;
    }
    
    return date;
}

// Calcular pontos mensais
function calculateMonthlyPoints(amount, frequency) {
    let monthlyAmount = amount;
    
    switch (frequency) {
        case 'quarterly':
            monthlyAmount = amount / 3;
            break;
        case 'yearly':
            monthlyAmount = amount / 12;
            break;
    }
    
    // 25 pontos por real
    return Math.round(monthlyAmount * 25);
}

// Ativar doação recorrente
function activateRecurringDonation() {
    // Validar formulário
    if (!validateRecurringForm()) {
        alert('Por favor, preencha todos os campos obrigatórios.');
        return;
    }
    
    // Salvar dados do cartão se for o primeiro cadastro
    if (currentUser && !currentUser.hasCardRegistered) {
        const cardData = {
            cardNumber: document.getElementById('cardNumber').value,
            cardName: document.getElementById('cardName').value,
            cardExpiry: document.getElementById('cardExpiry').value
        };
        saveUserCard(cardData);
    }
    
    // Simular ativação
    recurringDonationConfig.isActive = true;
    recurringDonationConfig.startDate = document.getElementById('startDate').value;
    
    // Atualizar interface
    updateRecurringStatus();
    
    // Fechar modal
    closeRecurringDonationModal();
    
    // Mostrar confirmação
    showRecurringSuccessModal();
}

// Validar formulário de doação recorrente
function validateRecurringForm() {
    const requiredFields = ['cardNumber', 'cardName', 'cardExpiry', 'cardCvv'];
    
    for (const field of requiredFields) {
        const element = document.getElementById(field);
        if (!element || !element.value.trim()) {
            return false;
        }
    }
    
    return true;
}

// Atualizar status da doação recorrente
function updateRecurringStatus() {
    const statusTitle = document.getElementById('recurringStatusTitle');
    const statusDescription = document.getElementById('recurringStatusDescription');
    
    if (recurringDonationConfig.isActive && statusTitle && statusDescription) {
        statusTitle.textContent = 'Doação Recorrente Ativa';
        
        const nextDate = calculateNextDonationDate(
            recurringDonationConfig.startDate, 
            recurringDonationConfig.frequency
        );
        
        statusDescription.textContent = 
            `R$${recurringDonationConfig.amount.toFixed(2).replace('.', ',')} ${recurringDonationConfig.frequency === 'monthly' ? 'mensais' : 'por período'} - Próxima doação: ${nextDate.toLocaleDateString('pt-BR')}`;
    }
}

// Pausar doação recorrente
function pauseRecurringDonation() {
    if (confirm('Tem certeza que deseja pausar sua doação recorrente?')) {
        recurringDonationConfig.isActive = false;
        
        const statusTitle = document.getElementById('recurringStatusTitle');
        const statusDescription = document.getElementById('recurringStatusDescription');
        
        if (statusTitle && statusDescription) {
            statusTitle.textContent = 'Doação Recorrente Pausada';
            statusDescription.textContent = 'Clique em "Gerenciar" para reativar';
        }
        
        alert('Doação recorrente pausada com sucesso!');
    }
}

// Mostrar modal de sucesso da doação recorrente
function showRecurringSuccessModal() {
    alert(`🎉 Doação recorrente ativada com sucesso!\n\nValor: R$ ${recurringDonationConfig.amount.toFixed(2).replace('.', ',')}\nFrequência: ${recurringDonationConfig.frequency === 'monthly' ? 'Mensal' : 'Periódica'}\n\nVocê receberá ${calculateMonthlyPoints(recurringDonationConfig.amount, recurringDonationConfig.frequency)} pontos mensais!`);
}

// Fechar modal de login
function closeLoginModal() {
    const modal = document.getElementById('loginModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Abrir modal de cadastro
function openSignupModal() {
    console.log('Abrindo modal de cadastro...');
    
    const modal = document.getElementById('signupModal');
    if (!modal) {
        console.error('Modal de cadastro não encontrado!');
        return;
    }
    
    // Mostrar modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Limpar formulário
    const form = document.getElementById('signupForm');
    if (form) {
        form.reset();
    }
    
    // Resetar wizard
    currentStep = 1;
    
    // Mostrar primeira etapa
    setTimeout(() => {
        showWizardStep(1);
        updateWizardButtons();
    }, 100);
}

// Fechar modal de cadastro
function closeSignupModal() {
    const modal = document.getElementById('signupModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Mostrar etapa específica do wizard
function showWizardStep(stepNumber) {
    const steps = document.querySelectorAll('.wizard-step');
    steps.forEach((step, index) => {
        step.style.display = (index + 1 === stepNumber) ? 'block' : 'none';
    });
    
    // Atualizar indicadores
    const indicators = document.querySelectorAll('.step');
    indicators.forEach((indicator, index) => {
        indicator.classList.remove('active', 'completed');
        if (index + 1 < stepNumber) {
            indicator.classList.add('completed');
        } else if (index + 1 === stepNumber) {
            indicator.classList.add('active');
        }
    });
}

// Atualizar botões de navegação
function updateWizardButtons() {
    const backBtn = document.querySelector('.btn-back');
    const nextBtn = document.querySelector('.btn-next');
    const createBtn = document.querySelector('.btn-create');
    
    if (backBtn) {
        backBtn.style.display = (currentStep === 1) ? 'none' : 'flex';
    }
    
    if (nextBtn) {
        nextBtn.style.display = (currentStep === totalSteps) ? 'none' : 'flex';
    }
    
    if (createBtn) {
        createBtn.style.display = (currentStep === totalSteps) ? 'flex' : 'none';
    }
}

// Próximo passo
function nextStep() {
    if (currentStep < totalSteps) {
        currentStep++;
        showWizardStep(currentStep);
        updateWizardButtons();
        
        // Se chegou na etapa de resumo, atualizar os dados
        if (currentStep === 3) {
            updateSummary();
        }
    }
}

// Passo anterior
function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        showWizardStep(currentStep);
        updateWizardButtons();
    }
}

// Atualizar resumo na etapa final
function updateSummary() {
    const firstName = document.getElementById('signupFirstName')?.value || '';
    const lastName = document.getElementById('signupLastName')?.value || '';
    const email = document.getElementById('signupEmail')?.value || '';
    const phone = document.getElementById('signupPhone')?.value || 'Não informado';
    
    const summaryName = document.getElementById('summaryName');
    const summaryEmail = document.getElementById('summaryEmail');
    const summaryPhone = document.getElementById('summaryPhone');
    
    if (summaryName) summaryName.textContent = `${firstName} ${lastName}`;
    if (summaryEmail) summaryEmail.textContent = email;
    if (summaryPhone) summaryPhone.textContent = phone;
}

// Confirmar cadastro
function confirmSignup() {
    const termsAccepted = document.querySelector('input[name="terms"]')?.checked;
    
    if (!termsAccepted) {
        alert('Você deve aceitar os Termos de Uso e Política de Privacidade.');
        return;
    }
    
    // Simular cadastro bem-sucedido
    alert('Cadastro realizado com sucesso!');
    closeSignupModal();
}

// Alternar entre modais
function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

// ===== FUNÇÕES DE DOAÇÃO =====

// Abrir modal de doação
function openDonationModal() {
    if (donationModal) {
        donationModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Fechar modal de doação
function closeDonationModal() {
    if (donationModal) {
        donationModal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        // Resetar modal ao fechar
        resetDonationModal();
    }
}

// Fechar modal de sucesso
function closeSuccessModal() {
    if (successModal) {
        successModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// ===== FUNÇÕES DE DOAÇÃO ATUALIZADAS =====

// Variáveis para armazenar configurações de doação
let selectedPaymentMethod = null;
let isRecurringDonationEnabled = false;
let selectedDonationAmount = 0;
let selectedRecurringAmount = 5;
let tempDonationAmount = 0; // Variável temporária para preservar valor durante PIX

// Selecionar valor da doação
function selectDonationAmount(amount) {
    selectedDonationAmount = amount;
    
    // Atualizar visual dos botões
    const amountButtons = document.querySelectorAll('.amount-option:not(.custom)');
    amountButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Encontrar botão clicado
    const clickedButton = Array.from(amountButtons).find(btn => 
        btn.querySelector('.amount-value').textContent.includes(`R$ ${amount.toFixed(2).replace('.', ',')}`)
    );
    
    if (clickedButton) {
        clickedButton.classList.add('selected');
    }
    
    // Esconder input personalizado
    const customContainer = document.getElementById('customAmountContainer');
    if (customContainer) customContainer.style.display = 'none';
    
    // Habilitar botão de doação
    enableDonateButton();
}

// Mostrar input de valor personalizado
function showCustomAmountInput() {
    const customContainer = document.getElementById('customAmountContainer');
    const amountButtons = document.querySelectorAll('.amount-option:not(.custom)');
    
    if (customContainer) {
        customContainer.style.display = 'block';
        
        // Limpar seleção dos botões
        amountButtons.forEach(btn => btn.classList.remove('selected'));
        
        // Selecionar botão "Outro valor"
        const customButton = document.querySelector('.amount-option.custom');
        if (customButton) customButton.classList.add('selected');
        
        // Focar no input
        const input = document.getElementById('customAmountInput');
        if (input) input.focus();
    }
}

// Validar valor personalizado
function validateCustomAmount() {
    const input = document.getElementById('customAmountInput');
    const value = parseFloat(input.value);
    
    if (value >= 2) {
        selectedDonationAmount = value;
        enableDonateButton();
    } else {
        selectedDonationAmount = 0;
        disableDonateButton();
    }
}

// Habilitar botão de doação
function enableDonateButton() {
    const donateButton = document.getElementById('donateButton');
    const donateButtonText = document.getElementById('donateButtonText');
    
    if (donateButton && selectedDonationAmount > 0) {
        donateButton.disabled = false;
        donateButtonText.textContent = `Sim, quero doar R$ ${selectedDonationAmount.toFixed(2).replace('.', ',')}`;
    }
}

// Desabilitar botão de doação
function disableDonateButton() {
    const donateButton = document.getElementById('donateButton');
    const donateButtonText = document.getElementById('donateButtonText');
    
    if (donateButton) {
        donateButton.disabled = true;
        donateButtonText.textContent = 'Selecione um valor para doar';
    }
}

// Selecionar valor da doação recorrente
function selectRecurringAmount(amount) {
    selectedRecurringAmount = amount;
    
    // Atualizar visual dos botões
    const recurringButtons = document.querySelectorAll('.recurring-amount-option');
    recurringButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Encontrar botão clicado
    const clickedButton = Array.from(recurringButtons).find(btn => 
        btn.querySelector('.amount-value').textContent.includes(`R$ ${amount.toFixed(2).replace('.', ',')}`)
    );
    
    if (clickedButton) {
        clickedButton.classList.add('selected');
    }
}

// Alternar opção de doação recorrente
function toggleRecurringOption() {
    const checkbox = document.getElementById('enableRecurring');
    const recurringSelection = document.getElementById('recurringAmountSelection');
    const donateButton = document.getElementById('donateButton');
    const donateButtonText = document.getElementById('donateButtonText');
    
    // Verificar se o usuário está logado antes de permitir doação recorrente
    if (checkbox.checked && !isLoggedIn) {
        alert('Para ser um doador recorrente, você precisa estar logado.\n\nSerá redirecionado para a tela de login.');
        checkbox.checked = false; // Desmarcar o checkbox
        isRecurringDonationEnabled = false;
        
        // Fechar modal de doação e abrir modal de login
        closeDonationModal();
        setTimeout(() => {
            openLoginModal();
        }, 500);
        return;
    }
    
    isRecurringDonationEnabled = checkbox.checked;
    
    if (isRecurringDonationEnabled) {
        recurringSelection.style.display = 'block';
        donateButtonText.textContent = `Configurar Doação Recorrente - R$ ${selectedRecurringAmount.toFixed(2).replace('.', ',')}/mês`;
        
        // Habilitar botão para doação recorrente
        if (donateButton) {
            donateButton.disabled = false;
        }
    } else {
        recurringSelection.style.display = 'none';
        if (selectedDonationAmount > 0) {
            donateButtonText.textContent = `Sim, quero doar R$ ${selectedDonationAmount.toFixed(2).replace('.', ',')}`;
            if (donateButton) {
                donateButton.disabled = false;
            }
        } else {
            donateButtonText.textContent = 'Selecione um valor para doar';
            if (donateButton) {
                donateButton.disabled = true;
            }
        }
    }
}

// Ir para o passo de pagamento
function goToPaymentStep() {
    // Se for doação recorrente, não precisa de valor de doação única
    if (!isRecurringDonationEnabled && selectedDonationAmount <= 0) {
        alert('Por favor, selecione um valor para doar (mínimo R$ 2,00).');
        return;
    }
    
    // Se for apenas doação recorrente, definir valor de doação como 0
    if (isRecurringDonationEnabled && selectedDonationAmount <= 0) {
        selectedDonationAmount = 0;
    }
    
    const step1 = document.getElementById('donationStep1');
    const step2 = document.getElementById('donationStep2');
    
    if (step1 && step2) {
        step1.style.display = 'none';
        step2.style.display = 'block';
        
        // Atualizar resumo da doação
        updateDonationSummary();
        
        // Atualizar descrições dos métodos de pagamento
        updatePaymentDescriptions();
        
        // Atualizar interface baseado na opção de doação recorrente
        updatePaymentStepForRecurring();
    }
}

// Atualizar resumo da doação
function updateDonationSummary() {
    const donationAmount = document.getElementById('donationAmount');
    const donationType = document.getElementById('donationType');
    const recurringAmount = document.getElementById('recurringAmount');
    const recurringPoints = document.getElementById('recurringPointsValue');
    
    if (donationAmount) {
        if (selectedDonationAmount > 0) {
            donationAmount.textContent = `R$ ${selectedDonationAmount.toFixed(2).replace('.', ',')}`;
        } else {
            donationAmount.textContent = 'R$ 0,00';
        }
    }
    
    if (donationType) {
        if (isRecurringDonationEnabled && selectedDonationAmount > 0) {
            donationType.textContent = 'Recorrente + Única';
        } else if (isRecurringDonationEnabled && selectedDonationAmount === 0) {
            donationType.textContent = 'Apenas Recorrente';
        } else {
            donationType.textContent = 'Única';
        }
    }
    
    if (recurringAmount && isRecurringDonationEnabled) {
        recurringAmount.textContent = `R$ ${selectedRecurringAmount.toFixed(2).replace('.', ',')}`;
    }
    
    if (recurringPoints && isRecurringDonationEnabled) {
        const points = Math.round(selectedRecurringAmount * 25);
        recurringPoints.textContent = `+${points} pontos/mês`;
    }
}

// Atualizar passo de pagamento para doação recorrente
function updatePaymentStepForRecurring() {
    const paymentStepTitle = document.getElementById('paymentStepTitle');
    const donationType = document.getElementById('donationType');
    const recurringDetails = document.getElementById('recurringDetails');
    const recurringPaymentInfo = document.getElementById('recurringPaymentInfo');
    const confirmButtonText = document.getElementById('confirmButtonText');
    
    // Atualizar descrições dos métodos de pagamento
    const creditDescription = document.getElementById('creditDescription');
    const pixDescription = document.getElementById('pixDescription');
    const boletoDescription = document.getElementById('boletoDescription');
    
    if (isRecurringDonationEnabled) {
        // Configuração para doação recorrente
        if (paymentStepTitle) paymentStepTitle.textContent = '💳 Configurar Doação Recorrente';
        if (donationType) donationType.textContent = 'Recorrente - R$2,00/mês';
        if (recurringDetails) recurringDetails.style.display = 'flex';
        if (recurringPaymentInfo) recurringPaymentInfo.style.display = 'block';
        if (confirmButtonText) confirmButtonText.textContent = 'Ativar Doação Recorrente';
        
        // Atualizar descrições - apenas cartão para recorrente
        if (creditDescription) creditDescription.textContent = 'Ideal para doações recorrentes';
        if (pixDescription) pixDescription.textContent = 'Apenas para doação única (não recorrente)';
        if (boletoDescription) boletoDescription.textContent = 'Apenas para doação única (não recorrente)';
        
        // Desabilitar PIX e Boleto para doação recorrente
        const pixOption = document.querySelector('[onclick="selectPaymentMethod(\'pix\')"]');
        const boletoOption = document.querySelector('[onclick="selectPaymentMethod(\'boleto\')"]');
        
        if (pixOption) {
            pixOption.style.opacity = '0.5';
            pixOption.style.pointerEvents = 'none';
        }
        if (boletoOption) {
            boletoOption.style.opacity = '0.5';
            boletoOption.style.pointerEvents = 'none';
        }
        
    } else {
        // Configuração para doação única
        if (paymentStepTitle) paymentStepTitle.textContent = '💳 Escolha a forma de pagamento';
        if (donationType) donationType.textContent = 'Única - R$2,00';
        if (recurringDetails) recurringDetails.style.display = 'none';
        if (recurringPaymentInfo) recurringPaymentInfo.style.display = 'none';
        if (confirmButtonText) confirmButtonText.textContent = 'Confirmar Doação';
        
        // Restaurar descrições originais
        if (creditDescription) creditDescription.textContent = 'Débito instantâneo e seguro';
        if (pixDescription) pixDescription.textContent = 'Transferência instantânea via QR Code';
        if (boletoDescription) boletoDescription.textContent = 'Pagamento via código de barras';
        
        // Reabilitar todas as opções
        const pixOption = document.querySelector('[onclick="selectPaymentMethod(\'pix\')"]');
        const boletoOption = document.querySelector('[onclick="selectPaymentMethod(\'boleto\')"]');
        
        if (pixOption) {
            pixOption.style.opacity = '1';
            pixOption.style.pointerEvents = 'auto';
        }
        if (boletoOption) {
            boletoOption.style.opacity = '1';
            boletoOption.style.pointerEvents = 'auto';
        }
    }
}

// Voltar ao primeiro passo
function backToFirstStep() {
    const step1 = document.getElementById('donationStep1');
    const step2 = document.getElementById('donationStep2');
    
    if (step1 && step2) {
        step1.style.display = 'block';
        step2.style.display = 'none';
        
        // Resetar seleção de pagamento
        selectedPaymentMethod = null;
        updatePaymentSelection();
    }
}

// Selecionar método de pagamento
function selectPaymentMethod(method) {
    // Se selecionou cartão de crédito, verificar se tem cartão cadastrado
    if (method === 'credit') {
        if (isLoggedIn && currentUser && !currentUser.hasCardRegistered) {
            // Usuário não tem cartão cadastrado, abrir modal de cadastro de cartão
            showCardRegistrationModal();
            return;
        }
    }
    
    selectedPaymentMethod = method;
    updatePaymentSelection();
}

// Mostrar modal de cadastro de cartão
function showCardRegistrationModal() {
    alert('Você precisa cadastrar um cartão de crédito antes de continuar.\n\nSerá redirecionado para o Portal do Doador para registrar seu cartão.');
    
    // Fechar modal de doação
    closeDonationModal();
    
    // Rolar para o Portal do Doador
    const portalSection = document.getElementById('portal');
    if (portalSection) {
        portalSection.scrollIntoView({ behavior: 'smooth' });
        
        // Após 1 segundo, abrir o modal de doação recorrente (onde está o cadastro de cartão)
        setTimeout(() => {
            openRecurringDonationModal();
        }, 1000);
    }
}

// Função para salvar cartão após cadastro
function saveUserCard(cardData) {
    if (currentUser) {
        currentUser.hasCardRegistered = true;
        currentUser.savedCard = {
            lastFourDigits: cardData.cardNumber.slice(-4),
            expiryDate: cardData.cardExpiry,
            holderName: cardData.cardName
        };
        
        // Mostrar mensagem de sucesso
        alert('Cartão cadastrado com sucesso!\n\nAgora você pode fazer doações recorrentes.');
    }
}

// Atualizar descrições dos métodos de pagamento baseado no status do usuário
function updatePaymentDescriptions() {
    const creditDescription = document.getElementById('creditDescription');
    
    if (creditDescription) {
        if (isLoggedIn && currentUser) {
            if (currentUser.hasCardRegistered) {
                creditDescription.textContent = `Cartão cadastrado: **** **** **** ${currentUser.savedCard.lastFourDigits}`;
                creditDescription.style.color = '#22c55e'; // Verde para cartão cadastrado
            } else {
                creditDescription.textContent = 'Clique para cadastrar seu cartão';
                creditDescription.style.color = '#f59e0b'; // Amarelo para indicar ação necessária
            }
        } else {
            creditDescription.textContent = 'Débito instantâneo e seguro';
            creditDescription.style.color = ''; // Cor padrão
        }
    }
}

// Atualizar visual da seleção de pagamento
function updatePaymentSelection() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    
    paymentOptions.forEach(option => {
        option.classList.remove('selected');
    });
    
    if (selectedPaymentMethod) {
        const selectedOption = document.querySelector(`[onclick="selectPaymentMethod('${selectedPaymentMethod}')"]`);
        if (selectedOption) {
            selectedOption.classList.add('selected');
        }
        
        if (confirmBtn) {
            confirmBtn.disabled = false;
        }
    } else {
        if (confirmBtn) {
            confirmBtn.disabled = true;
        }
    }
}

// Processar pagamento
function processPayment() {
    if (!selectedPaymentMethod) {
        alert('Por favor, selecione um método de pagamento.');
        return;
    }
    
    // Verificar se é doação recorrente e se método é adequado
    if (isRecurringDonationEnabled && selectedPaymentMethod !== 'credit') {
        alert('Para doações recorrentes, é necessário usar cartão de crédito.');
        return;
    }
    
    // Simular processamento do pagamento baseado no método
    let paymentMessage = '';
    switch (selectedPaymentMethod) {
        case 'credit':
            paymentMessage = isRecurringDonationEnabled ? 
                'Configurando doação recorrente...' : 
                'Processando pagamento no cartão de crédito...';
            break;
        case 'pix':
            paymentMessage = 'Gerando QR Code PIX...';
            // Simular QR Code PIX para usuários não logados
            if (!isLoggedIn) {
                showPixQRCode();
                return; // Não continuar com o processamento normal
            }
            break;
        case 'boleto':
            paymentMessage = 'Gerando boleto bancário...';
            break;
    }
    
    // Mostrar mensagem de processamento
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processando...';
    }
    
    // Simular delay de processamento
    setTimeout(() => {
        if (isRecurringDonationEnabled) {
            // Configurar doação recorrente automaticamente
            setupRecurringFromDonation();
        } else {
            // Doação única normal
            confirmDonation();
        }
        
        // Resetar modal para próxima doação (exceto se for PIX e usuário não logado)
        if (!(selectedPaymentMethod === 'pix' && !isLoggedIn)) {
            resetDonationModal();
        }
    }, 2000);
}

// Função para mostrar QR Code PIX simulado
function showPixQRCode() {
    // Salvar valor da doação em variável temporária
    tempDonationAmount = selectedDonationAmount;
    
    // Debug: Verificar valor da doação
    console.log('Valor da doação no PIX:', tempDonationAmount);
    
    // Verificar se o valor é válido
    if (tempDonationAmount <= 0) {
        alert('Erro: Valor da doação não foi selecionado corretamente. Por favor, tente novamente.');
        return;
    }
    
    // Fechar modal de doação
    closeDonationModal();
    
    // Criar modal do QR Code PIX
    const pixModal = document.createElement('div');
    pixModal.className = 'modal';
    pixModal.id = 'pixModal';
    pixModal.innerHTML = `
        <div class="modal-content pix-modal">
            <div class="modal-header">
                <h2>🏦 Pagamento PIX</h2>
                <span class="close" onclick="closePixModal()">&times;</span>
            </div>
            <div class="modal-body">
                <div class="pix-instructions">
                    <h3>💳 Escaneie o QR Code para pagar</h3>
                    <p>Valor da doação: <strong>R$ ${tempDonationAmount.toFixed(2).replace('.', ',')}</strong></p>
                    <p>Use o app do seu banco para escanear o código abaixo:</p>
                </div>
                
                <div class="pix-qr-code">
                    <div class="qr-code-container">
                        <div class="qr-code-placeholder">
                            <div class="qr-code-icon">📱</div>
                            <div class="qr-code-text">QR Code PIX</div>
                            <div class="qr-code-amount">R$ ${tempDonationAmount.toFixed(2).replace('.', ',')}</div>
                        </div>
                    </div>
                </div>
                
                <div class="pix-details">
                    <div class="pix-info-item">
                        <span class="info-label">Chave PIX:</span>
                        <span class="info-value">instituto@ronald.org.br</span>
                        <button class="btn-copy" onclick="copyPixKey()">
                            <i class="fas fa-copy"></i>
                        </button>
                    </div>
                    <div class="pix-info-item">
                        <span class="info-label">Valor:</span>
                        <span class="info-value">R$ ${tempDonationAmount.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <div class="pix-info-item">
                        <span class="info-label">Vencimento:</span>
                        <span class="info-value">30 minutos</span>
                    </div>
                </div>
                
                <div class="pix-actions">
                    <button class="btn-secondary" onclick="closePixModal()">
                        <i class="fas fa-times"></i>
                        Cancelar
                    </button>
                    <button class="btn-success" onclick="simulatePixPayment()">
                        <i class="fas fa-check"></i>
                        Simular Pagamento
                    </button>
                </div>
                
                <div class="pix-tips">
                    <h4>💡 Dicas para pagar com PIX:</h4>
                    <ul>
                        <li>Abra o app do seu banco</li>
                        <li>Escolha a opção "Pagar com PIX"</li>
                        <li>Escaneie o QR Code ou cole a chave</li>
                        <li>Confirme o valor e finalize o pagamento</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    // Adicionar modal ao body
    document.body.appendChild(pixModal);
    
    // Mostrar modal
    pixModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Função para fechar modal PIX
function closePixModal() {
    const pixModal = document.getElementById('pixModal');
    if (pixModal) {
        pixModal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Função para copiar chave PIX
function copyPixKey() {
    navigator.clipboard.writeText('instituto@ronald.org.br').then(() => {
        // Mostrar feedback visual
        const copyBtn = document.querySelector('.btn-copy');
        if (copyBtn) {
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = '<i class="fas fa-check"></i>';
            copyBtn.style.backgroundColor = '#28a745';
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.backgroundColor = '';
            }, 2000);
        }
    });
}

// Função para simular pagamento PIX
function simuatePixPayment() {
    // Fechar modal PIX
    closePixModal();
    
    // Simular processamento
    setTimeout(() => {
        // Processar doação
        confirmDonation();
    }, 1000);
}

// Função corrigida para simular pagamento PIX
function simulatePixPayment() {
    // Restaurar valor da doação
    selectedDonationAmount = tempDonationAmount;
    
    // Fechar modal PIX
    closePixModal();
    
    // Simular processamento
    setTimeout(() => {
        // Processar doação
        confirmDonation();
        
        // Resetar modal após processar doação PIX
        setTimeout(() => {
            resetDonationModal();
        }, 500);
    }, 1000);
}

// Configurar doação recorrente a partir do modal de doação
function setupRecurringFromDonation() {
    // Ativar doação recorrente com configurações selecionadas
    recurringDonationConfig.amount = selectedRecurringAmount;
    recurringDonationConfig.frequency = 'monthly';
    recurringDonationConfig.isActive = true;
    recurringDonationConfig.startDate = new Date().toISOString().split('T')[0];
    
    // Atualizar interface da doação recorrente
    updateRecurringStatus();
    
    // Processar doação única também
    confirmDonation();
    
    // Mostrar mensagem específica para doação recorrente
    showRecurringActivatedFromDonation();
}

// Mostrar confirmação de ativação da doação recorrente
function showRecurringActivatedFromDonation() {
    // Fechar modal de doação normal
    closeDonationModal();
    
    // Calcular pontos da doação única e recorrente
    const donationPoints = Math.round(selectedDonationAmount * 25);
    const recurringPoints = Math.round(selectedRecurringAmount * 25);
    
    // Mostrar confirmação específica
    setTimeout(() => {
        alert(`🎉 Doação realizada e Doação Recorrente ativada!\n\n✅ Doação de R$ ${selectedDonationAmount.toFixed(2).replace('.', ',')} processada (+${donationPoints} pontos)\n✅ Doação recorrente de R$ ${selectedRecurringAmount.toFixed(2).replace('.', ',')}/mês ativada\n✅ Você receberá +${recurringPoints} pontos mensais\n\nObrigado por ser um Doador Recorrente! 💝`);
    }, 500);
}

// Confirmar doação (função atualizada)
function confirmDonation() {
    donationCount++;
    
    // Calcular pontos baseado no valor da doação (25 pontos por real)
    const pointsEarned = Math.round(selectedDonationAmount * 25);
    totalPoints += pointsEarned;
    
    // Se o usuário estiver logado, adicionar pontos à conta
    if (isLoggedIn && currentUser) {
        currentUser.points += pointsEarned;
        updateWelcomeMessages();
    }
    
    closeDonationModal();
    showSuccessModal();
}

// Resetar modal de doação
function resetDonationModal() {
    const step1 = document.getElementById('donationStep1');
    const step2 = document.getElementById('donationStep2');
    const confirmBtn = document.getElementById('confirmPaymentBtn');
    const recurringCheckbox = document.getElementById('enableRecurring');
    const donateButtonText = document.getElementById('donateButtonText');
    const customContainer = document.getElementById('customAmountContainer');
    const customInput = document.getElementById('customAmountInput');
    
    if (step1 && step2) {
        step1.style.display = 'block';
        step2.style.display = 'none';
    }
    
    selectedPaymentMethod = null;
    isRecurringDonationEnabled = false;
    selectedDonationAmount = 0;
    selectedRecurringAmount = 5;
    
    // Reset checkbox de doação recorrente
    if (recurringCheckbox) {
        recurringCheckbox.checked = false;
    }
    
    // Reset seleção de valores
    const amountButtons = document.querySelectorAll('.amount-option');
    amountButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Reset input personalizado
    if (customContainer) customContainer.style.display = 'none';
    if (customInput) customInput.value = '';
    
    // Reset seleção recorrente
    const recurringButtons = document.querySelectorAll('.recurring-amount-option');
    recurringButtons.forEach(btn => btn.classList.remove('selected'));
    
    // Selecionar primeiro valor recorrente por padrão
    const firstRecurringButton = document.querySelector('.recurring-amount-option');
    if (firstRecurringButton) firstRecurringButton.classList.add('selected');
    
    // Reset texto do botão
    if (donateButtonText) {
        donateButtonText.textContent = 'Selecione um valor para doar';
    }
    
    // Desabilitar botão de doação
    disableDonateButton();
    
    updatePaymentSelection();
    
    if (confirmBtn) {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = '<i class="fas fa-check"></i> Confirmar Doação';
    }
}

// ===== EVENT LISTENERS =====

// Adicionar event listeners quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    // Event listener para formulário de login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            if (processLogin(email, password)) {
                console.log('Login realizado com sucesso!');
            } else {
                alert('Por favor, preencha todos os campos obrigatórios.');
            }
        });
    }
    
    // Event listener para formulário de cadastro
    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                firstName: document.getElementById('signupFirstName').value,
                lastName: document.getElementById('signupLastName').value,
                email: document.getElementById('signupEmail').value,
                phone: document.getElementById('signupPhone').value,
                password: document.getElementById('signupPassword').value,
                confirmPassword: document.getElementById('signupConfirmPassword').value
            };
            
            if (formData.password !== formData.confirmPassword) {
                alert('As senhas não coincidem!');
                return;
            }
            
            if (processSignup(formData)) {
                console.log('Cadastro realizado com sucesso!');
            } else {
                alert('Por favor, preencha todos os campos obrigatórios.');
            }
        });
    }
    
    // Verificar status de login inicial
    checkLoginStatus();
});

// Mostrar modal de sucesso
function showSuccessModal() {
    if (successModal) {
        // Usar tempDonationAmount se disponível (PIX), senão usar selectedDonationAmount
        const donationValue = tempDonationAmount > 0 ? tempDonationAmount : selectedDonationAmount;
        
        // Debug: Verificar qual valor está sendo usado
        console.log('Valor na tela de sucesso:', donationValue);
        console.log('selectedDonationAmount:', selectedDonationAmount);
        console.log('tempDonationAmount:', tempDonationAmount);
        
        // Atualizar mensagem de sucesso com o valor da doação
        const successMessage = successModal.querySelector('.success-message');
        if (successMessage) {
            successMessage.innerHTML = `Seu gesto simples de doar <strong>R$ ${donationValue.toFixed(2).replace('.', ',')}</strong> trouxe esperança para crianças e adolescentes em tratamento contra o câncer.`;
        }
        
        // Atualizar título do modal com o valor
        const modalTitle = successModal.querySelector('.modal-header h2');
        if (modalTitle) {
            modalTitle.innerHTML = `🎉 Obrigado pela sua doação de R$ ${donationValue.toFixed(2).replace('.', ',')}!`;
        }
        
        // Mostrar modal
        successModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// ===== FUNÇÕES GLOBAIS =====

// Fechar modais ao clicar fora
window.onclick = function(event) {
    if (event.target === donationModal) {
        closeDonationModal();
    }
    if (event.target === successModal) {
        closeSuccessModal();
    }
    
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (event.target === loginModal) {
        closeLoginModal();
    }
    if (event.target === signupModal) {
        closeSignupModal();
    }
};

// Fechar modais com tecla ESC
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeDonationModal();
        closeSuccessModal();
        closeLoginModal();
        closeSignupModal();
    }
});

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM carregado, inicializando...');
    
    // Verificar se os modais existem
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (!loginModal) console.warn('Modal de login não encontrado');
    if (!signupModal) console.warn('Modal de cadastro não encontrado');
    
    // Expor funções globalmente
    window.openLoginModal = openLoginModal;
    window.closeLoginModal = closeLoginModal;
    window.openSignupModal = openSignupModal;
    window.closeSignupModal = closeSignupModal;
    window.switchToSignup = switchToSignup;
    window.switchToLogin = switchToLogin;
    window.nextStep = nextStep;
    window.previousStep = previousStep;
    window.confirmSignup = confirmSignup;
    window.openDonationModal = openDonationModal;
    window.closeDonationModal = closeDonationModal;
    window.closeSuccessModal = closeSuccessModal;
    window.confirmDonation = confirmDonation;
    window.showSuccessModal = showSuccessModal;
    
    console.log('Funções expostas globalmente');
});
