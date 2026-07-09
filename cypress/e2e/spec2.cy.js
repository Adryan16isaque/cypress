describe.only('template spec', () => {
  it('Fluxo End-to-End de Autenticação (Login e Logout)', () => {
    cy.visit('/')

    cy.get('[name="username"]')
      .type(Cypress.env('username'))

    cy.get('[name="password"]')
      .type(Cypress.env('password'))

    // cy.get('.oxd-button')
    //   .click()
  })
})
