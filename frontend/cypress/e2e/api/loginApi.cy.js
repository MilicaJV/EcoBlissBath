describe('Api authentication', () => {
    it('authentication with valid credentials ', () => {
        cy.request(
            {
                method: 'POST',
                url: ' http://localhost:8081/login',
                body: {
                    username: 'test2@test.fr',
                    password: 'testtest'
                }
            }
        ).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('token')
        })
    });
    it('authentication with bad credentials', () => {
        cy.request(
            {
                failOnStatusCode: false,
                method: 'POST',
                url: ' http://localhost:8081/login',
                body: {
                    username: 'toto@test.fr',
                    password: 'toto'
                }
            }
        ).then((response) => {
            expect(response.status).to.eq(401);

        })

    })
})