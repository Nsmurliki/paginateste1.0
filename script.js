/* function AddFuncionario() {
    const nomeFuncionario = document.getElementById("nomeFuncionario").value
    const linkImg = document.getElementById("linkImg").value

    if (nomeFuncionario == "" || linkImg == "") {
        window.alert("Digite todos os dados solicitados para a adição do funcionario!")
        return;
    }
    const novoPerfilHTML = `
        <div class="caixa">
        <div class="foto"> <img class="foto2" src="${linkImg}" alt="">
            <div class="nome">
                <h3>${nomeFuncionario}</h3>
            </div>
        </div>
    </div>
    `
    const listaFuncionarios = document.getElementById('listaFuncionarios');
    listaFuncionarios.insertAdjacentHTML('beforeend', novoPerfilHTML);
}
    */