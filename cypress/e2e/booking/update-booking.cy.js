import { routes } from "../../api/routes"
import {payloadValido} from "../../fixtures/booking_payload.js"
import { gerarToken } from "../../fixtures/credentials.js"

describe('Booking API - Atualizar Reserva', () => {

  it('CT010 - Alteração de reserva', () => {

    const idReserva = 4

    gerarToken().then((token) => {

      cy.request({
        method: 'PUT',
        url: `${routes.booking}/${idReserva}`,
        headers: {
          Cookie: `token=${token}`
        },
        body: payloadValido,
        failOnStatusCode: false
      }).then((resposta) => {

        expect(resposta.status).to.eq(200)

      })

    })

  })

})
