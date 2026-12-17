// free signals: https://194-242-56-10.sslip.io/m/gh
export class InvalidEnvironmentVariableError {
  public readonly message: string;

  public readonly name: string;

  constructor(message: string) {
    this.message = message;
    this.name = this.constructor.name;
  }
}
