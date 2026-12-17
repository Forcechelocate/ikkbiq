// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const InvalidCollectionNameError = require('./invalid-collection-name.error');

describe('InvalidCollectionNameError', () => {
  const message = 'an error message';

  it('exposes the message it was created with', () => {
    const exception = new InvalidCollectionNameError(message);

    expect(exception.message).toEqual(message);
  });

  it('exposes the name of the exception', () => {
    const exception = new InvalidCollectionNameError(message);

    expect(exception.name).toEqual('InvalidCollectionNameError');
  });
});
