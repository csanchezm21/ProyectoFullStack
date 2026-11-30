
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
// Importamos las herramientas para manejar monedas y configuraciones regionales
import { CurrencyPipe, registerLocaleData } from '@angular/common';
// Importamos los datos regionales del español de Colombia
import localeEsCo from '@angular/common/locales/es-CO';
import { RouterLink } from '@angular/router';
import { Api, Producto } from '../../services/api';

registerLocaleData(localeEsCo);
// Configuración del componente Inicio
@Component({
  
  selector: 'app-inicio',
  imports: [RouterLink, CurrencyPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio implements OnInit {

  // Variable donde almacenaremos los productos recibidos del Backend
productos: Producto[] = [];

// Devuelve la imagen correspondiente a cada producto
obtenerImagen(nombre: string): string {

  // Convertimos el nombre a minúsculas para facilitar la comparación
  const nombreProducto = nombre.toLowerCase();

  if (nombreProducto.includes('monitor')) {
    return '/images/monitor.jpg';
  }

  if (nombreProducto.includes('audifonos')) {
    return '/images/audifonos.jpg';
  }

  if (nombreProducto.includes('teclado')) {
    return '/images/teclado.jpg';
  }

  if (nombreProducto.includes('cpu')) {
    return '/images/cpu.jpg';
  }

  // Imagen predeterminada si no encontramos una coincidencia
  return '/images/monitor.jpg';
}

// Indica si estamos esperando la respuesta del Backend
cargando: boolean = true;

// Almacena un mensaje si ocurre un error al consultar los productos
mensajeError: string = '';
  

  // Inyectamos el servicio Api para comunicarnos con .NET
 constructor(
  private api: Api,
  private cdr: ChangeDetectorRef
) {}

  // Se ejecuta automáticamente cuando Angular inicia el componente
  ngOnInit(): void {

    // Solicitamos los productos al Backend
    this.api.getProductos().subscribe({

      // Se ejecuta cuando recibimos una respuesta correcta
      next: (respuesta) => {

        // Guardamos los productos recibidos en nuestra variable
        this.productos = respuesta.data;
        // Indicamos que terminó la carga
        this.cargando = false;

        this.cdr.markForCheck();
   
        // Comprobamos los productos recibidos
        console.log('Productos recibidos desde la API:', this.productos);
      },

      error: (error) => {

        // Indicamos que terminó la carga
        this.cargando = false;

        // Guardamos un mensaje para mostrarlo al usuario
        this.mensajeError = 'No fue posible cargar los productos. Intenta nuevamente.';

        // Notificamos a Angular que debe actualizar la vista
        this.cdr.markForCheck();

        console.error('Error al consultar productos:', error);
      }

    });

  }

}
