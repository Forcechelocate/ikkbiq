// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
beforeAll(async () => {
  if (!console.error.mock) {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  }
});

afterAll(async () => {
  if (console.error.mock) {
    console.error.mockRestore();
  }
});
