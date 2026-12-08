const FormContato = document.getElementById("FormContato");

const Feedback = document.getElementById("FeedBackContato");

FormContato.addEventListener("submit", (event) => {
    //Impedir da pagina recarregar sem informações
     event.preventDefault();

     const nome = document.getElementById("nomeVisitante").value.trim();
     const mensagem = document.getElementById("msgVisitante").value.trim();

     //validador para verificar se o campo ta vazio ou não
     if(nome === "" && mensagem === ""){
        Feedback.textContent = 'Coloque aqui seu nome!';
        Feedback.style.color = "red";
        console.log("invalido coloque nomes!");
        return;
     }
     //formatar campo Github
     const Github = "erickk17";
     const textoFormatado = "aqui vai ter tudo sobre";
     

     //formato url do whatsapp
     const UrlGithub = `https://github.com/?Meu_Portifolio=${Github}&$texto=${encodeURIComponent(textoFormatado)}`;

Feedback.textContent = "redirecionando para o portifolio no github...";
Feedback.style.color = "#4ade80";

window.open(UrlGithub, "_blank");
FormContato.reset();
});