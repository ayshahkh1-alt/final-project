import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor";
import loginTestActions from "../../../../pageObjects/loginTest/actions.cy";
import sharedActions from "../../../../pageObjects/loginTest/shared/actions.cy";
import loginTestAssertions from "../../../../pageObjects/loginTest/assertions.cy";

Before({ tags: "@TC123 or @TC122" }, () => {
  cy.visit("https://www.saucedemo.com");
  cy.get("#user-name").type("standard_user");
  cy.get("#password").type("secret_sauce");
  cy.get("#login-button").click();
});
const loginTest =  new loginTestActions()
const sharedAction = new sharedActions()
const loginTestAssertion =new loginTestAssertions()
Given("user opens SauceDemo website", () => {
 // cy.visit("https://www.saucedemo.com");
 loginTest.openLoginPage()
});

When("the user types {string} in username input field", (username) => {
  //cy.get("#user-name").type(username);
  loginTest.typeUsernameInUsernameInputFeild(username)
});

When("the user types {string} in password input field", (password) => {
 // cy.get("#password").type(password);
loginTest.typePasswordInPasswordInputFeild(password)
});

When("the user clicks on login button", () => {
  //cy.get("#login-button").click();
  loginTest.clickOnSubmitButton()
  sharedAction.takeScreenshot()
});

Then("user should be redirected to inventory page", () => {
 // cy.url().should("include", "inventory.html");
loginTestAssertion.checkCurrentURLIsEqual()
});

When("user adds product to cart", () => {
  cy.get(".inventory_item").first().find("button").click();
  cy.get(".shopping_cart_link").click();
});

When("user starts checkout", () => {
  cy.get("#checkout").click();
});

Then("checkout page should be displayed", () => {
  cy.url().should("include", "checkout-step-one");
});

When("user logs out", () => {
  cy.get("#react-burger-menu-btn").click();
  cy.get("#logout_sidebar_link").click();
});

Then("user should be redirected to login page", () => {
  cy.url().should("eq", "https://www.saucedemo.com/");
});