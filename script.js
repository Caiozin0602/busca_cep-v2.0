// Função principal

function buscarCep(event){
    event.preventDefault() //Não atualiza a pagina, apenas as informaçoes.

    let cep = document.getElementById("cep").value 

    document.getElementById("resultado").innerHTML = "<p>Estamos buscando seu <strong>CEP</strong>, aguarde...</p>"

    //Fecht faz a requisição na API, nesse caso, na API ViaCEP
    fetch("https://viacep.com.br/ws/" + cep + "/json/")

    .then(resposta => resposta.json())

    .then(dados => {
        if(dados.error){
            document.getElementById("resultado").innerHTML = "<p><strong>CEP</strong> não encontrado, por favor, digite novamente o cep.</p>"
            return;
        }

        document.getElementById("resultado").innerHTML = `Rua, ${dados.logradouro}. Bairro, ${dados.bairro}. Cidade, ${dados.localidade}. Estado, ${estado}. Cep, ${dados.cep}.`;
    })

    .catch (() => {
        document.getElementById("resultado").innerHTML = "<p><strong>ERROR 404 NOT FOUND</strong></p>";
    })
}