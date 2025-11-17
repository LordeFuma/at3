
const login = document.getElementById("login");
const senha = document.getElementById("senha");
const botao = document.getElementById("btnEntrar");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", function () {

    const usuarioCorreto = "leo";
    const senhaCorreta = "123";

    if (login.value === usuarioCorreto && senha.value === senhaCorreta) {
        mensagem.innerHTML = `
            <div class="alert alert-success">Login realizado com sucesso!</div>`;

    } else {
        mensagem.innerHTML = `
            <div class="alert alert-danger">Usuário ou senha incorretos!</div>`;
    }
});
