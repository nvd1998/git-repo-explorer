describe('GitHub Repository Explorer - End-to-End Test', () => {
  beforeEach(() => {
    cy.intercept('GET', 'https://api.github.com/users/testuser', {
      fixture: 'user.json'
    }).as('getUserProfile')

    cy.intercept('GET', 'https://api.github.com/users/testuser/repos*', {
      fixture: 'repos.json'
    }).as('getRepos')

    cy.visit('/')
  })

  it('should complete a full successful user journey', () => {
    cy.get('[data-testid="search-input"]').type('testuser')
    cy.get('[data-testid="search-button"]').click()

    cy.wait('@getUserProfile')
    cy.wait('@getRepos')

    cy.url().should('include', '/repos')
    cy.get('h1').should('contain', 'testuser')

    cy.get('[data-testid="repo-card"]').should('exist')

    //Test pagination
    cy.get('[data-testid="prev-btn"]').should('be.disabled')

    cy.get('[data-testid="next-btn"]').should('not.be.disabled').click()

    cy.wait('@getRepos').its('request.url').should('include', 'page=2')

    cy.get('[data-testid="next-btn"]').should('be.disabled')

    cy.get('[data-testid="prev-btn"]').should('not.be.disabled')

    cy.get('[data-testid="prev-btn"]').click()
    cy.wait('@getRepos').its('request.url').should('include', 'page=1')

    cy.get('[data-testid="page-link-2"]').should('not.be.disabled')
    cy.get('[data-testid="page-link-2"]').click()
    cy.wait('@getRepos').its('request.url').should('include', 'page=2')
  })

  it('should display error message on non-existent users', () => {
    cy.intercept('GET', 'https://api.github.com/users/unknown_user', {
      statusCode: 404,
      body: { message: 'Not Found' }
    }).as('getFailedProfile')

    cy.get('[data-testid="search-input"]').type('unknown_user')
    cy.get('[data-testid="search-button"]').click()

    cy.wait('@getFailedProfile')

    cy.get('[data-testid="error-message"]')
      .should('be.visible')
      .and('contain', 'No repositories found for user')

    cy.url().should('include', '/repos')
  })
})
