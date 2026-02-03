const API_URL = "/api/templates";
const templatesContainer = document.getElementById("templatesContainer");

// Função para buscar templates da API
async function fetchTemplates() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Erro ao carregar templates");

    const templates = await response.json();
    renderTemplates(templates);
  } catch (error) {
    console.error("Erro:", error);
    templatesContainer.innerHTML = `
            <div class="error-message">
                <h3>Erro ao carregar templates</h3>
                <p>${error.message}</p>
            </div>
        `;
  }
}

// Função para renderizar os cards
function renderTemplates(templates) {
  templatesContainer.innerHTML = "";

  templates.forEach((template) => {
    const card = document.createElement("div");
    card.className = "template-card";

    // Usar imagem padrão se não houver
    const imgSrc =
      template.img_template ||
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=200&fit=crop";

    card.innerHTML = `
            <img src="${imgSrc}" alt="${template.nome_do_template}" class="template-img">
            <div class="template-info">
                <h3 class="template-name">${template.nome_do_template}</h3>
                <div class="code-buttons">
                    <button class="btn html-btn" onclick="copyCode(${template.id}, 'html')">
                        <i class="fab fa-html5"></i> Copiar HTML
                    </button>
                    <button class="btn css-btn" onclick="copyCode(${template.id}, 'css')">
                        <i class="fab fa-css3-alt"></i> Copiar CSS
                    </button>
                    <button class="btn js-btn" onclick="copyCode(${template.id}, 'js')">
                        <i class="fab fa-js"></i> Copiar JS
                    </button>
                </div>
            </div>
        `;

    templatesContainer.appendChild(card);
  });
}

// Função para copiar código
async function copyCode(templateId, type) {
  try {
    const response = await fetch(`${API_URL}/${templateId}/code/${type}`);
    if (!response.ok) throw new Error("Erro ao buscar código");

    const data = await response.json();
    const code = data.code;

    // Usar a Clipboard API
    await navigator.clipboard.writeText(code);

    // Feedback visual
    const button = event.target.closest(".btn");
    const originalText = button.innerHTML;
    button.innerHTML = `<i class="fas fa-check"></i> Copiado!`;
    button.classList.add("copied");

    setTimeout(() => {
      button.innerHTML = originalText;
      button.classList.remove("copied");
    }, 2000);
  } catch (error) {
    console.error("Erro ao copiar:", error);
    alert("Erro ao copiar o código. Verifique o console para mais detalhes.");
  }
}

// Carregar templates ao iniciar
document.addEventListener("DOMContentLoaded", fetchTemplates);
