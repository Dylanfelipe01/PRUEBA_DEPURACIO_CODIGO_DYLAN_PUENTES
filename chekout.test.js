const { calculateTotal, applyDiscount } = require('./carrito');

test('calculateTotal([10, 20, 30]) debe retornar 60', () => {
  expect(calculateTotal([10, 20, 30])).toBe(60);
});

test('calculateTotal([5, 5]) debe retornar 10', () => {
  expect(calculateTotal([5, 5])).toBe(10);
});

test('applyDiscount(100, 10) debe retornar 90', () => {
  expect(applyDiscount(100, 10)).toBe(90);
});

test('applyDiscount(200, 50) debe retornar 100', () => {
  expect(applyDiscount(200, 50)).toBe(100);
});

test('calculateTotal([]) debe retornar 0 cuando el arreglo esta vacio', () => {
  expect(calculateTotal([])).toBe(0);
});

test('calculateTotal([42]) debe retornar 42 cuando el arreglo tiene un solo elemento', () => {
  expect(calculateTotal([42])).toBe(42);
});