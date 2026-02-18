/* ---------------- JS: js/script.js ---------------- */

function sendForm() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  if(!name || !email){
    alert('Preencha nome e e-mail!');
    return;
  }
  alert('Mensagem simulada enviada com sucesso!');
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('message').value = '';
}

// 1. Efeito de Máquina de Escrever
const textElement = document.querySelector(".highlight");
const text = "[Seu Nome]"; // Substitua pelo seu nome
let index = 0;

function typeWriter() {
    if (index < text.length) {
        textElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 150); // Velocidade da digitação
    }
}

// 2. Mudar Header ao Rolar a Página
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.background = "rgba(15, 23, 42, 0.95)";
        header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.5)";
    } else {
        header.style.background = "rgba(15, 23, 42, 0.9)";
        header.style.boxShadow = "none";
    }
});

// Iniciar funções ao carregar a página
window.onload = () => {
    // Limpamos o texto inicial do HTML para o efeito começar do zero
    textElement.innerHTML = "";
    typeWriter();
};

// Manipulação do Formulário
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Impede o recarregamento da página

    // Captura os valores (você poderia enviar isso para uma API)
    const nome = document.getElementById('nome').value;
    
    // Feedback visual simples
    alert(`Obrigado pelo contato, ${nome}! Esta é uma simulação. Em breve você pode conectar isso a um serviço real como o Formspree.`);
    
    form.reset(); // Limpa os campos
});