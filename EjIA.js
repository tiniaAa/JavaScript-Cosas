//Ejercicios de funciones de nivel superior, para practicar
//
//Desafío 1: El "Validador de Seguridad" (withValidator)
//Imaginate que tenés funciones que guardan datos, pero no querés que guarden cualquier verdura.
//Tu tarea: Creá una función llamada withValidator que reciba dos cosas:
//1-Una función original (la que hace el trabajo).
//2-Una función de validación (que devuelve true o false).
//El resultado: Debe retornar una nueva función que, cuando la ejecutes, primero pase los datos por el validador. Si el validador dice que está todo bien, ejecuta la original; si no, muestra un error en consola.

const guardarNombre = (nombre) => console.log("Nombre guardado: " + nombre);
const esLargo = (nombre) => nombre.length > 3;

function withValidator(guardarNombre,esLargo){
    
    return Validacion = (nombre) => {
        if (esLargo(nombre)==true){
            guardarNombre(nombre)   
        }
        else console.log("Error : validación fallida");
    } 
}

const guardarSeguro = withValidator(guardarNombre, esLargo);

guardarSeguro("Solcito"); // "Error: Validación fallida"
guardarSeguro("Francisco"); // "Nombre guardado: Francisco"

//Explicacion del codigo:
//Primero defino las 2 arrog función, una validadora y la otra para "guardar" el nombre
//Luego creo la funcion withValidator, a la que le paso las 2 funciones anteriormente creadas
//dentro de la funcion de nivel superior creada, retorno otra funcion, que hace el trabajo de verificar
//luego guardo en una funcion declarada esa funcion que devuelve el withValidator
// y esa const donde la guarde, luego le paso el parametro que quiero validar