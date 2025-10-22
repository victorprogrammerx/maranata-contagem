// Função para calcular totais automaticamente
function calculateTotals() {
    // Obter valores dos membros
    const membrosAdultos = parseInt(document.getElementById('membros-adultos').value) || 0;
    const membrosAdolescentes = parseInt(document.getElementById('membros-adolescentes').value) || 0;
    const membrosIntermediarios = parseInt(document.getElementById('membros-intermediarios').value) || 0;
    const membrosCriancas = parseInt(document.getElementById('membros-criancas').value) || 0;
    
    // Obter valores dos visitantes
    const visitantesAdultos = parseInt(document.getElementById('visitantes-adultos').value) || 0;
    const visitantesAdolescentes = parseInt(document.getElementById('visitantes-adolescentes').value) || 0;
    const visitantesIntermediarios = parseInt(document.getElementById('visitantes-intermediarios').value) || 0;
    const visitantesCriancas = parseInt(document.getElementById('visitantes-criancas').value) || 0;
    
    // Calcular totais
    const totalMembros = membrosAdultos + membrosAdolescentes + membrosIntermediarios + membrosCriancas;
    const totalVisitantes = visitantesAdultos + visitantesAdolescentes + visitantesIntermediarios + visitantesCriancas;
    const totalGeral = totalMembros + totalVisitantes;
    
    // Atualizar campos de total
    document.getElementById('total-membros').value = totalMembros;
    document.getElementById('total-visitantes').value = totalVisitantes;
    document.getElementById('total-geral').value = totalGeral;
    
    // Salvar dados automaticamente no localStorage
    saveDataToStorage();
}

// Função para limpar formulário
function resetForm() {
    if (confirm('Tem certeza que deseja limpar todos os dados?')) {
        // Limpar todos os campos de entrada
        const inputs = document.querySelectorAll('input[type="number"]:not([readonly])');
        inputs.forEach(input => {
            input.value = 0;
        });
        
        // Limpar seleção de polo
        const radioButtons = document.querySelectorAll('input[type="radio"]');
        radioButtons.forEach(radio => {
            radio.checked = false;
        });
        
        // Limpar campo do responsável
        document.getElementById('responsavel').value = '';
        
        // Recalcular totais
        calculateTotals();
        
        // Limpar dados salvos
        localStorage.removeItem('maranataEventData');
        
        alert('Formulário limpo com sucesso!');
    }
}

