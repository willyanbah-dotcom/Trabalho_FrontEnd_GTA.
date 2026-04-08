// 1. Validação do Login (Acesso ao Site)
const loginForm = document.getElementById('loginForm');
const errorMsg = document.getElementById('errorMsg');
const loginScreen = document.getElementById('loginScreen');
const appContent = document.getElementById('appContent');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault(); 
    
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    
    // Verifica se as credenciais batem com o que foi pedido
    if (user === 'teste@bah' && pass === 'tche') {
        errorMsg.style.color = "#4CAF50";
        errorMsg.textContent = "Acesso permitido! Carregando...";
        
        // Espera 1 segundo e libera o site
        setTimeout(function() {
            loginScreen.style.display = 'none'; // Some com o login
            appContent.style.display = 'block'; // Mostra o site
        }, 1000);
        
    } else {
        errorMsg.style.color = "#ff4c4c";
        errorMsg.textContent = "Erro: Usuário ou senha incorretos!";
    }
});


// 2. Funcionalidade: Sistema de Busca
const searchInput = document.getElementById('searchInput');
const cards = document.querySelectorAll('.card');

searchInput.addEventListener('keyup', function(e) {
    const term = e.target.value.toLowerCase();
    
    cards.forEach(function(card) {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(term) || desc.includes(term)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
});


// 3. Funcionalidade: Modal das Dicas
const detailsModal = document.getElementById('detailsModal');
const closeDetails = document.getElementById('closeDetails');
const btnCards = document.querySelectorAll('.btn-card');

// Abrir Detalhes ao clicar no botão do Card
btnCards.forEach(function(btn) {
    btn.onclick = function() {
        const card = btn.parentElement; 
        const titulo = card.getAttribute('data-title'); 
        const descricaoCompleta = card.getAttribute('data-desc'); 

        document.getElementById('detailsTitle').textContent = titulo;
        document.getElementById('detailsText').textContent = descricaoCompleta;
        
        
detailsModal.style.display = 'block'; 
    }
});

// Fechar no X
closeDetails.onclick = function() {
    detailsModal.style.display = 'none';
}

// Fechar modais clicando fora da janela de dica
window.onclick = function(event) {
    if (event.target === detailsModal) {
        detailsModal.style.display = 'none';
    }
}


// 4. Funcionalidade: Alternar Tema (Dark/Light Mode)
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function() {
    // Adiciona ou tira a classe 'light-theme' do <body>
    document.body.classList.toggle('light-theme');
    
    // Muda o texto do botão dependendo do tema atual
    if (document.body.classList.contains('light-theme')) {
        themeToggle.textContent = '🌙 Tema Escuro';
    } else {
        themeToggle.textContent = '☀️ Tema Claro';
    }
});
