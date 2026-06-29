// Aguarda o DOM estar completamente carregado para ativar os scripts
document.addEventListener("DOMContentLoaded", function() {
    
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("formFeedback");

    // Intercepta o evento de submit do formulário
    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Impede o recarregamento padrão da página

        // Captura os valores digitados limpos (sem espaços extras)
        const nome = document.getElementById("nome").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensagem = document.getElementById("mensagem").value.trim();

        // Limpa classes de feedback anteriores
        feedback.className = "feedback-message";
        feedback.textContent = "";

        // 1. VALIDAÇÃO: Verifica se algum campo está vazio
        if (nome === "" || email === "" || mensagem === "") {
            feedback.textContent = "Por favor, preencha todos os campos obrigatórios.";
            feedback.classList.add("error");
            return; // Interrompe a execução
        }

        // 2. VALIDAÇÃO: Validação de estrutura de e-mail por Regex básica
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            feedback.textContent = "Por favor, insira um endereço de e-mail válido.";
            feedback.classList.add("error");
            return;
        }

        // 3. SIMULAÇÃO DE ENVIO COM SUCESSO
        feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso (Simulação).`;
        feedback.classList.add("success");

        // Limpa os campos do formulário após o sucesso
        form.reset();
    });
});