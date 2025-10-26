// === Atualiza o ano automaticamente no rodapé ===
document.addEventListener('DOMContentLoaded', () => {
  const yearElement = document.getElementById('year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

// === Menu Mobile ===
document.addEventListener('DOMContentLoaded', () => {
  const btnMenu = document.getElementById('btnMenu');
  const nav = document.getElementById('nav');

  if (btnMenu && nav) {
    btnMenu.addEventListener('click', () => {
      const isOpen = nav.style.display === 'flex';
      nav.style.display = isOpen ? 'none' : 'flex';
    });

    // Fecha o menu ao clicar em um link em mobile
    nav.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && window.innerWidth < 760) {
        nav.style.display = 'none';
      }
    });

    // Fecha o menu ao redimensionar a tela
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 760) {
        nav.style.display = '';
      }
    });
  }
});

// === Ajuste visual no scroll ===
window.addEventListener('scroll', () => {
  const header = document.querySelector('.site-header');
  if (header) {
    if (window.scrollY > 20) {
      header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.3)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    }
  }
});

// === Animações de entrada ===
document.addEventListener('DOMContentLoaded', () => {
  // Observador para animações de entrada
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Aplica animação aos cards
  const cards = document.querySelectorAll('.card, .preview-card, .solution-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
  });
});

// === Formulário de contato ===
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Coleta os dados do formulário
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      // Cria mensagem para WhatsApp
      const message = `Olá! Vim pelo formulário do site Visão Sob Medida.

*Nome:* ${data.name}
*Email:* ${data.email}
*Empresa:* ${data.company || 'Não informado'}
*Telefone:* ${data.phone || 'Não informado'}
*Assunto:* ${data.subject}

*Mensagem:*
${data.message}`;

      // Redireciona para WhatsApp
      const whatsappUrl = `https://wa.me/5512981097315?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
      
      // Limpa o formulário
      contactForm.reset();
      
      // Mostra mensagem de sucesso
      alert('Obrigado pelo contato! Você será redirecionado para o WhatsApp.');
    });
  }
});

// === Efeitos de hover melhorados ===
document.addEventListener('DOMContentLoaded', () => {
  const previewCards = document.querySelectorAll('.preview-card');
  
  previewCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'translateY(0) scale(1)';
    });
  });
});
