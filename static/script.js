// Função para mostrar mensagens
function mostrarMensagem(texto, tipo) {
    const mensagem = document.getElementById('mensagem');
    mensagem.textContent = texto;
    mensagem.className = `mensagem ${tipo}`;
    mensagem.style.display = 'block';
    
    // Esconder mensagem após 5 segundos
    setTimeout(() => {
        mensagem.style.display = 'none';
    }, 5000);
}

// Função para cadastrar movimentação
document.getElementById('estoqueForm').addEventListener('submit', async function(e) {
    e.preventDefault(); // Impede o envio normal do formulário
    
    // Pegar dados do formulário
    const dados = {
        nome_usuario: document.getElementById('nome_usuario').value,
        nome_produto: document.getElementById('nome_produto').value,
        quantidade_entrada: document.getElementById('quantidade_entrada').value || '0',
        quantidade_saida: document.getElementById('quantidade_saida').value || '0'
    };
    
    // Validações básicas
    if (!dados.nome_usuario || !dados.nome_produto) {
        mostrarMensagem('Por favor, preencha o nome do usuário e do produto!', 'erro');
        return;
    }
    
    if (parseInt(dados.quantidade_entrada) === 0 && parseInt(dados.quantidade_saida) === 0) {
        mostrarMensagem('Informe pelo menos uma quantidade (entrada ou saída)!', 'erro');
        return;
    }
    
    try {
        // Enviar dados para o servidor
        const response = await fetch('/cadastrar', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(dados)
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            mostrarMensagem(resultado.message, 'sucesso');
            // Limpar formulário
            document.getElementById('estoqueForm').reset();
            // NÃO recarrega automaticamente,  só quando clicar no botão
        } else {
            mostrarMensagem(resultado.message, 'erro');
        }
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao cadastrar movimentação!', 'erro');
    }
});

// Função para carregar e exibir o estoque
async function carregarEstoque() {
    try {
        const response = await fetch('/estoque');
        const resultado = await response.json();
        
        if (resultado.success) {
            const tabela = document.getElementById('tabelaEstoque');
            const corpoTabela = document.getElementById('corpoTabela');
            
            // Limpar tabela
            corpoTabela.innerHTML = '';
            
            // Preencher tabela com dados
            resultado.data.forEach(item => {
                const linha = document.createElement('tr');
                linha.innerHTML = `
                    <td>${item.id}</td>
                    <td>${item.usuario}</td>
                    <td>${item.produto}</td>
                    <td>${item.entrada}</td>
                    <td>${item.saida}</td>
                    <td>${item.data}</td>
                    <td><button class="btn-excluir" onclick="excluirRegistro(${item.id})">🗑️ Excluir</button></td>
                `;
                corpoTabela.appendChild(linha);
            });
            
            // Mostrar tabela
            tabela.style.display = 'block';
            
            if (resultado.data.length === 0) {
                mostrarMensagem('Nenhuma movimentação encontrada!', 'erro');
            }
            
        } else {
            mostrarMensagem(resultado.message, 'erro');
        }
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao carregar dados do estoque!', 'erro');
    }
}

// Função para excluir registro
async function excluirRegistro(id) {
    if (!confirm('Tem certeza que deseja excluir este registro?')) {
        return;
    }
    
    try {
        const response = await fetch(`/excluir/${id}`, {
            method: 'DELETE'
        });
        
        const resultado = await response.json();
        
        if (resultado.success) {
            mostrarMensagem(resultado.message, 'sucesso');
            // Recarregar tabela
            carregarEstoque();
        } else {
            mostrarMensagem(resultado.message, 'erro');
        }
        
    } catch (error) {
        console.error('Erro:', error);
        mostrarMensagem('Erro ao excluir registro!', 'erro');
    }
}

// Função para validar apenas números nos campos de quantidade
document.getElementById('quantidade_entrada').addEventListener('input', function() {
    if (this.value < 0) this.value = 0;
});

document.getElementById('quantidade_saida').addEventListener('input', function() {
    if (this.value < 0) this.value = 0;
});

// Mensagem de boas-vindas quando a página carrega
document.addEventListener('DOMContentLoaded', function() {
    console.log('Sistema de Controle de Estoque carregado com sucesso!');
});