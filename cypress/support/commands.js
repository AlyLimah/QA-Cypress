// Seletores centralizados (data-test é o atributo estável do Sauce Demo)
const sel = (name) => `[data-test="${name}"]`
Cypress.Commands.add('getByTest', (name, options) => cy.get(sel(name), options))

// Login via UI (usado nos testes da própria funcionalidade de login)
Cypress.Commands.add('loginUI', (username, password) => {
  cy.visit('/')
  cy.getByTest('username').type(username)
  cy.getByTest('password').type(password, { log: false })
  cy.getByTest('login-button').click()
})

// Login com cache de sessão (rápido) para os demais fluxos
Cypress.Commands.add('loginSession', (username, password) => {
  cy.session([username, password], () => {
    cy.loginUI(username, password)
    cy.url().should('include', '/inventory.html')
  })
  cy.visit('/inventory.html')
})

Cypress.Commands.add('addToCart', (slug) => cy.getByTest(`add-to-cart-${slug}`).click())
