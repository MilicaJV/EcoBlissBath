describe('Ajout un produit dans le panier avec login', () => {
    let token;
    let stockNumber;

    const clearCart = () => {
        cy.intercept('GET', '/orders').as('getOrders');
        cy.visit('http://localhost:4200/#/cart');
        cy.wait('@getOrders');

        cy.get('app-cart').should('exist');

        cy.get('body').then(($body) => {
            if ($body.find('[data-cy="cart-line"]').length > 0) {
                cy.get('[data-cy="cart-line"]').each(($line) => {
                    cy.wrap($line).find('[data-cy="cart-line-delete"]').click();
                    cy.wait(500);
                });

                cy.get('[data-cy="cart-empty"]', { timeout: 5000 })
                    .should('be.visible')
                    .and('contain', 'Votre panier est vide.');
            } else {
                cy.get('[data-cy="cart-empty"]')
                    .should('be.visible')
                    .and('contain', 'Votre panier est vide.');
            }
        });
    };

    before(() => {
        cy.request('POST', 'http://localhost:8081/login', {
            username: 'test2@test.fr',
            password: 'testtest',
        }).then((response) => {
            expect(response.status).to.eq(200);
            token = response.body.token;
        });
    });



    beforeEach(() => {
        cy.visit('http://localhost:4200/#/login');
        cy.get('[data-cy="login-input-username"]').type('test2@test.fr');
        cy.get('[data-cy="login-input-password"]').type('testtest');
        cy.get('[data-cy="login-submit"]').click();
        cy.contains('Déconnexion', { timeout: 10000 }).should('be.visible');

        clearCart();
    });

    it('ajoute un produit au panier', () => {
        cy.intercept('GET', '/products/6').as('getProduct');
        cy.visit('http://localhost:4200/#/products/6');
        cy.wait('@getProduct');

        cy.url().should('include', '/products/6');


        cy.get('[data-cy="detail-product-stock"]', { timeout: 10000 })
            .should('be.visible')
            .invoke('text')
            .then((stockText) => {
                const cleanedText = stockText.replace(/\s/g, '');
                const match = cleanedText.match(/\d+/);

                stockNumber = parseInt(match[0], 10);
                expect(stockNumber).to.be.a('number').and.to.be.greaterThan(0);
            });

        cy.get('[data-cy="detail-product-quantity"]').clear().type('1');
        cy.get('[data-cy="detail-product-add"]').click();

        cy.contains('Déconnexion', { timeout: 10000 }).should('exist');

        cy.get('[data-cy="nav-link-cart"]', { timeout: 10000 }).click();
        cy.get('[data-cy="cart-line-quantity"]', { timeout: 10000 }).should('have.value', '1');

        cy.go('back');
        cy.wait('@getProduct')

        cy.get('[data-cy="detail-product-stock"]', { timeout: 10000 })
            .should('be.visible')
            .invoke('text')
            .then((newStockText) => {
                const newMatch = newStockText.match(/-?\d+/);

                const newStockNumber = parseInt(newMatch[0], 10);
                expect(newStockNumber).to.equal(stockNumber - 1);
            });
    });

    it('Vérifier que  la quantité ne peut pas être supérieur à  20', () => {
        cy.visit('http://localhost:4200/#/products/6');


        cy.url().should('include', '/products/6');

        cy.get('[data-cy="detail-product-quantity"]').clear().type('25');
        cy.get('[data-cy="detail-product-add"]', { timeout: 10000 }).should('be.visible').and('not.be.disabled')
        cy.get('[data-cy="detail-product-add"]').click();

        cy.visit('http://localhost:4200/#/cart');
        cy.get('[data-cy="cart-line-quantity"]').should('have.value', '20');
    });

    it('Vérifier que  la quantité ne peut pas être inférieur à  1', () => {
        cy.visit('http://localhost:4200/#/products/6');


        cy.get('[data-cy="detail-product-quantity"]').clear().type('-3');
        cy.get('[data-cy="detail-product-add"]', { timeout: 10000 }).should('be.visible').and('not.be.disabled');

        cy.get('[data-cy="detail-product-add"]').click();
        cy.visit('http://localhost:4200/#/cart');
        cy.get('[data-cy="cart-line-quantity"]').should('have.value', '1');
    });



    it('vérification du contenu du panier via l’API', () => {
        cy.visit('http://localhost:4200/#/products/6');
        cy.get('[data-cy="detail-product-quantity"]').clear().type('1');
        cy.get('[data-cy="detail-product-add"]').click();

        cy.request({
            method: 'GET',
            url: 'http://localhost:8081/orders',
            headers: {
                Authorization: `Bearer ${token}`,
            }
        }).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.orderLines.length).to.be.greaterThan(0);

            const firstItem = response.body.orderLines[0];
            expect(firstItem.product.id).to.eq(6);
        });

    });
});
