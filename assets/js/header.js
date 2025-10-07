document.addEventListener("DOMContentLoaded", function() {
    // Busca o conteúdo do header.html a partir da raiz do projeto
    fetch('../pages/header.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar o cabeçalho: ' + response.statusText);
            }
            return response.text();
        })
        .then(data => {
            // Insere o conteúdo do cabeçalho no elemento com id "main-header"
            const headerElement = document.querySelector('main-header');
            if (headerElement) {
                headerElement.innerHTML = data;
            }
        })
        .catch(error => {
            console.error('Falha ao buscar o cabeçalho:', error);
        });
});
