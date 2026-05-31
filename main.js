// 2.1 Seletores dos elementos de entrada (Inputs e Form)
const form = document.querySelector('#post-form');
const tituloInput = document.querySelector('#titulo');
const conteudoInput = document.querySelector('#conteudo');

// Seletores dos elementos de saída (Onde o resultado será renderizado)
const tituloRenderizar = document.querySelector('#renderizador-titulo');
const conteudoRenderizar = document.querySelector('#renderizador-conteudo');

// 2.2 Adicionando o evento de submit no formulário
form.addEventListener('submit', function(event) {
    // 2.3 Previne o comportamento padrão de recarregar a página
    event.preventDefault();

    // 2.4 Montando o objeto exatamente com a estrutura solicitada
    const data = {
        title: tituloInput.value,
        body: conteudoInput.value,
        userId: 1
    };

    // Configuração do Fetch para a API aberta JSONPlaceholder
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro ao tentar criar o post');
        }
        return response.json();
    })
    .then(jsonRetornado => {
        // 2.4.1 O segundo then onde a mágica acontece!
        // Renderizando na tela o que foi retornado da API
        tituloRenderizar.innerHTML = jsonRetornado.title;
        conteudoRenderizar.innerHTML = jsonRetornado.body;

        // Opcional: Limpa os campos do formulário após o sucesso
        form.reset();
        
        console.log('Sucesso! Resposta da API:', jsonRetornado);
    })
    .catch(error => {
        console.error('Houve um problema com a requisição:', error);
        alert('Não foi possível enviar o post. Tente novamente.');
    });
});