const greet = require('./app');

test('greets by name', () => {
  expect(greet('world')).toBe('hello, world');
});
