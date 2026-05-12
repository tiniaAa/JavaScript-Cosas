//Reduce con arrays u objetos

//Ejemplo de reduce con objetos
const personas = [
    { nombre: "Sol", edad: 15 },
    { nombre: "Fran", edad: 25 },
    { nombre: "Leo", edad: 30 }
];
const mayoresTransformados = personas.reduce((mochila, persona) => {
       if (persona.edad >= 18) {
        // Transformamos y guardamos todo en el mismo paso
        mochila.push(persona.nombre.toUpperCase());
    }
    return mochila;
}, []); // Mochila vacía
console.log(mayoresTransformados); // Resultado: ["FRAN", "LEO"]

//Ejemplo de reduce con una propiedad, acumulando segun una propiedad
function agruparPorPropiedad(items, propiedad) {
  // El reduce recibe dos cosas: el callback y un valor inicial (el {} del final)
  return items.reduce((acumulador, item) => {
    
    // 1. Nos fijamos qué valor tiene este ítem en la propiedad que pedimos
    // Ejemplo: si propiedad es 'rol', llave podría ser 'admin' o 'user'
    const llave = item[propiedad];

    // 2. Si esa categoría todavía no existe en nuestro objeto acumulador, la creamos como un array vacío
    if (!acumulador[llave]) {
      acumulador[llave] = [];
    }

    // 3. Empujamos el ítem actual adentro de la categoría que le corresponde
    acumulador[llave].push(item);

    // 4. Entregamos el acumulador listo para la siguiente vuelta
    return acumulador;
    
  }, {}); // <-- ¡Este {} es clave! Es cómo arranca nuestro acumulador en la vuelta 1
}

//Ejemplo de reduce con numeros, acumulando el valor de un numero
function sumarValores(numeros) {
  // TODO: Implementa usando reduce
    const suma = numeros.reduce((acum,num)=>acum+num,0)
  return suma;
}




//Ejemplo con indice anidado
function construirIndiceAnidado(items, prop1, prop2) {
  
  return items.reduce((acumulador, item) => {
    // Sacamos los valores que vamos a usar como "etiquetas"
    const nivel1 = item[prop1]; // Ej: El País
    const nivel2 = item[prop2]; // Ej: La Ciudad

    // 1. Verificamos el primer nivel (El Cajón)
    // Si el cajón no existe, lo creamos como un OBJETO vacío (para meterle carpetas después)
    if (!acumulador[nivel1]) {
      acumulador[nivel1] = {};
    }

    // 2. Verificamos el segundo nivel (La Carpeta adentro del Cajón)
    // Nos metemos al cajón (acumulador[nivel1]) y nos fijamos si existe la carpeta
    // Si no existe, la creamos como un ARRAY vacío (para meterle los expedientes)
    if (!acumulador[nivel1][nivel2]) {
      acumulador[nivel1][nivel2] = [];
    }

    // 3. Guardamos el ítem
    // Vamos al cajón, abrimos la carpeta, y empujamos el papel adentro
    acumulador[nivel1][nivel2].push(item);

    // 4. Devolvemos el mueble completo para la siguiente vuelta
    return acumulador;

  }, {}); // Arrancamos con el mueble vacío
}

//creando una copia segura, osea no mutando el array que se nos envia
function sumarConCopiaSegura(numeros) {
  
  // Usamos 'function' tradicional en vez de '=>'
  return numeros.reduce(function(acumulador, numero) {
      
      // En vez de mutar (ej: acumulador.total = acumulador.total + numero)
      // Fabricamos y retornamos un OBJETO 100% NUEVO en cada vuelta:
      return {
          ...acumulador,                     // 1. Sacamos la fotocopia del acumulador viejo
          total: acumulador.total + numero   // 2. Le sumamos el número nuevo al total
      };

  }, { total: 0 }); // Arrancamos con este objeto base
}

const misNumeros = [10, 20, 30];
console.log(sumarConCopiaSegura(misNumeros)); // Resultado: { total: 60 }
//Explicacion:
//La regla de oro de la Inmutabilidad: Nunca, pero nunca, le cambiás el valor directamente a la variable acumulador.
//Las llaves { }: Al poner el return { ... }, estás creando una caja (objeto) completamente nueva de fábrica en cada paso.
//Los tres puntitos (...acumulador): Es la fotocopiadora. Le dice a JavaScript: "Agarrá todo lo que tenía la caja vieja y metelo en la caja nueva".
//La actualización (total: ...): Como lo escribís después de los tres puntitos, le estás diciendo: "Pisá el valor viejo del total con esta nueva suma".

//Basicamente, ...acumulador , crea algo nuevo en donde guardarlo, accedo a la propiedad que quiero sumar y le sumo, luego retorno esa copia sumada
