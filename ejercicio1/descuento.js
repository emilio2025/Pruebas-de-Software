// Paso 2: Implementación básica
// const aplicarDescuento = (monto) => {
//     if (monto > 300) {
//         return monto * 0.9;
//     }
//     return monto;
// }

// Paso 3: Código refactorizado con constantes y mejor legibilidad
const aplicarDescuento = (monto) => {
    const DESCUENTO = 0.10;
    const MONTO_MINIMO = 300;
    
    if (monto > MONTO_MINIMO) {
        return monto - (monto * DESCUENTO);
    }
    
    return monto;
}

module.exports = aplicarDescuento;
