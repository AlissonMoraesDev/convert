// Cotação da moeda do dia.
const USD = 5.31
const EUR = 6.22
const GBP = 7.16

// Obtendo os elementos
const form = document.querySelector('form')
const amount = document.getElementById('amount')
const currency = document.getElementById('currency')
const footer = document.querySelector('main footer')
const description = document.getElementById('description')
const result = document.getElementById('result')

// Manipulando o input amount para receber apenas números
amount.addEventListener('input', () => {
  const hasCharactersRegex = /\D+/g
  amount.value = amount.value.replace(hasCharactersRegex, '')
})

// Capturando o envio do formulário
form.onsubmit = (event) => {
  event.preventDefault()

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$")
      break
    case "EUR":
      convertCurrency(amount.value, EUR, "€")
      break
    case "GBP":
      convertCurrency(amount.value, GBP, "£")
      break
  }
}

// Função que converte o valor da moeda selecionada
const convertCurrency = (amount, price, symbol) => {
  try {
    // Exibindo cotação da moeda selecionada
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`
    
    // Calcula o total.
    let total = amount * price

    // Verificando a soma não é número
    if (isNaN(total)) {
      return alert('Por favor, digite o valor corretamente para converter.')
    }

    // Valor total formatado
    total = formatCurrencyBRL(total).replace('R$', '')

    // Exibindo o resultado total
    result.textContent = `${total} Reais`
    
    // Aplica a classe que exibe o footer para mostrar o resultado
    footer.classList.add('show-result')

  } catch (error) {
    console.log(error)
    // Remove a classe que exibe o footer removendo da tela
    footer.classList.remove('show-result')
    alert("Não foi possível converter, tente novamente mais tarde!")
  }
}

// Formatando a moeda para o padrão do Real Brasileiro
const formatCurrencyBRL = (value) => {
  // Convertendo o valor do parâmetro para número retornando o valor formatado
  return Number(value).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
} 