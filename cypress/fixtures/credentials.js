import { routes } from "../api/routes.js"

export const credenciaisValidas = {
  username: 'admin',
  password: 'password123'
}

export function gerarToken() {
  return cy.request({
    method: 'POST',
    url: routes.auth,
    body: credenciaisValidas
  }).then((resposta) => {
    return resposta.body.token
  })
}
