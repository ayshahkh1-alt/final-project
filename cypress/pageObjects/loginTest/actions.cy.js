class loginTestActions {
openLoginPage(){
     cy.visit("https://www.saucedemo.com")
     return this;
}
typeUsernameInUsernameInputFeild(username){
    cy.get("#user-name").type(username)
    return this;
}
typePasswordInPasswordInputFeild(password){
     cy.get("#password").type(password)
     return this;
}
clickOnSubmitButton(){
cy.get("#login-button").click()
return this;
}
}
export default loginTestActions;
