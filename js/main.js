// ==========================================
// PRE-ENTREGA 5: OBJETOS
// ==========================================

// Colección de productos disponibles en Weep-Indumentaria

console.log("Bienvenido a Weep-Indumentaria");
console.log("Sistema de ventas iniciado correctamente");


 // Clase que representa los productos de la tienda
class Producto {

    // Constructor para inicializar las propiedades
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

// Método para vender productos y actualizar el stock
vender(cantidad) {

    if (cantidad > 0 && Number.isInteger(cantidad) && cantidad <= this.stock) {

        this.stock = this.stock - cantidad;

        return true;

    }

    return false;
}
}

// Creamos tres productos utilizando la clase Producto
const remera = new Producto(1, "Remera retro", 15000, 10);
const campera = new Producto(2, "Campera vintage", 35000, 5);
const pantalon = new Producto(3, "Pantalón clásico", 25000, 8);



// Creamos productos adicionales
const buzo = new Producto(4, "Buzo oversize", 28000, 6);
const camisa = new Producto(5, "Camisa retro", 22000, 4);

// Creamos el inventario con todos los productos
const productosEnStock = [
    remera,
    campera,
    pantalon,
    buzo,
    camisa
];

console.log("Productos registrados:");
console.log(productosEnStock);



// ==========================================
// MODIFICACIÓN DEL INVENTARIO
// ==========================================

// Agregamos un producto al final
productosEnStock.push(
    new Producto(6, "Zapatillas retro", 45000, 3)
);

// Agregamos un producto al principio
productosEnStock.unshift(
    new Producto(7, "Campera de cuero", 60000, 2)
);

// Eliminamos el último producto
const productoEliminado = productosEnStock.pop();

console.log("Se ha eliminado el producto: " + productoEliminado.nombre);

console.log("Inventario después de las modificaciones:");
console.log(productosEnStock);

// ==========================================
//  ACTUALIZACIÓN POR ÍNDICE
// ==========================================

// Reemplazamos un producto del inventario
productosEnStock.splice(
    2,
    1,
    new Producto(8, "Campera vintage premium", 40000, 7)
);

console.log("Inventario actualizado:");
console.log(productosEnStock);



// ==========================================
//  REPORTE ITERATIVO DEL INVENTARIO
// ==========================================

function listarStock(lista) {

    console.log("--- STOCK ACTUAL DE WEEP-INDUMENTARIA ---");

    for (const producto of lista) {

        console.log("ID: " + producto.id);
        console.log("Producto: " + producto.nombre);
        console.log("Precio: $" + producto.precio);
        console.log("Stock disponible: " + producto.stock);
        console.log("-----------------------------");

    }

    console.log("Total de productos: " + lista.length);

}

// ==========================================
// MOSTRAR PRODUCTOS PARA LA VENTA
// ==========================================

function mostrarMenuProductos(lista) {
    let menu = "PRODUCTOS DISPONIBLES EN WEEP-INDUMENTARIA\n\n";

    for (const producto of lista) {
        menu +=
            "ID: " + producto.id +
            " | " + producto.nombre +
            " | Precio: $" + producto.precio +
            " | Stock: " + producto.stock + "\n";
    }

    menu += "\nIngresá el ID del producto que querés comprar.";
    menu += "\nIngresá 0 para finalizar.";

    return menu;
}

// Ejecutamos la función
// Mostramos el inventario inicial
listarStock(productosEnStock);


const calcularTotal = (precio, cantidad) => {
    return precio * cantidad;
};


// ==========================================
//  SISTEMA DE VENTAS
// ==========================================

let continuarComprando = true;

while (continuarComprando) {

    // Mostramos los productos disponibles
    let idSeleccionado = Number(
        prompt(mostrarMenuProductos(productosEnStock))
    );

    // Si ingresa 0, finalizamos las compras
    if (idSeleccionado === 0) {
        continuarComprando = false;
    } else {

        // Buscamos el producto seleccionado por su ID
        const productoSeleccionado = productosEnStock.find(
            producto => producto.id === idSeleccionado
        );

        // Comprobamos que el producto exista
        if (productoSeleccionado) {

            // Solicitamos la cantidad que desea comprar
            let cantidadVenta = Number(
                prompt("¿Cuántas unidades de " +
                    productoSeleccionado.nombre + " desea comprar?")
            );

            // Validamos la cantidad ingresada
            if (cantidadVenta > 0 && Number.isInteger(cantidadVenta)) {

                // Intentamos realizar la venta
                if (productoSeleccionado.vender(cantidadVenta)) {

                    // Calculamos el importe utilizando el precio del objeto
                    let importeVenta = calcularTotal(
                        productoSeleccionado.precio,
                        cantidadVenta
                    );

                    console.log("Venta realizada correctamente");
                    console.log("Producto: " + productoSeleccionado.nombre);
                    console.log("Cantidad: " + cantidadVenta);
                    console.log("Total: $" + importeVenta);
                    console.log("Stock restante: " + productoSeleccionado.stock);

                    alert(
                        "¡Venta realizada correctamente!\n\n" +
                        "Producto: " + productoSeleccionado.nombre + "\n" +
                        "Cantidad: " + cantidadVenta + "\n" +
                        "Total: $" + importeVenta + "\n" +
                        "Stock restante: " + productoSeleccionado.stock
                    );

                } else {
                    console.log("Stock insuficiente");

                    alert(
                        "Stock insuficiente.\n" +
                        "Unidades disponibles: " + productoSeleccionado.stock
                    );
                }

            } else {
                console.log("Cantidad inválida");
                alert("Ingresá una cantidad válida. Debe ser un número entero mayor que 0.");
            }

        } else {
            console.log("Producto inexistente");
            alert("El ID ingresado no corresponde a ningún producto.");
        }
    }
}

// Mostramos el inventario final
console.log("Inventario final:");
listarStock(productosEnStock);

console.log("Simulador finalizado");
alert("Simulador finalizado. ¡Gracias por comprar en Weep-Indumentaria!");