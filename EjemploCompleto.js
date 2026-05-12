//tarea es procesar este array para generar un reporte que incluya:
//Filtrar las ventas que ocurrieron en el año 2023.
//Mapear las ventas para calcular el total de cada venta (cantidad * precioUnitario).
//Reducir el resultado para obtener un objeto que acumule el total vendido por categoría.

//array de ejemplo
const ventas = [
  { id: 1, producto: 'Camisa', categoria: 'Ropa', cantidad: 3, precioUnitario: 20, fecha: '2023-01-15' },
  { id: 2, producto: 'Pantalón', categoria: 'Ropa', cantidad: 2, precioUnitario: 30, fecha: '2022-12-20' },
  { id: 3, producto: 'Zapatos', categoria: 'Calzado', cantidad: 1, precioUnitario: 50, fecha: '2023-03-10' },
];

//Codigo aplicando: map filter y reduce

function reporte (ventas){
    //Fileter
    const venta2023 = ventas.filter(venta =>venta.fecha.startsWith('2023'));

    //Map
    const tot = venta2023.map(total =>{
        return{
            categoria:total.categoria,
            totalVenta:total.cantidad*total.precioUnitario
        }
    })
    
    //reduce
    const reducido = tot.reduce((acum,vent)=>{
        let filtro = vent.categoria;
        
        if(!acum[filtro]){
            acum[filtro]=0;
        }
        acum[filtro]+=vent.totalVenta;
        return acum;
    },{})
    return reducido;
}




