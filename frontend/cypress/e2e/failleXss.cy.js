describe('Test de faille XSS dans le champ commentaire', () => {
    it('Ne doit pas exécuter du JavaScript injecté', () => {
        cy.visit('http://localhost:4200/#/login');


        cy.get('[data-cy="login-input-username"]').should('be.visible').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').should('be.visible').type('testtest');

        cy.get('[data-cy="login-submit"]').click();

        cy.contains('Déconnexion').should('be.visible');
        cy.contains('Mon panier').should('be.visible');

        cy.visit('http://localhost:4200/#/reviews');

        cy.get('[data-cy="review-input-title"]').type('Test XSS');
        cy.get('[data-cy="review-input-comment"]').type('<script>alert("XSS")</script>');

        cy.get('[data-cy="review-submit"]').click();

        cy.on('window:alert', (txt) => {
            throw new Error(` Faille XSS détectée : ${txt}`);
        });

        cy.contains('<script>alert("XSS")</script>').should('exist');
    });
});

