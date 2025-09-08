describe('Api products', () => {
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
    it('return list with product details', () => {
        cy.request(
            {
                method: 'GET',
                url: `${apiUrl}/products/6`,
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        ).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body).to.have.property('id', 6);
            expect(response.body).to.have.property('name', 'Dans la forêt');
            expect(response.body).to.have.property('availableStock');
            expect(response.body).to.have.property('description');
            expect(response.body).to.have.property('price');

        })
    })
})