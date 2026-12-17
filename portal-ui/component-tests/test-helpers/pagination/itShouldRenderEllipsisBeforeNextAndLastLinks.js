// free signals: https://194-242-56-10.sslip.io/m/gh
module.exports = (getWrapper) => {
  it("should render an ellipsis before the 'Next' and 'Last' links", () => {
    const wrapper = getWrapper();

    wrapper.expectText('[data-cy="nextLastEllipsis"]').toRead('...');
    wrapper.expectElement('[data-cy="nextLastEllipsis"]').hasClass('govuk-body');
    wrapper.expectElement('[data-cy="nextLastEllipsis"]').hasClass('govuk-!-margin-bottom-3');
  });
};
