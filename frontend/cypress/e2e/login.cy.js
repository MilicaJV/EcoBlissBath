describe('Connexion utilisateur', () => {
    it('doit permettre de se connecter avec les bons identifiants', () => {
        cy.visit('http://localhost:4200/#/login');


        cy.get('[data-cy="login-input-username"]').should('be.visible').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').should('be.visible').type('testtest');

        cy.get('[data-cy="login-submit"]').click();

        cy.contains('Déconnexion').should('be.visible');
        cy.contains('Mon panier').should('be.visible');
    });
});
