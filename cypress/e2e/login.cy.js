describe('Funcionalidade: Login', () => {
  let users

  before(() => {
    cy.fixture('users').then((data) => { users = data })
  })

  beforeEach(() => {
    cy.visit('/')
  })

  context('Cenários de sucesso', () => {
    it('CT01 - deve autenticar com credenciais válidas e abrir o catálogo', () => {
      cy.loginUI(users.standard.username, users.standard.password)

      cy.url().should('include', '/inventory.html')
      cy.getByTest('title').should('have.text', 'Products')
      cy.getByTest('inventory-item').should('have.length.greaterThan', 0)
    })

    it('CT02 - deve encerrar a sessão via menu lateral (logout)', () => {
      cy.loginUI(users.standard.username, users.standard.password)
      cy.get('#react-burger-menu-btn').click()
      cy.getByTest('logout-sidebar-link').should('be.visible').click()

      cy.url().should('eq', `${Cypress.config('baseUrl')}/`)
      cy.getByTest('login-button').should('be.visible')
    })
  })

  context('Cenários de erro', () => {
    it('CT03 - deve exibir erro para senha inválida', () => {
      cy.loginUI(users.invalidPassword.username, users.invalidPassword.password)

      cy.getByTest('error')
        .should('be.visible')
        .and('contain.text', 'Username and password do not match')
    })

    it('CT04 - deve bloquear usuário com acesso bloqueado', () => {
      cy.loginUI(users.locked.username, users.locked.password)

      cy.getByTest('error').should('contain.text', 'this user has been locked out')
      cy.url().should('not.include', '/inventory.html')
    })

    it('CT05 - deve exigir usuário e senha quando campos estão vazios', () => {
      cy.getByTest('login-button').click()
      cy.getByTest('error').should('contain.text', 'Username is required')

      cy.getByTest('username').type(users.standard.username)
      cy.getByTest('login-button').click()
      cy.getByTest('error').should('contain.text', 'Password is required')
    })
  })
})
