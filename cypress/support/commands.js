// Comando responsável por gerar token de autenticação

Cypress.Commands.add('gerarToken', () => {

  const credenciais = {
    username: 'admin',
    password: 'password123'
  }

  // Envia requisição para obter token
  cy.request({
    method: 'POST',
    url: '/auth',
    body: credenciais
  }).then((resposta) => {

    // Armazena token para uso posterior
    Cypress.env('token', resposta.body.token)

  })
})
