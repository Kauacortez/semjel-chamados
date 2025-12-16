// auth.js - Sistema de autenticação SEMJEL

document.addEventListener('DOMContentLoaded', function() {
    // Elementos do DOM
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const togglePassword = document.getElementById('togglePassword');
    const messageBox = document.getElementById('messageBox');
    const messageText = document.getElementById('messageText');
    const messageIcon = document.getElementById('messageIcon');
    
    // Verificar se já está logado
    checkLoginStatus();
    
    // Mostrar/ocultar senha
    if (togglePassword) {
        togglePassword.addEventListener('click', function() {
            const type = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
            senhaInput.setAttribute('type', type);
            this.classList.toggle('fa-eye');
            this.classList.toggle('fa-eye-slash');
        });
    }
    
    // Auto-preenchimento para desenvolvimento
    autoFillForDevelopment();
    
    // Submissão do formulário
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const senha = senhaInput.value;
            
            // Validação básica
            if (!email || !senha) {
                showMessage('Por favor, preencha todos os campos.', 'error');
                return;
            }
            
            // Validação de email SEMJEL (opcional)
            if (!email.endsWith('@semjel.gov.br') && !email.endsWith('@prefeitura.sp.gov.br')) {
                showMessage('Use seu email institucional (@semjel.gov.br).', 'warning');
            }
            
            // Mostrar carregamento
            const submitBtn = loginForm.querySelector('.login-btn');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Autenticando...';
            submitBtn.disabled = true;
            
            try {
                // Simulação de login (substituir por API real depois)
                await simulateLogin(email, senha);
                
                // Salvar sessão
                localStorage.setItem('semjel_logged_in', 'true');
                localStorage.setItem('semjel_user_email', email);
                localStorage.setItem('semjel_user_name', email.split('@')[0].replace('.', ' '));
                
                // Mensagem de sucesso
                showMessage('Login realizado com sucesso! Redirecionando...', 'success');
                
                // Redirecionar após delay
                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 1500);
                
            } catch (error) {
                showMessage(error.message || 'Erro na autenticação. Tente novamente.', 'error');
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        });
    }
    
    // Função para verificar status de login
    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('semjel_logged_in');
        const currentPage = window.location.pathname;
        
        // Se estiver na página de login mas já logado, redireciona
        if (isLoggedIn === 'true' && currentPage.includes('index.html')) {
            window.location.href = 'dashboard.html';
        }
        
        // Se estiver em página protegida mas não logado, redireciona para login
        const protectedPages = ['dashboard.html', 'novo-chamado.html'];
        const isProtectedPage = protectedPages.some(page => currentPage.includes(page));
        
        if (isProtectedPage && isLoggedIn !== 'true') {
            window.location.href = 'index.html';
        }
    }
    
    // Função para mostrar mensagens
    function showMessage(text, type = 'info') {
        messageText.textContent = text;
        
        // Ícone baseado no tipo
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        messageIcon.className = icons[type] || icons.info;
        messageIcon.style.color = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        }[type];
        
        // Mostrar caixa
        messageBox.classList.remove('hidden');
        
        // Auto-esconder após 5 segundos
        setTimeout(() => {
            messageBox.classList.add('hidden');
        }, 5000);
    }
    
    // Simulação de login (substituir por API real)
    function simulateLogin(email, senha) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Credenciais de teste
                const testCredentials = {
                    'ti@semjel.gov.br': 'semjel123',
                    'admin@semjel.gov.br': 'admin123',
                    'usuario@semjel.gov.br': 'usuario123'
                };
                
                if (testCredentials[email] && testCredentials[email] === senha) {
                    resolve({ success: true, user: { email, name: email.split('@')[0] } });
                } else if (email.includes('@semjel.gov.br')) {
                    // Para qualquer email @semjel.gov.br, aceita qualquer senha em dev
                    resolve({ success: true, user: { email, name: email.split('@')[0] } });
                } else {
                    reject(new Error('Email ou senha incorretos.'));
                }
            }, 1000); // Simular delay de rede
        });
    }
    
    // Auto-preenchimento apenas em desenvolvimento
    function autoFillForDevelopment() {
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            emailInput.value = 'ti@semjel.gov.br';
            senhaInput.value = 'semjel123';
        }
    }
});

// Função global para logout
function logout() {
    if (confirm('Deseja realmente sair do sistema?')) {
        localStorage.removeItem('semjel_logged_in');
        localStorage.removeItem('semjel_user_email');
        localStorage.removeItem('semjel_user_name');
        window.location.href = 'index.html';
    }
}