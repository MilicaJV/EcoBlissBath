describe('Smoke test', () => {
    it('Vérifier la présence des champs et boutons de connexion', () => {
        cy.visit('http://localhost:4200/#/login');


        cy.get('[data-cy="login-input-username"]').should('be.visible');
        cy.get('[data-cy="login-input-password"]').should('be.visible');

        cy.get('[data-cy="login-submit"]').should('be.visible');


    });

    it('Vérifier la présence des boutons d’ajout au panier quand vous êtes connecté', () => {
        cy.visit('http://localhost:4200/#/login');


        cy.get('[data-cy="login-input-username"]').should('be.visible').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').should('be.visible').type('testtest');

        cy.get('[data-cy="login-submit"]').click();

        cy.visit('http://localhost:4200/#/products/3');

        cy.get('[data-cy="detail-product-add"]').should('be.visible');






    });
});