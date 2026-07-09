describe('template spec', () => {
  it('Login com Credenciais Inválidas', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('[name="username"]')
      .type('Admin')

    cy.get('[name="password"]')
      .type('admin1234')

    cy.get('.oxd-button')
      .click()

    cy.get('.oxd-alert-content')
      .should('be.visible')
  })
})

describe('template spec', () => {
  it('Redirecionamento de "Esqueceu a Senha?', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-login-forgot > .oxd-text')
    cy.contains('Forgot your password?')
      .click()
    cy.url()
      .should('include', '/requestPasswordResetCode')
  })
})

describe('template spec', () => {
  it('Validação do Rodapé (Copyright)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('[name="username"]')
      .type('Admin')

    cy.get('[name="password"]')
      .type('admin123')


    cy.get('.oxd-button')
      .click()

    cy.get('.oxd-layout-footer > :nth-child(2)')
      .should('contain.text', '2026 OrangeHRM, Inc')
  })
})

describe('template spec', () => {
  it('Presença dos Links de Redes Sociais', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('.orangehrm-login-footer-sm')
      .should('be.visible')
  })
})

describe('template spec', () => {
  it('Tentativa de Login com Campos Vazios', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.oxd-button')
      .click()
    cy.get(':nth-child(2) > .oxd-input-group > .oxd-text')
      .should('be.visible')
  })
})

describe('template spec', () => {
  it('Verificação da Versão do Sistema', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('.orangehrm-copyright-wrapper > :nth-child(1)')
      .should('contain.text', 'OrangeHRM OS 5.9')
  })
})

describe('template spec', () => {
  it('Segurança e Mascaramento de Senha', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="password"]')
      .should('have.attr', 'type')
      .and('equals', 'password')
  })
})

describe('template spec', () => {
  it('Validação do Título da Aba (Page Title)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.title().should('eq', 'OrangeHRM')
  })
})

describe('template spec', () => {
  it('Responsividade do Formulário (Mobile)', () => {
    cy.viewport('iphone-xr')
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]')
      .should('be.visible')
    cy.get('[name="password"]')
      .should('be.visible')
  })
})

describe.only('template spec', () => {
  it('Fluxo End-to-End de Autenticação (Login e Logout)', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    cy.get('[name="username"]')
      .type('Admin')

    cy.get('[name="password"]')
      .type('admin123')

    cy.get('.oxd-button')
      .click()

    cy.url()
      .should('include', '/dashboard')

    cy.get('.oxd-userdropdown-tab > .oxd-icon')
      .click()

    cy.get(':nth-child(4) > .oxd-userdropdown-link')
      .click()

      
    cy.url()
      .should('include', '/auth/login')
  })
})
