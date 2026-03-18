class loginTestAssertions {
     checkCurrentURLIsEqual(){
        cy.url().should("include", "inventory.html")
        return this;
     }
}
export default loginTestAssertions