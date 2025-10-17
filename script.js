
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
  if(validarCampos()) {
    dadosUsuario.style.display = "none";
    cadastroEndereco.style.display = "block";
  }
});

//Selecionando DOM cep
const cepInformado = document.getElementById("cep");
// Evento blur do CEP - busca dados no ViaCEP
cepInformado.addEventListener("blur", () => {
  const cep = cepInformado.value.replace(/\D/g, ""); // Remove caracteres não numéricos

  // Valida CEP (precisa ter 8 dígitos)
  if (cep.length !== 8) return;

  fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(data => {
      if (!data.erro) {
        document.getElementById("logradouro").value = data.logradouro;
        document.getElementById("bairro").value = data.bairro;
        document.getElementById("cidade").value = data.localidade;
        document.getElementById("estado").value = data.uf;
      } else {
        alert("CEP não encontrado.");
      }
    })
    .catch(error => console.error("Erro ao buscar o CEP:", error));
});