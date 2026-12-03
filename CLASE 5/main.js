const Productos = ["detergente ", "jabon ", "lavandina ", "desodorante ", "esponja"]
console.log ("LISTA orginal: " + Productos)

Productos.push ("escoba ")
console.log ("LISTA agregando un elemento al final: " + Productos)
Productos.unshift ("secador de piso")
console.log ("LISTA agregando un elemento al principio: " + Productos)
const elementoEliminado = Productos.pop();
console.log("Se ha eliminado el elemento " + elementoEliminado);

const Buscado = prompt ("ingrese el nombre del producto que busca :")
console.log ("El Producto buscado es: " + Buscado + " " + Productos.includes(Buscado))

const indiceBuscado = Productos.indexOf(Buscado);
if (indiceBuscado !== -1) {
    const nuevoNombre = prompt("ingrese el nombre de este nuevo producto");
    Productos.splice(indiceBuscado, 1, nuevoNombre)
} else {
    console.log ("El Producto" + Buscado+ " No se encuentra en la lista") }

console.log ("El producto buscado se encuentra en la posición " + indiceBuscado)

console.log ("LISTA ACTUALIZADA: " + Productos)

console.log("DETALLE DE PRODUCTOS EN STOCK");
for (const producto of Productos) {
    console.log ("PRODUCTOS DISPONIBLES: " + Productos);
}