// js/novo-chamado.js - Lógica do formulário de novo chamado

// Variáveis globais
let files = [];
let formData = {};

// Quando a página carregar
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação
    if (!localStorage.getItem('semjel_logged_in')) {
        window.location.href = 'index.html';
        return;
    }
    
    // Carregar nome do usuário
    const userName = localStorage.getItem('semjel_user_name') || 'Usuário SEMJEL';
    document.getElementById('userName').textContent = userName;
    
    // Configurar upload de arquivos
    setupFileUpload();
    
    // Configurar envio do formulário
    document.getElementById('formNovoChamado').addEventListener('submit', handleSubmit);
    
    // Auto-preenchimento para desenvolvimento
    if (window.location.hostname === 'localhost' || window.location.hostname.includes('192.168.')) {
        autoFillForDevelopment();
    }
});

// Configurar upload de arquivos
function setupFileUpload() {
    const fileInput = document.getElementById('fileInput');
    const uploadArea = document.getElementById('uploadArea');
    
    fileInput.addEventListener('change', function(e) {
        if (e.target.files.length) {
            handleFiles(e.target.files);
        }
    });
    
    // Arrastar e soltar
    uploadArea.addEventListener('dragover', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = '#0066cc';
        uploadArea.style.background = '#f0f7ff';
    });
    
    uploadArea.addEventListener('dragleave', function() {
        uploadArea.style.borderColor = '#ddd';
        uploadArea.style.background = '#fafafa';
    });
    
    uploadArea.addEventListener('drop', function(e) {
        e.preventDefault();
        uploadArea.style.borderColor = '#ddd';
        uploadArea.style.background = '#fafafa';
        
        if (e.dataTransfer.files.length) {
            handleFiles(e.dataTransfer.files);
        }
    });
}

// Processar arquivos selecionados
function handleFiles(newFiles) {
    const maxSize = 5 * 1024 * 1024; // 5MB
    
    for (let file of newFiles) {
        if (file.size > maxSize) {
            showMessage(`O arquivo "${file.name}" excede 5MB.`, 'error');
            continue;
        }
        
        // Validar tipo
        const validTypes = ['image/jpeg', 'image/png', 'application/pdf'];
        if (!validTypes.includes(file.type)) {
            showMessage(`"${file.name}" não é JPG, PNG ou PDF.`, 'error');
            continue;
        }
        
        files.push(file);
    }
    
    updateFileList();
}

// Atualizar lista de arquivos
function updateFileList() {
    const fileList = document.getElementById('fileList');
    fileList.innerHTML = '';
    
    if (files.length === 0) {
        return;
    }
    
    files.forEach((file, index) => {
        const fileSize = (file.size / (1024 * 1024)).toFixed(2);
        const fileItem = document.createElement('div');
        fileItem.className = 'file-item';
        fileItem.innerHTML = `
            <div class="file-name">
                <i class="fas fa-file"></i>
                <span>${file.name}</span>
                <small>(${fileSize} MB)</small>
            </div>
            <button class="file-remove" onclick="removerArquivo(${index})">
                <i class="fas fa-times"></i>
            </button>
        `;
        fileList.appendChild(fileItem);
    });
}

// Remover arquivo
function removerArquivo(index) {
    if (confirm('Remover este arquivo?')) {
        files.splice(index, 1);
        updateFileList();
    }
}

// Validar formulário
function validateForm() {
    const required = ['titulo', 'categoria', 'prioridade', 'setor', 'descricao'];
    let isValid = true;
    
    required.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (!field.value.trim()) {
            field.style.borderColor = '#dc3545';
            isValid = false;
        } else {
            field.style.borderColor = '#ddd';
        }
    });
    
    if (!isValid) {
        showMessage('Preencha todos os campos obrigatórios!', 'error');
    }
    
    return isValid;
}

// Auto-preenchimento para desenvolvimento
function autoFillForDevelopment() {
    document.getElementById('titulo').value = 'Computador não está ligando';
    document.getElementById('descricao').value = 'O computador da mesa 5 não liga desde ontem. Já verifiquei o cabo de força e a tomada.';
    document.getElementById('telefone').value = '1234';
}

