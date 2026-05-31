function calcularTotal() {

    let produto = document.getElementById("produto").value;

    let quantidade = document.getElementById("quantidade").value;

    let preco = document.getElementById("preco").value;

    let total = quantidade * preco;

    let mensagem = "Pedido de '" + produto + "': R$" + total;

    document.getElementById("resultado").innerHTML = mensagem;

}