const codigo = document.getElementById('codigo');
const producto = document.getElementById('producto');
const cantidad = document.getElementById('cantidad');
const precio = document.getElementById('precio');
const categoria = document.getElementById('categoria');

const btnGuardar = document.getElementById('btnGuardar');
const btnLimpiar = document.getElementById('btnLimpiar');
const btnGenerarReportePDF = document.getElementById('btnGenerarReportePDF');

const tablaProductos = document.getElementById('tablaProductos');
const totalInventario = document.getElementById('totalInventario');

let productos = [];
let indiceEditar = null;

btnGuardar.addEventListener('click', function(){

    if(codigo.value === '' || producto.value === '' || cantidad.value === '' || precio.value === '' || categoria.value === ''){
        alert("Por favor, complete todos los campos.");
        return;
    }

    if(Number(precio.value) <= 0 || Number(cantidad.value) <= 0){
        alert("El precio y la cantidad deben ser mayores a cero.");
        return;
    }

    let nuevoProducto = {
        //Crear un nuevo objeto producto con los valores ingresados
        codigo: codigo.value,
        producto: producto.value,
        cantidad: Number(cantidad.value),
        precio: Number(precio.value),
        categoria: categoria.value
    };

    if(indiceEditar === null){
        //Si no se esta editando, agregar el nuevo producto al arreglo
        productos.push(nuevoProducto);
        //Agregar el nuevo producto al arreglo
    } else{
        productOS[indiceEditar] = nuevoProducto;
        //Si se esta editando, actualizar el producto existente en el arreglo
        indiceEditar = null; //Reiniciar el indice de edicion
        btnGuardar.textContent = "Guardar Productos";
        //Cambiar el texto del boton a "Guardar"
    }

    mostrarProductos(); //Mostrar los productos actualizados en la tabla
    limpiarCampos(); //Limpiar los campos del formulario
});

function mostrarProductos(){
    tablaProductos.innerHTML = "";
    let sumaInventario = 0;

    productos.forEach(function(item,index){
        let totalProducto = item.precio * item.cantidad;
        sumaInventario += totalProducto;

        let fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${item.codigo}</td>
            <td>${item.producto}</td>
            <td>${item.cantidad}</td>
            <td>$${item.precio.toFixed(2)}</td>
            <td>${item.categoria}</td>
            <td>$${totalProducto.toFixed(2)}</td>
            <td>
                <button class="btnEditar" data-index="${index}">Editar</button>
                <button class="btnEliminar" data-index="${index}">Eliminar</button>
            </td>
        `;
        tablaProductos.appendChild(fila);
    })
    totalInventario.textContent = `Total Inventario: $${sumaInventario.toFixed(2)}`;

}

function editarProducto(index){
    let item = productos[index];

    codigo.value = item.codigo;
    producto.value = item.producto;
    cantidad.value = item.cantidad;
    precio.value = item.precio;
    categoria.value = item.categoria;

    indiceEditar = index;
    btnGuardar.textContent = "Actualizar Producto";
}

function eliminarProducto(index){
    let configurar = confirm ("¿Está seguro de eliminar este producto?");
    if(configurar){
        productos.splice(index,1);
        mostrarProductos();
        limpiarFormulario();

    }
}

function limpiarFormulario(){
    codigo.value = '';
    producto.value = '';
    cantidad.value = '';
    precio.value = '';
    categoria.value = '';
    indiceEditar = null;
    btnGuardar.textContent = "Guardar Producto";
    
}
