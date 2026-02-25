import { routes } from "../../api/routes"
import { gerarToken } from "../../fixtures/credentials.js"

describe('Booking API - Deletar reserva', () => {

  it('CT011 - Exclusão de reserva com sucesso', () => {

    const idReserva = Math.floor(Math.random() * 100) + 1;

    gerarToken().then((token) => {

        cy.request({
           method: 'DELETE',
           url: `${routes.booking}/${idReserva}`,
           headers: {
              Cookie: `token=${token}`
           },
          failOnStatusCode: false
        }).then((resposta) => {

        // API pode retornar 200 ou 201
        expect([200, 201]).to.include(resposta.status)

      })
    })
  })

   it('CT012 - Exclusão de reserva sem id', () => {


    gerarToken().then((token) => {

        cy.request({
           method: 'DELETE',
           url: `${routes.booking}`,
           headers: {
              Cookie: `token=${token}`
           },
          failOnStatusCode: false
        }).then((resposta) => {
        expect(resposta.status).to.eq(404)
      })
    })
  })

  it('CT013 - Exclusão de reserva com ID inexistente', () => {

    const idReserva = 999999

    gerarToken().then((token) => {

      cy.request({
        method: 'DELETE',
        url: `${routes.booking}/${idReserva}`,
        headers: {
          Cookie: `token=${token}`
        },
        failOnStatusCode: false
      }).then((resposta) => {

      expect([404, 405]).to.include(resposta.status)

      })

    })
  })

  it('CT014 - Exclusão de reserva sem token', () => {

    const idReserva = 1

    cy.request({
      method: 'DELETE',
      url: `${routes.booking}/${idReserva}`,
      failOnStatusCode: false
    }).then((resposta) => {

    expect(resposta.status).to.eq(403)

    })
  })

  it('CT015 - Exclusão de reserva com token inválido', () => {

    const idReserva = 1
    const tokenInvalido = 'token_falso_123'

    cy.request({
      method: 'DELETE',
      url: `${routes.booking}/${idReserva}`,
      headers: {
        Cookie: `token=${tokenInvalido}`
      },
      failOnStatusCode: false
    }).then((resposta) => {

    expect(resposta.status).to.eq(403)

    })

  })

})

  


