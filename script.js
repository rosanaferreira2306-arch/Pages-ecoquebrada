// ================================
// EcoQuebrada - Minha Conta
// ================================

// Dados do usuário
const usuario = {
    nome: "@Usuário",
    nivel: 2,
    pontos: 145,
    proximoNivel: 400
};

// Atualiza a barra de progresso
function atualizarBarra() {
    const progresso = document.querySelector(".progresso");

    if (!progresso) return;

    const porcentagem = (usuario.pontos / usuario.proximoNivel) * 100;

    progresso.style.width = porcentagem + "%";
}

// Atualiza os dados da tela
function atualizarPerfil() {

    const nome = document.querySelector(".perfil h3");
    const nivel = document.querySelector(".nivel-card h1");
    const pontos = document.querySelectorAll(".pontos span");

    if(nome) nome.innerHTML = usuario.nome;

    if(nivel) nivel.innerHTML = "Nível " + usuario.nivel;

    if(pontos.length >= 2){

        pontos[0].innerHTML = usuario.pontos;

        pontos[1].innerHTML = usuario.proximoNivel;

    }

}

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-6px)";
        card.style.boxShadow = "0 10px 20px rgba(0,0,0,.15)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";
        card.style.boxShadow = "";

    });

});

window.onload = () => {

    atualizarPerfil();

    atualizarBarra();

};