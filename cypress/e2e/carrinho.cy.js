describe('Funcionalidade: Catálogo e Carrinho', () => {
  const backpack = 'sauce-labs-backpack'
  const bikeLight = 'sauce-labs-bike-light'

  beforeEach(() => {
    cy.fixture('users').then(({ standard }) => {
      cy.loginSession(standard.username, standard.password)
    })
  })

  context('Adição e remoção', () => {
    it('CT06 - deve adicionar um produto e atualizar o badge do carrinho', () => {
      cy.addToCart(backpack)

      cy.getByTest('shopping-cart-badge').should('have.text', '1')
      cy.getByTest(`remove-${backpack}`).should('be.visible')
    })

    it('CT07 - deve acumular múltiplos produtos no carrinho', () => {
      cy.addToCart(backpack)
      cy.addToCart(bikeLight)
      cy.getByTest('shopping-cart-badge').should('have.text', '2')

      cy.getByTest('shopping-cart-link').click()
      cy.getByTest('cart-item').should('have.length', 2)
      cy.getByTest('inventory-item-name').should('contain.text', 'Sauce Labs Backpack')
    })

    it('CT08 - deve remover produto direto da página do carrinho', () => {
      cy.addToCart(backpack)
      cy.getByTest('shopping-cart-link').click()
      cy.getByTest(`remove-${backpack}`).click()

      cy.getByTest('cart-item').should('not.exist')
      cy.getByTest('shopping-cart-badge').should('not.exist')
    })
  })

  context('Catálogo', () => {
    it('CT09 - deve ordenar produtos por preço do menor para o maior', () => {
      cy.getByTest('product-sort-container').select('lohi')

      cy.getByTest('inventory-item-price').should(($prices) => {
        const values = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')))
        const sorted = [...values].sort((a, b) => a - b)
        expect(values).to.deep.equal(sorted)
      })
    })

    it('CT10 - deve abrir o detalhe do produto e permitir voltar ao catálogo', () => {
      cy.contains('[data-test="inventory-item-name"]', 'Sauce Labs Backpack').click()

      cy.url().should('include', '/inventory-item.html')
      cy.getByTest('inventory-item-name').should('have.text', 'Sauce Labs Backpack')
      cy.getByTest('back-to-products').click()
      cy.url().should('include', '/inventory.html')
    })
  })
})
