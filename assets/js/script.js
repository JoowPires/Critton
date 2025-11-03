// assets/js/script.js

// ========== Menu Mobile: Toggle ==========

const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');

if(menuToggle && menu) {
  menuToggle.addEventListener('click', function() {
    const aberto = menu.classList.toggle('ativo');
    this.setAttribute('aria-expanded', aberto ? 'true' : 'false');
  });

  // Fecha o menu ao clicar fora (acessibilidade)
  document.addEventListener('click', function(event) {
    if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
      menu.classList.remove('ativo');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// ========== Slider de Depoimentos ==========
// Depoimentos de exemplo (adicione/finalize conforme a necessidade)
const depoimentos = [
  {
    nome: "Paula Martins",
    cidade: "Campinas/SP",
    foto: "https://randomuser.me/api/portraits/women/65.jpg",
    comentario: "Me surpreendi com a rapidez no atendimento. Fechei meu seguro auto em minutos e a assistência funcionou perfeitamente quando precisei!"
  },
  {
    nome: "Carlos Henrique",
    cidade: "São Paulo/SP",
    foto: "https://randomuser.me/api/portraits/men/46.jpg",
    comentario: "Equipe muito atenciosa, esclareceu todas as minhas dúvidas sobre o seguro residencial. Recomendo pela honestidade e agilidade."
  },
  {
    nome: "Renata Silveira",
    cidade: "Belo Horizonte/MG",
    foto: "https://randomuser.me/api/portraits/women/35.jpg",
    comentario: "Meu seguro de vida foi personalizado de acordo com minhas necessidades. Ótimo custo-benefício e segurança para minha família."
  }
];

const depoimentosSlider = document.querySelector('.depoimentos-slider');
let indiceAtual = 0;

function renderDepoimento(idx) {
  if(!depoimentosSlider) return;
  depoimentosSlider.innerHTML = ''; // Limpa anterior
  const dep = depoimentos[idx];
  const div = document.createElement('div');
  div.className = 'depoimento';
  div.innerHTML = `
    <img src="${dep.foto}" alt="Foto de ${dep.nome}" class="depoimento-foto" />
    <div class="depoimento-comentario">"${dep.comentario}"</div>
    <div class="depoimento-nome">${dep.nome}</div>
    <div class="depoimento-cidade">${dep.cidade}</div>
  `;
  depoimentosSlider.appendChild(div);
}

// Navegação dos depoimentos
const btnPrev = document.querySelector('.depoimento-prev');
const btnNext = document.querySelector('.depoimento-next');

function avancarDepoimento(i) {
  indiceAtual = (i + depoimentos.length) % depoimentos.length;
  renderDepoimento(indiceAtual);
}

if(btnPrev) btnPrev.addEventListener('click', () => avancarDepoimento(indiceAtual - 1));
if(btnNext) btnNext.addEventListener('click', () => avancarDepoimento(indiceAtual + 1));

// Inicia slider
renderDepoimento(indiceAtual);

// ========== Formulário de Contato: Validação ==========

const form = document.getElementById('form-contato');
const statusDiv = document.getElementById('form-status');

/**
 * Função para validação do formulário
 * Valida nome (mín. 2 caracteres), e-mail (regex), mensagem (mín. 10 caracteres)
 * Exibe erros personalizados e não envia formulário se houver erro
 */
if(form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    let valido = true;

    // Limpa erros anteriores
    form.querySelectorAll('.erro').forEach(e => {e.textContent = ''});
    statusDiv.className = '';

    // Validação dos campos
    const nome = form.nome.value.trim();
    const email = form.email.value.trim();
    const mensagem = form.mensagem.value.trim();

    if(nome.length < 2) {
      form.nome.nextElementSibling.textContent = 'Informe seu nome completo.';
      valido = false;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      form.email.nextElementSibling.textContent = 'E-mail inválido.';
      valido = false;
    }
    if(mensagem.length < 10) {
      form.mensagem.nextElementSibling.textContent = 'Mensagem muito curta.';
      valido = false;
    }

    if(valido) {
      statusDiv.textContent = "Mensagem enviada com sucesso! Retornaremos em breve.";
      statusDiv.classList.add('sucesso');
      form.reset();
    } else {
      statusDiv.textContent = "Revise os campos destacados.";
      statusDiv.className = '';
    }
  });

  // Acessibilidade: limpar status ao iniciar edição do campo
  ['nome','email','mensagem'].forEach(id => {
    const input = form[id];
    input.addEventListener('input', function() {
      this.nextElementSibling.textContent = '';
      statusDiv.textContent = '';
      statusDiv.className = '';
    });
  });
}
