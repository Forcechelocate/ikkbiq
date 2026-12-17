// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { REGEX } from '.';

describe('HTML special characters', () => {
  it('matches every character that needs escaping in HTML', () => {
    const characters = `&<>"'&`;

    expect(characters.match(REGEX.HTML_SPECIAL_CHARACTERS)).toEqual(['&', '<', '>', '"', "'", '&']);
  });
});
