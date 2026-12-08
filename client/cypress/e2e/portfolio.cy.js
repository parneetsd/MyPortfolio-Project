describe("Portfolio Website Testing", () => {
    it("Tests portfolio navigation", () => {
        cy.visit("http://localhost:3001");
        cy.get('#root nav a[href="/about"]').click();
        cy.get('#root a[href="/projects"]').click();
        cy.get('#root a[href="/education"]').click();
        cy.get('#root a[href="/services"]').click();
        cy.get('#root a[href="/contact"]').click();
        cy.get('#root a[href="/signup"]').click();
        cy.get('#root a[href="/signin"]').click();
        cy.get('#root a[href="/"]').click();
        cy.get('#root a.active').click();
        cy.get('#root nav a[href="/about"]').click();
        cy.get('#root a[href="/projects"]').click();
        cy.get('#root a[href="/education"]').click();
        cy.get('#root a[href="/services"]').click();
        cy.get('#root a[href="/contact"]').click();
        cy.get('#root a[href="/signup"]').click();
        cy.get('#root nav').click();
        cy.get('#root a[href="/signin"]').click();
        cy.get('#root a[href="/"]').click();
    });
});