describe('Smoke test', () => {

    it('Vérifier la présence des champs et boutons de connexion', () => {
        cy.visit('http://localhost:4200/#/login');

        cy.get('[data-cy="login-input-username"]').should('be.visible');
        cy.get('[data-cy="login-input-password"]').should('be.visible');
        cy.get('[data-cy="login-submit"]').should('be.visible');
    });


    it('Vérifier la présence des boutons d’ajout au panier quand vous êtes connecté', () => {
        cy.visit('http://localhost:4200/#/login');
        cy.get('[data-cy="login-input-username"]').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').type('testtest');
        cy.get('[data-cy="login-submit"]').click();

        cy.visit('http://localhost:4200/#/products/3');

        cy.get('[data-cy="detail-product-add"]').should('be.visible');
    });

    it('Vérifier la disponibilité d’un produit', () => {
        cy.visit('http://localhost:4200/#/login');
        cy.get('[data-cy="login-input-username"]').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').type('testtest');
        cy.get('[data-cy="login-submit"]').click();

        cy.intercept('GET', 'http://localhost:8081/products/6', {
            statusCode: 200,
            body: {
                id: 6,
                name: 'Dans la forêt',
                availableStock: 11
            }
        }).as('getProduct');


        cy.visit('http://localhost:4200/#/products/6');


        cy.wait('@getProduct');


        cy.get('[data-cy="detail-product-stock"]')
            .should('be.visible')
            .invoke('text')
            .then((text) => {
                const stock = parseInt(text.trim(), 10);
                expect(stock).to.be.greaterThan(0);
            });
    });
});
