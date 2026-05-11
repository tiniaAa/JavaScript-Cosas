//Ejemplo de array sobre el que se trabaja 
[
  { "id": 1, "name": "Ana", "age": 28, "sales": 1500, "region": "Norte" },
  { "id": 2, "name": "Luis", "age": 34, "sales": 2300, "region": "Sur" },
  { "id": 3, "name": "Marta", "age": 22, "sales": 800, "region": "Este" },
  { "id": 4, "name": "Carlos", "age": 45, "sales": 1200, "region": "Oeste" },
  { "id": 5, "name": "Sofía", "age": 30, "sales": 2700, "region": "Norte" }
]



//Pasar nombres a mayúsculas (map)

function getNamesUpperCase(users) {
    const NombreUpperCase = users.map(nombre => {
        return nombre.toUpperCase(); 
    });

    return NombreUpperCase;
}

//Filtrar ventas mayores a 1000 (filter)
function filterHighSales(users) {
    // Acá usaste el return implícito como un campeón
    const filtro = users.filter(user => user.venta > 1000);

    return filtro;
}

//Crear objetos solo con name y sales (map)
function getNameAndSales(users) {
    const vuelto = users.map(user => {
        return {
            name: user.name, // Corrección del nombre de la clave
            sales: user.sales
        }
    });
    
    return vuelto;
}

//Filtrar por región "Norte" y mayores de 25 (filter)
function filterNorthRegionOlder(users) {
    const filtRegion = users.filter(user => {
        // Con las comillas agregadas para que 'Norte' sea un texto
        return user.region === 'Norte' && user.age > 25; 
    });
    
    return filtRegion;
}