// Manipular envio do formulário
function handleSubmit(e) {
    e.preventDefault();
    
    if (!validateForm()) {
        return;
    }
    
    // Coletar dados
    formData = {
        titulo: document.getElementById('titulo').value,
        categoria: document.getElementById('categoria').value,
        prioridade: document.getElementById('prioridade').value,
        setor: document.getElementById('setor').value,
        descricao: document.getElementById('descricao').value,
        telefone: document.getElementById('telefone').value,
        notificarEmail: document.getElementById('notificarEmail').checked,
        notificarWhatsapp: document.getElementById('notificarWhatsapp').checked,
        arquivos: files.length
    };
    
    // Mostrar preview
    previewChamado();
}

// Mostrar preview do chamado
function previewChamado() {
    const categorias = {
        hardware: '🖥️ Hardware',
        software: '💿 Software',
        rede: '🌐 Rede/Internet',
        impressora: '🖨️ Impressora',
        periferico: '⌨️ Periféricos',
        email: '📧 Email',
        outros: '❓ Outros'
    };
    
    const prioridades = {
        baixa: '🟢 Baixa',
        normal: '🟡 Normal',
        alta: '🟠 Alta',
        urgente: '🔴 Urgente'
    };
    
    const previewHTML = `
        <div class="preview-section">
            <h4><i class="fas fa-info-circle"></i> Informações Básicas</h4>
            <p><strong>Título:</strong> ${formData.titulo}</p>
            <p><strong>Categoria:</strong> ${categorias[formData.categoria] || formData.categoria}</p>
            <p><strong>Prioridade:</strong> ${prioridades[formData.prioridade] || formData.prioridade}</p>
            <p><strong>Setor:</strong> ${formData.setor}</p>
        </div>
        
        <div class="preview-section">
            <h4><i class="fas fa-align-left"></i> Descrição</h4>
            <p>${formData.descricao.replace(/\n/g, '<br>')}</p>
        </div>
        
        <div class="preview-section">
            <h4><i class="fas fa-paperclip"></i> Anexos</h4>
            <p>${formData.arquivos > 0 ? `${formData.arquivos} arquivo(s) anexado(s)` : 'Nenhum arquivo anexado'}</p>
        </div>
        
        <div class="preview-section">
            <h4><i class="fas fa-phone-alt"></i> Contato</h4>
            <p><strong>Telefone/Ramal:</strong> ${formData.telefone || 'Não informado'}</p>
            <p><strong>Notificações:</strong> 
                ${formData.notificarEmail ? 'Email ✓ ' : ''}
                ${formData.notificarWhatsapp ? 'WhatsApp ✓' : ''}
                ${!formData.notificarEmail && !formData.notificarWhatsapp ? 'Nenhuma' : ''}
            </p>
        </div>
        
        <div class="preview-notice">
            <p><i class="fas fa-exclamation-circle"></i> Após enviar, você receberá um número de protocolo para acompanhamento.</p>
        </div>
    `;
    
    document.getElementById('previewBody').innerHTML = previewHTML;
    document.getElementById('previewModal').classList.remove('hidden');
}

// Fechar preview
function fecharPreview() {
    document.getElementById('previewModal').classList.add('hidden');
}

// Enviar chamado
function enviarChamado() {
    const submitBtn = document.querySelector('.btn-primary');
    const originalText = submitBtn.innerHTML;
    
    // Mostrar loading
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    // Simular envio (substituir por API real depois)
    setTimeout(() => {
        // Sucesso
        showMessage('✅ Chamado criado com sucesso! Protocolo: CH-' + new Date().getFullYear() + '-' + Math.floor(Math.random() * 1000), 'success');
        
        // Limpar formulário
        document.getElementById('formNovoChamado').reset();
        files = [];
        updateFileList();
        
        // Restaurar botão
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Fechar preview
        fecharPreview();
        
        // Redirecionar após 3 segundos
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 3000);
        
    }, 2000);
}

// Mostrar mensagens
function showMessage(text, type = 'info') {
    const messageBox = document.getElementById('messageBox');
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        warning: 'fas fa-exclamation-triangle',
        info: 'fas fa-info-circle'
    };
    
    messageBox.innerHTML = `
        <i class="${icons[type]}" style="color: ${colors[type]}; margin-right: 10px;"></i>
        ${text}
    `;
    messageBox.className = 'message-box show';
    
    setTimeout(() => {
        messageBox.className = 'message-box';
    }, 5000);
}