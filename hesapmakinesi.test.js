const add = require('./hesapmakinesi');

// 1. Happy Path (Mutlu Senaryo)
test('2 + 3 eşittir 5 olmalı', () => {
    expect(add(2, 3)).toBe(5);
});

// 2. Negative Test (Negatif Sayılar)
test('Negatif sayılarla toplama: -1 + -1 eşittir -2 olmalı', () => {
    expect(add(-1, -1)).toBe(-2);
});

// 3. Edge Case (Sınır Durumu)
test('Ondalıklı sayılar: 0.1 + 0.2 yaklaşık 0.3 olmalı', () => {
    expect(add(0.1, 0.2)).toBeCloseTo(0.3); 
});