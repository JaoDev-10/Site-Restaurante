document.addEventListener("DOMContentLoaded", () => {
  new Swiper(".swiper-banner", {
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    }
  });

  // Função para renderizar as avaliações na página inicial
  function renderHomepageReviews() {
    const reviewsWrapper = document.getElementById('lista-avaliacoes');
    const swiperContainer = document.querySelector('.swiper-avaliacoes');
    if (!reviewsWrapper || !swiperContainer) return false;

    const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];

    if (feedbacks.length === 0) {
      reviewsWrapper.innerHTML = '<p class="sem-avaliacoes">Ainda não há avaliações. Seja o primeiro a deixar um feedback!</p>';
      return false; // Indica que o swiper não deve ser inicializado
    }

    // Pega os 5 últimos feedbacks e inverte para mostrar o mais recente primeiro
    const recentFeedbacks = feedbacks.slice(-5).reverse();

    reviewsWrapper.innerHTML = recentFeedbacks.map(f => `
      <div class="swiper-slide">
        <div class="avaliacao-card">
          <i class="fas fa-quote-left"></i>
          <p>${f.feedback}</p>
          <h4>- ${f.name}</h4>
        </div>
      </div>
    `).join('');
    return true; // Indica que o swiper pode ser inicializado
  }

  // Renderiza as avaliações e inicializa o Swiper se houver avaliações
  if (renderHomepageReviews()) {
    new Swiper(".swiper-avaliacoes", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      autoplay: {
        delay: 4000, // 4 segundos
        disableOnInteraction: false,
      },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }
    });
  }
});

// Newsletter simples (simulação)
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterMessage = document.getElementById("newsletter-message");

newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();

  newsletterMessage.textContent = `Obrigado por assinar, ${newsletterEmail.value}!`;
  newsletterEmail.value = "";
});

const hamburguer = document.querySelector(".menu-hamburguer");
const menuMobile = document.querySelector(".menu-links-mobile");

hamburguer.addEventListener("click", () => {
    hamburguer.classList.toggle("active");
    menuMobile.classList.toggle("show");
});

// Abrir/Fechar Modal de Feedback
const feedbackModal = document.getElementById('feedbackModal');
const closeModal = document.getElementById('closeModal');
const feedbackForm = document.getElementById('feedbackForm');
const feedbackList = document.getElementById('feedbackList');

// Seleciona os links do menu para abrir o modal
const menuFeedbackBtn = document.getElementById('menuFeedbackBtn');
const menuFeedbackBtnMobile = document.getElementById('menuFeedbackBtnMobile');

function openFeedbackModal() {
    feedbackModal.style.display = 'flex';
    setTimeout(() => feedbackModal.classList.add('show'), 10);
}

// Abrir modal ao clicar nos links do menu
if (menuFeedbackBtn) {
    menuFeedbackBtn.onclick = (e) => {
        e.preventDefault(); // Impede o link de recarregar a página
        openFeedbackModal();
    };
}
if (menuFeedbackBtnMobile) {
    menuFeedbackBtnMobile.onclick = (e) => {
        e.preventDefault(); // Impede o link de recarregar a página
        openFeedbackModal();
    };
}

// Fechar modal ao clicar no X
if (closeModal) {
    closeModal.onclick = () => {
        feedbackModal.classList.remove('show');
        setTimeout(() => feedbackModal.style.display = 'none', 300);
    };
}

// Fechar modal ao clicar fora do conteúdo
window.onclick = (e) => {
    if (e.target === feedbackModal) {
        feedbackModal.classList.remove('show');
        setTimeout(() => feedbackModal.style.display = 'none', 300);
    }
};

// Salvar feedback no localStorage
if (feedbackForm) {
    feedbackForm.onsubmit = (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const feedback = document.getElementById('feedback').value.trim();

        if (!name || !feedback) return;

        let feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
        feedbacks.push({ name, feedback });
        localStorage.setItem('feedbacks', JSON.stringify(feedbacks));

        renderFeedbacks();
        feedbackForm.reset();
    };
}

// Renderizar feedbacks
function renderFeedbacks() {
    const feedbacks = JSON.parse(localStorage.getItem('feedbacks')) || [];
    if (feedbackList) {
        feedbackList.innerHTML = feedbacks
            .map(f => `<p><b>${f.name}:</b> ${f.feedback}</p>`)
            .join('');
    }
}

// Atualizar lista no carregamento da página
renderFeedbacks();