// Função para salvar dados
function saveData() {
    const data = {
        polo: document.querySelector('input[name="polo"]:checked')?.value || '',
        responsavel: document.getElementById('responsavel').value || '',
        membros: {
            adultos: parseInt(document.getElementById('membros-adultos').value) || 0,
            adolescentes: parseInt(document.getElementById('membros-adolescentes').value) || 0,
            intermediarios: parseInt(document.getElementById('membros-intermediarios').value) || 0,
            criancas: parseInt(document.getElementById('membros-criancas').value) || 0,
            total: parseInt(document.getElementById('total-membros').value) || 0
        },
        visitantes: {
            adultos: parseInt(document.getElementById('visitantes-adultos').value) || 0,
            adolescentes: parseInt(document.getElementById('visitantes-adolescentes').value) || 0,
            intermediarios: parseInt(document.getElementById('visitantes-intermediarios').value) || 0,
            criancas: parseInt(document.getElementById('visitantes-criancas').value) || 0,
            total: parseInt(document.getElementById('total-visitantes').value) || 0
        },
        totalGeral: parseInt(document.getElementById('total-geral').value) || 0,
        timestamp: new Date().toLocaleString('pt-BR')
    };
    
    // Salvar no localStorage
    localStorage.setItem('maranataEventData', JSON.stringify(data));
    
    // Criar e baixar arquivo JSON
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `maranata_evento_${data.timestamp.replace(/[\/\s:]/g, '_')}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    alert('Dados salvos com sucesso!');
}

// Função para salvar dados automaticamente no localStorage
function saveDataToStorage() {
    const data = {
        polo: document.querySelector('input[name="polo"]:checked')?.value || '',
        responsavel: document.getElementById('responsavel').value || '',
        membros: {
            adultos: parseInt(document.getElementById('membros-adultos').value) || 0,
            adolescentes: parseInt(document.getElementById('membros-adolescentes').value) || 0,
            intermediarios: parseInt(document.getElementById('membros-intermediarios').value) || 0,
            criancas: parseInt(document.getElementById('membros-criancas').value) || 0,
            total: parseInt(document.getElementById('total-membros').value) || 0
        },
        visitantes: {
            adultos: parseInt(document.getElementById('visitantes-adultos').value) || 0,
            adolescentes: parseInt(document.getElementById('visitantes-adolescentes').value) || 0,
            intermediarios: parseInt(document.getElementById('visitantes-intermediarios').value) || 0,
            criancas: parseInt(document.getElementById('visitantes-criancas').value) || 0,
            total: parseInt(document.getElementById('total-visitantes').value) || 0
        },
        totalGeral: parseInt(document.getElementById('total-geral').value) || 0,
        timestamp: new Date().toLocaleString('pt-BR')
    };
    
    localStorage.setItem('maranataEventData', JSON.stringify(data));
}

// Função para carregar dados salvos
function loadSavedData() {
    const savedData = localStorage.getItem('maranataEventData');
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            
            // Carregar seleção de polo
            if (data.polo) {
                const poloRadio = document.querySelector(`input[name="polo"][value="${data.polo}"]`);
                if (poloRadio) {
                    poloRadio.checked = true;
                }
            }
            
            // Carregar nome do responsável
            if (data.responsavel) {
                document.getElementById('responsavel').value = data.responsavel;
            }
            
            // Carregar dados dos membros
            if (data.membros) {
                document.getElementById('membros-adultos').value = data.membros.adultos || 0;
                document.getElementById('membros-adolescentes').value = data.membros.adolescentes || 0;
                document.getElementById('membros-intermediarios').value = data.membros.intermediarios || 0;
                document.getElementById('membros-criancas').value = data.membros.criancas || 0;
            }
            
            // Carregar dados dos visitantes
            if (data.visitantes) {
                document.getElementById('visitantes-adultos').value = data.visitantes.adultos || 0;
                document.getElementById('visitantes-adolescentes').value = data.visitantes.adolescentes || 0;
                document.getElementById('visitantes-intermediarios').value = data.visitantes.intermediarios || 0;
                document.getElementById('visitantes-criancas').value = data.visitantes.criancas || 0;
            }
            
            // Recalcular totais
            calculateTotals();
            
            console.log('Dados carregados com sucesso!');
        } catch (error) {
            console.error('Erro ao carregar dados salvos:', error);
        }
    }
}

// Função para imprimir relatório
function printReport() {
    const polo = document.querySelector('input[name="polo"]:checked');
    if (!polo) {
        alert('Por favor, selecione um polo antes de imprimir o relatório.');
        return;
    }
    
    const poloName = polo.value === 'bela-aurora-2' ? 'BELA AURORA 2' : 'BELA AURORA 6';
    const responsavel = document.getElementById('responsavel').value || 'Não informado';
    
    // Criar janela de impressão
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8">
            <title>Relatório - Igreja Cristã Maranata</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .header h1 { color: #2c3e50; margin-bottom: 10px; }
                .header h2 { color: #3498db; margin-bottom: 5px; }
                .section { margin-bottom: 25px; }
                .section h3 { background: #f8f9fa; padding: 10px; border-left: 5px solid #3498db; }
                .data-table { width: 100%; border-collapse: collapse; margin-top: 15px; }
                .data-table th, .data-table td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                .data-table th { background: #f8f9fa; font-weight: bold; }
                .total-row { background: #e8f4fd; font-weight: bold; }
                .final-total { background: #27ae60; color: white; font-size: 1.2em; }
                .polo-info { background: #e8f4fd; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>IGREJA CRISTÃ MARANATA</h1>
                <h2>Seminário de Crianças, Intermediários e Adolescentes</h2>
                <h3>Outubro 2025</h3>
            </div>
            
            <div class="polo-info">
                <h3>Polo Selecionado: ${poloName}</h3>
                <h3>Responsável pela Contagem: ${responsavel}</h3>
                <p>Data do Relatório: ${new Date().toLocaleString('pt-BR')}</p>
            </div>
            
            <div class="section">
                <h3>MEMBROS DA IGREJA</h3>
                <table class="data-table">
                    <tr>
                        <th>Categoria</th>
                        <th>Quantidade</th>
                    </tr>
                    <tr>
                        <td>Adultos</td>
                        <td>${document.getElementById('membros-adultos').value}</td>
                    </tr>
                    <tr>
                        <td>Adolescentes</td>
                        <td>${document.getElementById('membros-adolescentes').value}</td>
                    </tr>
                    <tr>
                        <td>Intermediários</td>
                        <td>${document.getElementById('membros-intermediarios').value}</td>
                    </tr>
                    <tr>
                        <td>Crianças</td>
                        <td>${document.getElementById('membros-criancas').value}</td>
                    </tr>
                    <tr class="total-row">
                        <td><strong>Total Membros</strong></td>
                        <td><strong>${document.getElementById('total-membros').value}</strong></td>
                    </tr>
                </table>
            </div>
            
            <div class="section">
                <h3>VISITANTES DA IGREJA</h3>
                <table class="data-table">
                    <tr>
                        <th>Categoria</th>
                        <th>Quantidade</th>
                    </tr>
                    <tr>
                        <td>Adultos</td>
                        <td>${document.getElementById('visitantes-adultos').value}</td>
                    </tr>
                    <tr>
                        <td>Adolescentes</td>
                        <td>${document.getElementById('visitantes-adolescentes').value}</td>
                    </tr>
                    <tr>
                        <td>Intermediários</td>
                        <td>${document.getElementById('visitantes-intermediarios').value}</td>
                    </tr>
                    <tr>
                        <td>Crianças</td>
                        <td>${document.getElementById('visitantes-criancas').value}</td>
                    </tr>
                    <tr class="total-row">
                        <td><strong>Total Visitantes</strong></td>
                        <td><strong>${document.getElementById('total-visitantes').value}</strong></td>
                    </tr>
                </table>
            </div>
            
            <div class="section">
                <h3>TOTAL GERAL MEMBROS + VISITANTES</h3>
                <table class="data-table">
                    <tr class="final-total">
                        <td><strong>TOTAL GERAL</strong></td>
                        <td><strong>${document.getElementById('total-geral').value}</strong></td>
                    </tr>
                </table>
            </div>
        </body>
        </html>
    `);
    
    printWindow.document.close();
    printWindow.print();
}

