describe("template spec", () => {
  it("Criacao de um Comando Customizado de Login", () => {
    cy.login(Cypress.env("username"), Cypress.env("password"));
  });
});

describe.only("template spec", () => {
  it("Criacao de um Comando Customizado de Login", () => {
    cy.visit("https://orangehrm.com");
    cy.get(":nth-child(1) > a > .social-icon")
      .should("have.attr", "href")
      .and("include", "https://www.facebook.com/OrangeHRM");
  });
});
