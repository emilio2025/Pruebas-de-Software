const suma = require('./suma');

describe('Pruebas de la función suma', () => {
    
    // PRIMER ESCENARIO: sumar dos números positivos
    test('debe sumar dos números positivos correctamente', () => {
        expect(suma(2, 3)).toBe(5);
    });

});
