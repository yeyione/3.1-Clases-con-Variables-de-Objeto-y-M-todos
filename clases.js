
class Producto {
  /**
   * Constructor: se ejecuta al crear una nueva instancia
   * @param {string} nombre - Nombre del producto
   * @param {number} precio - Precio del producto
   * @param {string} categoria - Categoría del producto
   */
  constructor(nombre, precio, categoria) {
    this.nombre = nombre;
    this.precio = precio;
    this.categoria = categoria;
  }

  /**
   * Método mostrarDetalle
   * Devuelve una descripción completa del producto en forma de string
    @returns {string} Descripción del producto
   */
  mostrarDetalle() {
    return `Producto: ${this.nombre} | Precio: $${this.precio.toFixed(2)} MXN | Categoría: ${this.categoria}`;
  }
}


function mostrarProducto() {
  
  const miProducto = new Producto("Cuaderno Mágico", 89.99, "Papelería");

  
  const detalle = miProducto.mostrarDetalle();

  
  const contenedor = document.getElementById("resultado");
  const tarjeta = document.getElementById("tarjeta-producto");

 
  document.getElementById("prod-nombre").textContent = miProducto.nombre;
  document.getElementById("prod-precio").textContent = `$${miProducto.precio.toFixed(2)} MXN`;
  document.getElementById("prod-categoria").textContent = miProducto.categoria;
  document.getElementById("prod-detalle").textContent = detalle;

  
  contenedor.style.display = "block";
  tarjeta.classList.add("visible");

 
  console.log("Instancia creada:", miProducto);
  console.log("Detalle:", detalle);
}