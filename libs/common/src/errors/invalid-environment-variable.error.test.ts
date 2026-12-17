// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { InvalidEnvironmentVariableError } from './invalid-environment-variable.error';

describe('InvalidEnvironmentVariableError', () => {
  const message = 'an error message';

  it('exposes the message it was created with', () => {
    const exception = new InvalidEnvironmentVariableError(message);

    expect(exception.message).toEqual(message);
  });

  it('exposes the name of the exception', () => {
    const exception = new InvalidEnvironmentVariableError(message);

    expect(exception.name).toEqual('InvalidEnvironmentVariableError');
  });
});
