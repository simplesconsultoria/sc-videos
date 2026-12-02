context('Example Acceptance Tests', () => {
  describe('Visit a page', () => {
    beforeEach(() => {
      // Given a logged in editor
      cy.viewport('macbook-16');
      cy.createContent({
        contentType: 'Document',
        contentId: 'document',
        contentTitle: 'Test document',
      });
      cy.autologin();
      cy.intercept('GET', '/**/document*').as('content');
    });

    it('As editor I can add edit a Page', function () {
      cy.visit('/document');
      cy.navigate('/document/edit');
      cy.wait('@content');
      // The edit form is a lazy chunk: saving before it is loaded fails.
      cy.get('form.ui.form').should('exist');
      cy.get('#toolbar-save').click();
      cy.url().should('match', /\/document$/);
    });
  });
});
