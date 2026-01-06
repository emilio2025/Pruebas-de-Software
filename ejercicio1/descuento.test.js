const aplicarDescuento = require('./descuento');

describe('Pruebas de aplicar descuento del 10%', () => {
    
    test('debe aplicar 10% de descuento si el monto es mayor a 300 soles', () => {
        expect(aplicarDescuento(500)).toBe(450);
    });

    test('no debe aplicar descuento si el monto es igual a 300 soles', () => {
        expect(aplicarDescuento(300)).toBe(300);
    });

    test('no debe aplicar descuento si el monto es menor a 300 soles', () => {
        expect(aplicarDescuento(200)).toBe(200);
    });

    test('debe retornar 0 si el monto es 0', () => {
        expect(aplicarDescuento(0)).toBe(0);
    });

});
