describe('Api orders', () => {
    const apiUrl = 'http://localhost:8081';
    let token;

    before(() => {
        cy.request('POST', `${apiUrl}/login`, {
            username: 'test2@test.fr',
            password: 'testtest',
        }).then((res) => {
            expect(res.status).to.eq(200);
            token = res.body.token;
        });
    });

    it('should reject GET /orders when not authenticated ', () => {
        cy.request(
            {
                method: 'GET',
                url: `${apiUrl}/orders`,
                failOnStatusCode: false,
            }
        ).then((response) => {
            expect(response.status).to.be.eq(401);
        })
    });



    it('should return the list of products in the cart', () => {
        cy.request(
            {
                method: 'GET',
                url: `${apiUrl}/orders`,
                headers: {
                    Authorization: `Bearer ${token}`,
                },

            }
        ).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('orderLines');
        })
    });

    it('should add an available product to the cart', () => {
        cy.request(
            {
                method: 'POST',
                url: `${apiUrl}/orders/add`,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: {
                    product: 6,
                    quantity: 1
                }
            }
        ).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('orderLines');
            expect(response.body.orderLines).to.have.property('id', 6);
        })
    });

    it('should fail to add an out-of-stock product to the cart', () => {
        cy.request(
            {
                method: 'POST',
                url: `${apiUrl}/orders/add`,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: {
                    productId: 3,
                    quantity: 1
                },

            }
        ).then((response) => {
            expect(response.status).to.eq(400);
        })
    })

})