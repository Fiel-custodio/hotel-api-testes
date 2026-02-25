import { routes } from "../../api/routes.js"
import { credenciaisValidas } from "../../fixtures/credentials.js"

describe('Auth API - Validação de Administrador', () => {

  it('CT001 - Autenticação de administrador com sucesso', () => {

    

    // Envia credenciais válidas
    cy.request({
      method: 'POST',
      url: routes.auth,
      body: credenciaisValidas
    }).then((resposta) => {

      // Valida retorno 200
      expect(resposta.status).to.eq(200)

      // Valida existência do token
      expect(resposta.body).to.have.property('token')

    })
  })


  it('CT002 - Autenticação com username vazio', () => {

    const credenciaisInvalidas = {
      username: '',
      password: 'password123'
    }

    cy.request({
      method: 'POST',
      url: routes.auth,
      failOnStatusCode: false,
      body: credenciaisInvalidas
    }).then((resposta) => {

      // Espera falha de autenticação
      expect(resposta.status).to.not.eq(201)
      expect(resposta.body).to.have.property('reason')

    })
  })


  it('CT003 - Autenticação com password vazio ', () => {

    const credenciaisInvalidas = {
      username: 'admin',
      password: ''
    }

    cy.request({
      method: 'POST',
      url: routes.auth,
      failOnStatusCode: false,
      body: credenciaisInvalidas
    }).then((resposta) => {

      expect(resposta.status).to.not.eq(201)
      expect(resposta.body).to.have.property('reason')

    })
  })


  it('CT004 - Autenticação com username e password vazios', () => {

    const credenciaisInvalidas = {
      username: '',
      password: ''
    }

    cy.request({
      method: 'POST',
      url: routes.auth,
      failOnStatusCode: false,
      body: credenciaisInvalidas
    }).then((resposta) => {

      expect(resposta.status).to.not.eq(201)
      expect(resposta.body).to.have.property('reason')

    })
  })

})
