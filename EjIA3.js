//Desafío 3: El "Contador de Uso" (withCounter)
//Querés saber cuántas veces el usuario hace click en un botón o cuántas veces se llama a una función de cálculo.
//Tu tarea: Creá una función withCounter que reciba un callback.
//El resultado: Debe retornar una función que haga dos cosas:
//Ejecute el callback original.
//Mantenga una cuenta interna de cuántas veces fue llamada y haga un console.log de ese número.


const saludar = () => console.log("Hola!");

function withCounter(callback,){
    let contador =0;
    return saludo = ()=>{
        callback();
        console.log("Ejecuciones: "+contador);
        contador++
    }
}


const saludarContando = withCounter(saludar);

saludarContando(); // "Hola!" -> "Ejecuciones: 1"
saludarContando(); // "Hola!" -> "Ejecuciones: 2"

//Detalle a tener en cuenta
//cuando llamo a la funcion que retorne, que quedo guardada en la variable, en este caso saludarContando()
//Si a saludarContando no le paso ningun parametro
// a la hora de construir la funcion que se retorna, no necesito pasarle ningun parametro, con los que ya conoce la funcion principal deberia ser suficiente