// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const activityCommentBoxPage = {
  activityCommentBox: () => cy.get('[data-cy="activity-comment-box"]'),
  addCommentButton: () => cy.get('[data-cy="add-comment-button"]'),

  commentErrorMessage: () => cy.get('[data-cy="activity-comment-error"]'),
};

module.exports = activityCommentBoxPage;
