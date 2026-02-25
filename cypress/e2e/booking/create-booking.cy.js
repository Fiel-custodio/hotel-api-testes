import { routes } from "../../api/routes"
import { payloadValido } from "../../fixtures/booking_payload"
import { payloadInvalido } from "../../fixtures/booking_payload"
import { payloadTipoIncorreto } from "../../fixtures/booking_payload"

describe('Booking API - Criar Reserva', () => {

  it('CT007 - Criação de reserva válida', () => {

    

      cy.request({
        method: 'POST',
        url: routes.booking,
        failOnStatusCode: false,
        body: payloadValido
      }).then((resposta) => {

        // Garante que não houve erro interno
        expect(resposta.status).to.not.eq(500)

      })
    
  })


  it('CT008 - Criação de reserva com campo obrigatório ausente', () => {

    

      cy.request({
        method: 'POST',
        url: routes.booking,
        failOnStatusCode: false,
        body: payloadInvalido
      }).then((resposta) => {

        expect(resposta.status).to.not.eq(201)

      })
    
  })


  it('CT009 - Criação de reserva com tipo de dado incorreto', () => {

    

    cy.request({
      method: 'POST',
      url: routes.booking,
      failOnStatusCode: false,
      body: payloadTipoIncorreto
    }).then((resposta) => {

      expect(resposta.status).to.not.eq(201)

    })

  })

})
