import { routes } from "../../api/routes"
describe('Booking API - Buscar Reservas', () => {

  it('CT005 - Buscar todas as reservas', () => {

    // Busca todas as reservas cadastradas
    cy.request({
      method: 'GET',
      url: routes.booking
    }).then((resposta) => {

      expect(resposta.status).to.eq(200)
      expect(resposta.body).to.be.an('array')

    })
  })


  it('CT006 - Buscar reserva por ID', () => {

    const idReserva = Math.floor(Math.random() * 100) + 1;

    // Busca reserva específica pelo ID
    cy.request({
      method: 'GET',
      url: `${routes.booking}/${idReserva}`
    }).then((resposta) => {

      expect(resposta.status).to.eq(200)
      expect(resposta.body).to.have.property('firstname')

    })
  })

})
