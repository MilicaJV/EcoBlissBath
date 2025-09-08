describe('Api reviews', () => {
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


    it('should allow a logged-in user to post a review ', () => {

        cy.request(
            {
                method: 'POST',
                url: `${apiUrl}/reviews`,
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: {
                    title: 'Bien',
                    comment: 'Bien, mais un peu cher',
                    rating: 5
                }
            }
        ).then((response) => {
            expect(response.status).to.eq(200);
            expect(response.body.comment).to.include('Bien')
        })
    });
})