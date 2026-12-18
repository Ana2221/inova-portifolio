
const dados = {
  nome: "Ana Vitória",
  projetos: [
    {
      titulo: "Newsly",
      descricao: "Uma Plataforma de Notícias que apresenta visibilidade empresarial para empresas de grande ou pequeno porte",
      detalhes: "HTML, Alpine.js, JavaScript, Java, Spring Boot, Mysql",
      link: "https://frontend-newsly.vercel.app/",
      imagem: ""
    },
    {
      titulo: "Formulário com validação",
      descricao: "Formulário de contato com validação de nome, e-mail e mensagem, além de mensagens de erro acessíveis.",
      detalhes: "HTML, CSS, JavaScript",
      link: "https://laravinh.github.io/desafio-2-formulario/",
      imagem: ""
    }
  ],
  certificados: [
    {
      titulo: "Programação  Web",
      descricao: "O curso de Programação Web ensina como desenvolver e manter projetos para a web.",
      detalhes: "IFRS · 2026",
      link: "",
      imagem: ""
    },
    {
      titulo: "Suporte de TI",
      descricao: "O curso de Suporte de TI ensina como fornecer suporte técnico e resolver problemas relacionados a hardware, software e redes.",
      detalhes: "Coursera · 2026",
      link: "",
      imagem: ""
    },
    {
      titulo: "Excel",
      descricao: "O curso de Excel ensina como utilizar a ferramenta para criar planilhas, gráficos e análises de dados.",
      detalhes: "Fundação Bradesco · 2025",
      link: "",
      imagem: ""
    }
  ]
};

document.getElementById("nome").textContent = dados.nome;

function montarCards(lista, alvo, rotulo) {
  const el = document.getElementById(alvo);
  lista.forEach(item => {
    const card = document.createElement("article");
    card.className = "card";
    if (item.imagem) {
      const thumb = document.createElement("div");
      thumb.className = "thumb";
      const img = document.createElement("img");
      img.src = item.imagem; img.alt = item.titulo;
      thumb.appendChild(img);
      card.appendChild(thumb);
    }
    const titulo = document.createElement("h2");
    titulo.textContent = item.titulo;
    card.appendChild(titulo);
    if (item.descricao) {
      const descricao = document.createElement("p");
      descricao.textContent = item.descricao;
      card.appendChild(descricao);
    }
    if (item.detalhes) {
      const detalhes = document.createElement("p");
      detalhes.className = "card-details";
      detalhes.textContent = item.detalhes;
      card.appendChild(detalhes);
    }
    if (item.link) {
      const a = document.createElement("a");
      a.href = item.link;
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = rotulo + " \u2192";
      card.appendChild(a);
    }
    el.appendChild(card);
  });
}
montarCards(dados.projetos, "grid-projetos", "Acessar projeto");
montarCards(dados.certificados, "grid-certificados", "Ver certificado");

function mostrar(id) {
  const alvo = document.getElementById(id) ? id : "home";
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("active", v.id === alvo));
  const novo = "#" + alvo;
  if (location.hash !== novo) history.replaceState(null, "", novo);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-go]");
  if (b) mostrar(b.dataset.go);
});
window.addEventListener("hashchange", () => mostrar(location.hash.slice(1)));
mostrar(location.hash.slice(1) || "home");

const form = document.getElementById("form-contato");
const campos = Array.from(form.querySelectorAll("input, textarea"));
const status = document.getElementById("form-status");

function mensagemDeErro(campo) {
  const valor = campo.value.trim();
  if (!valor) return "Este campo é obrigatório.";
  if (campo.type === "email" && campo.validity.typeMismatch) return "Digite um e-mail válido.";
  if (campo.minLength > 0 && valor.length < campo.minLength) {
    return `Digite pelo menos ${campo.minLength} caracteres.`;
  }
  return "";
}

function validarCampo(campo) {
  const erro = document.getElementById(`erro-${campo.name}`);
  const mensagem = mensagemDeErro(campo);
  campo.setCustomValidity(mensagem);
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
  erro.textContent = mensagem;
  return !mensagem;
}

campos.forEach(campo => {
  campo.addEventListener("input", () => {
    validarCampo(campo);
    status.textContent = "";
  });
  campo.addEventListener("blur", () => validarCampo(campo));
});

form.addEventListener("submit", evento => {
  evento.preventDefault();
  const camposValidos = campos.map(validarCampo);
  const primeiroInvalido = campos[camposValidos.indexOf(false)];

  if (primeiroInvalido) {
    primeiroInvalido.focus();
    status.textContent = "Revise os campos indicados antes de continuar.";
    return;
  }

  status.textContent = "Formulário validado com sucesso! Esta demonstração não envia os dados.";
  form.reset();
  campos.forEach(campo => {
    campo.setCustomValidity("");
    campo.setAttribute("aria-invalid", "false");
  });
  form.querySelectorAll(".field-error").forEach(erro => {
    erro.textContent = "";
  });
});
