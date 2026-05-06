//Desafío 2: El "Temporizador de Demora" (withDelay)
//A veces no queremos que algo pase ya mismo, o queremos "envolver" una función para que siempre tarde un poquito.
//Tu tarea: Creá una función withDelay que reciba una función y una cantidad de milisegundos.
//El resultado: Debe retornar una función que, al ser llamada, espere ese tiempo antes de ejecutar la lógica original. (Pista: vas a necesitar setTimeout).




const avisarAsado = () => console.log("¡El asado ya está listo!");

function withDelay(aviso,tiempo){
    return espera=() =>{
        setTimeout(aviso,tiempo)
    }
}

const avisarConEspera = withDelay(avisarAsado, 2000);

avisarConEspera(); // (Aparece el mensaje después de 2 segundos)

//Explicacion
//seteo el mensaje, luego la funcion padre seria, luego lo que debe hacer la funcion que retorna y se va a guardar en un "variable funcion"
//luego creo esa "variable funcion"  llamo a la funcion "padre" o de nivel superior mejor dicho y le paso los parametros de va a necesitar la funcion de retorno
//luego llamo a la "copia" de la funcion de retorno y de ser necesario, le paso los argumentos que necesita para trabajar

// En otras palabras, la funcion de nivel superior (padre), recibe los parametro que van a decirle que hacer a la funcion de retorno, o las funcions que voy a utilizar dentro del retorno
//Cuando llamo a la copia de la funcion de retorno, le paso si es necesario, los parametros que necesito setear para su funcionamiento correcto
//osea, la principal da las herramientas y la de retorno "secundaria" le doy los datos para trabajar y ella trabaja