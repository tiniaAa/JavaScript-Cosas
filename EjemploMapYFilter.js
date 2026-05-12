// en este ejemplo se recrea el mp y filter
// osea su estructura interna

//Estructura del Map
function myMap(array, callback, thisArg) {
    // 1. Creamos un array vacío, pero con el mismo tamaño que el original
    const result = new Array(array.length);
    
    // 2. Lo recorremos de punta a punta
    for (let i = 0; i < array.length; i++) {
        
        // 3. Verificamos que no sea un "agujero" (índice vacío)
        if (i in array) {
            // 4. Ejecutamos el callback usando .call() para pasarle el thisArg.
            // Le mandamos los 3 datos que pide el enunciado: elemento, índice, array
            const valorTransformado = callback.call(thisArg, array[i], i, array);
            
            // 5. Guardamos el resultado en la misma posición de la caja nueva
            result[i] = valorTransformado;
        }
    }
    
    // 6. Entregamos la caja nueva
    return result;
}



//Estructura del filter
function myFilter(array, callback, thisArg) {
    // 1. Creamos un array completamente vacío
    const result = [];
    
    // 2. Lo recorremos de punta a punta
    for (let i = 0; i < array.length; i++) {
        
        // 3. Verificamos que no sea un "agujero"
        if (i in array) {
            // 4. Ejecutamos el callback. Si devuelve true, el elemento pasa la prueba
            const pasaElFiltro = callback.call(thisArg, array[i], i, array);
            
            if (pasaElFiltro) {
                // 5. Lo empujamos al nuevo array
                result.push(array[i]);
            }
        }
    }
    
    // 6. Entregamos la caja con los que sobrevivieron
    return result;
}



//El callback.call(thisArg, arg1, arg2, arg3) es una forma de decirle a la función: "Che, ejecutate, pero hacé de cuenta que tu dueño (tu this) es este thisArg que te paso acá, y además tomá estos parámetros". Es clave para cumplir con el requisito del thisArg opcional que te pedía el ejercicio.
