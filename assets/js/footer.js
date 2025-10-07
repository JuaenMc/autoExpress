document.addEventListener("DOMContentLoaded", function() {
    // Busca o conteúdo do footer.html a partir da raiz do projeto
    fetch('../pages/footer.html')
        .then(response => {
            if (!response.ok) {
                throw new Error('Erro ao carregar o rodapé: ' + response.statusText);
            }
            return response.text();
        })
        .then(data => {
            // Insere o conteúdo do rodapé no elemento com id "main-footer"
            const footerElement = document.querySelector('main-footer');
            if (footerElement) {
                footerElement.innerHTML = data;
            }
        })
        .catch(error => {
            console.error('Falha ao buscar o rodapé:', error);
        });
});
