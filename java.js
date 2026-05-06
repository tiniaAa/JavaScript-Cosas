//Funciones de orden superior
//Ejemplo 1: útil para eventos que solo deben dispararse una vez, como el envío de un formulario o la inicialización de una librería.
function once(callback) {
  let llamado = false;
  let resultado;

  return function(...args) {
    if (!llamado) {
      llamado = true;
      resultado = callback(...args);//el ...args, se utiliza  para para guardar todos los argumentos que le pasamos a la funcion si importar la cantidad, lo guarda en un array y luego lo desarma.
      return resultado;
    }
    return resultado;
  };
}

function memoize(callback) {
  const cache = {};

  return function(...args) {
    const clave = JSON.stringify(args);

    if (clave in cache) {
      console.log('Obteniendo de la caché...');
      return cache[clave];
    }

    const resultado = callback(...args);
    cache[clave] = resultado;
    return resultado;
  };
}

function andLogger(callback1, callback2) {
  return function(...args) {
    const res1 = callback1(...args);
    const res2 = callback2(...args);

    console.log(`Log - Resultado 1: ${res1}`);
    console.log(`Log - Resultado 2: ${res2}`);

    return { res1, res2 };
  };
}