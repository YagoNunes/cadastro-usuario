
// Seleciona elementos
const cadastroEndereco = document.getElementById("cadastro-endereco");
const dadosUsuario = document.getElementById("dados-usuario");
const btnProximo = document.getElementById("btnProximo");

// Botão "Próximo" - vai da etapa de usuário para endereço
function validarCampos(dadosUsuario) {
  const form = document.getElementById("dados-usuario");
  const inputs = form.querySelectorAll("input");

  for (let input of inputs) {
    if (input.value.trim() === "") {
      alert(`Preencha o campo: ${input.name}`);
      input.focus();
      return false;
    }
  }
  return true;
}

// Exemplo: botão Próximo
btnProximo.addEventListener("click", function() {
  if (validarCampos()) {
    // Oculta a etapa de dados do usuário e mostra a de endereço
    dadosUsuario.style.display = "none";
    cadastroEndereco.style.display = "block";

    // Pega os valores digitados pelo usuário
    const nome = document.getElementById("nome").value;
    const sobreNome = document.getElementById("sobreNome").value;
    const email = document.getElementById("email").value;
    const nascimento = document.getElementById("data-nascimento").value;

    // Salva todos os dados no localStorage
    localStorage.setItem("nome", nome);
    localStorage.setItem("sobreNome", sobreNome);
    localStorage.setItem("email", email);
    localStorage.setItem("data-nascimento", nascimento);
  }
});
// Quando a página carregar, preenche os campos com o que está salvo
window.addEventListener("DOMContentLoaded", () => {
  const nomeSalvo = localStorage.getItem("nome");
  const sobreNomeSalvo = localStorage.getItem("sobreNome");
  const emailSalvo = localStorage.getItem("email");
  const nascimentoSalvo = localStorage.getItem("data-nascimento");

  if (nomeSalvo) document.getElementById("nome").value = nomeSalvo;
  if (sobreNomeSalvo) document.getElementById("sobreNome").value = sobreNomeSalvo;
  if (emailSalvo) document.getElementById("email").value = emailSalvo;
  if (nascimentoSalvo) document.getElementById("data-nascimento").value = nascimentoSalvo;
});

// Seleciona o campo de CEP
const cepInformado = document.getElementById("cep");

// Função para preencher os campos com base no localStorage ao recarregar a página
function carregarDadosSalvos() {
  const campos = ["nome", "sobreNome", "email", "data-nascimento", "cep", "logradouro", "bairro", "cidade", "estado"];
  campos.forEach(id => {
    const valorSalvo = localStorage.getItem(id);
    if (valorSalvo) {
      document.getElementById(id).value = valorSalvo;
    }
  });
}

// Chama a função assim que a página carregar
window.addEventListener("DOMContentLoaded", carregarDadosSalvos);

// Quando sair do campo de CEP (evento blur)
cepInformado.addEventListener("blur", () => {
  const cep = cepInformado.value.replace(/\D/g, ""); // remove caracteres não numéricos

  // Valida CEP (precisa ter 8 dígitos)
  if (cep.length !== 8) return;

  // Faz a requisição para o ViaCEP
  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(data => {
      if (!data.erro) {
        // Preenche os campos
        document.getElementById("logradouro").value = data.logradouro;
        document.getElementById("bairro").value = data.bairro;
        document.getElementById("cidade").value = data.localidade;
        document.getElementById("estado").value = data.uf;

        // Salva todos os dados no localStorage
        localStorage.setItem("cep", cep);
        localStorage.setItem("logradouro", data.logradouro);
        localStorage.setItem("bairro", data.bairro);
        localStorage.setItem("cidade", data.localidade);
        localStorage.setItem("estado", data.uf);
      } else {
        alert("CEP não encontrado.");
      }
    })
    .catch(error => console.error("Erro ao buscar o CEP:", error));
});