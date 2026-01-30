// dashboard.js - Lógica do dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Verificar autenticação
    if (!localStorage.getItem('semjel_logged_in')) {
        window.location.href = 'index.html';
        return;
    }
    
    // Carregar nome do usuário
    const userName = localStorage.getItem('semjel_user_name') || 'Usuário';
    document.getElementById('userName').textContent = userName;
    
    // Dados simulados
    const chamados = [
        { id: 'CH-001', titulo: 'Computador não liga', status: 'aberto', data: '25/11/2024' },
        { id: 'CH-002', titulo: 'Internet lenta', status: 'andamento', data: '24/11/2024' },
        { id: 'CH-003', titulo: 'Impressora offline', status: 'resolvido', data: '23/11/2024' }
    ];
    
    // Atualizar contadores
    document.getElementById('countAbertos').textContent = 
        chamados.filter(c => c.status === 'aberto').length;
    
    // Renderizar tabela
    const tabela = document.getElementById('tabelaChamados').getElementsByTagName('tbody')[0];
    tabela.innerHTML = '';
    
    chamados.forEach(chamado => {
        const row = tabela.insertRow();
        row.innerHTML = `
            <td>${chamado.id}</td>
            <td>${chamado.titulo}</td>
            <td><span class="status-${chamado.status}">${chamado.status}</span></td>
            <td><button onclick="verDetalhes('${chamado.id}')">Ver</button></td>
        `;
    });
});