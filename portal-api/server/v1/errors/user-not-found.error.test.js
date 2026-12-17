// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const UserNotFoundError = require('./user-not-found.error');

describe('UserNotFoundError', () => {
  const userIdentifier = 'exampleIdOrName';

  it('exposes the userIdentifier in a formatted message', () => {
    const exception = new UserNotFoundError({ userIdentifier });

    expect(exception.message).toEqual(`Failed to find user: ${userIdentifier}`);
  });

  it('exposes the name of the exception', () => {
    const exception = new UserNotFoundError({ userIdentifier });

    expect(exception.name).toEqual('UserNotFoundError');
  });

  it('exposes the cause if a cause is provided', () => {
    const cause = 'exampleCause';
    const exception = new UserNotFoundError({ userIdentifier, cause });

    expect(exception.cause).toEqual(cause);
  });

  it('does not expose a cause if a cause is not provided', () => {
    const exception = new UserNotFoundError({ userIdentifier });

    expect(exception.cause).toBeUndefined();
  });
});