// Event listeners para salvar automaticamente quando o polo é selecionado
document.addEventListener('DOMContentLoaded', function() {
    // Carregar dados salvos ao inicializar
    loadSavedData();
    
    // Adicionar listeners para os radio buttons do polo
    const poloRadios = document.querySelectorAll('input[name="polo"]');
    poloRadios.forEach(radio => {
        radio.addEventListener('change', saveDataToStorage);
    });
    
    // Adicionar listeners para todos os campos de entrada
    const numberInputs = document.querySelectorAll('input[type="number"]:not([readonly])');
    numberInputs.forEach(input => {
        input.addEventListener('input', calculateTotals);
        // Melhorar experiência em dispositivos móveis
        input.addEventListener('blur', calculateTotals);
    });
    
    // Adicionar listener para o campo do responsável
    const responsavelInput = document.getElementById('responsavel');
    if (responsavelInput) {
        responsavelInput.addEventListener('input', saveDataToStorage);
    }
    
    // Prevenir zoom em dispositivos iOS ao focar em inputs
    const inputs = document.querySelectorAll('input[type="number"], input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            if (window.innerWidth < 768) {
                setTimeout(() => {
                    this.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            }
        });
    });
    
    // Adicionar feedback visual para touch
    const touchElements = document.querySelectorAll('.polo-option, .btn, input[type="number"]');
    touchElements.forEach(element => {
        element.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        element.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

// Função para exportar dados como CSV
function exportToCSV() {
    const polo = document.querySelector('input[name="polo"]:checked');
    const poloName = polo ? (polo.value === 'bela-aurora-2' ? 'BELA AURORA 2' : 'BELA AURORA 6') : 'Não selecionado';
    const responsavel = document.getElementById('responsavel').value || 'Não informado';
    
    const csvContent = `Polo,${poloName}
Responsável,${responsavel}
Data,${new Date().toLocaleString('pt-BR')}

MEMBROS DA IGREJA
Categoria,Quantidade
Adultos,${document.getElementById('membros-adultos').value}
Adolescentes,${document.getElementById('membros-adolescentes').value}
Intermediários,${document.getElementById('membros-intermediarios').value}
Crianças,${document.getElementById('membros-criancas').value}
Total Membros,${document.getElementById('total-membros').value}

VISITANTES DA IGREJA
Categoria,Quantidade
Adultos,${document.getElementById('visitantes-adultos').value}
Adolescentes,${document.getElementById('visitantes-adolescentes').value}
Intermediários,${document.getElementById('visitantes-intermediarios').value}
Crianças,${document.getElementById('visitantes-criancas').value}
Total Visitantes,${document.getElementById('total-visitantes').value}

TOTAL GERAL
Total Geral,${document.getElementById('total-geral').value}`;
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `maranata_evento_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
