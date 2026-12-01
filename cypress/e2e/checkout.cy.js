describe('Funcionalidade: Checkout', () => {
  let data

  before(() => {
    cy.fixture('users').then((d) => { data = d })
  })

  beforeEach(() => {
    cy.loginSession(data.standard.username, data.standard.password)
    cy.addToCart('sauce-labs-backpack')
    cy.getByTest('shopping-cart-link').click()
    cy.getByTest('checkout').click()
  })

  const fillInfo = ({ firstName, lastName, postalCode }) => {
    if (firstName) cy.getByTest('firstName').type(firstName)
    if (lastName) cy.getByTest('lastName').type(lastName)
    if (postalCode) cy.getByTest('postalCode').type(postalCode)
    cy.getByTest('continue').click()
  }

  context('Validações do formulário', () => {
    it('CT11 - deve exigir o primeiro nome', () => {
      fillInfo({ lastName: 'Silva', postalCode: '01001000' })
      cy.getByTest('error').should('contain.text', 'First Name is required')
    })

    it('CT12 - deve exigir o sobrenome', () => {
      fillInfo({ firstName: 'Maria', postalCode: '01001000' })
      cy.getByTest('error').should('contain.text', 'Last Name is required')
    })

    it('CT13 - deve exigir o CEP', () => {
      fillInfo({ firstName: 'Maria', lastName: 'Silva' })
      cy.getByTest('error').should('contain.text', 'Postal Code is required')
    })
  })

  context('Fluxo completo', () => {
    it('CT14 - deve exibir resumo do pedido com item e total corretos', () => {
      fillInfo(data.checkoutData)

      cy.url().should('include', '/checkout-step-two.html')
      cy.getByTest('inventory-item-name').should('have.text', 'Sauce Labs Backpack')
      cy.getByTest('subtotal-label').should('contain.text', '$29.99')
      cy.getByTest('total-label').should('contain.text', '$32.39')
    })

    it('CT15 - deve finalizar a compra e esvaziar o carrinho', () => {
      fillInfo(data.checkoutData)
      cy.getByTest('finish').click()

      cy.getByTest('complete-header').should('have.text', 'Thank you for your order!')
      cy.getByTest('shopping-cart-badge').should('not.exist')
      cy.getByTest('back-to-products').click()
      cy.url().should('include', '/inventory.html')
    })
  })
})
