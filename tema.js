/*
 * Modo claro u oscuro.
 *
 * Se carga en el <head>, sin defer, para fijar el tema antes de que se pinte la
 * página: así no hay un destello del modo equivocado. Por eso va aparte de
 * app.js.
 *
 * Sin una elección guardada, sigue al sistema (y cambia si el sistema cambia).
 * El botón de la cabecera guarda la elección en este navegador, en
 * localStorage: no es una cookie y no sale del equipo.
 */
( function () {
	'use strict';

	const raiz = document.documentElement;
	const sistema = window.matchMedia( '(prefers-color-scheme: dark)' );
	let elegido = null;

	try {
		elegido = localStorage.getItem( 'tema' );
	} catch ( e ) {
		// Almacenamiento bloqueado: se sigue al sistema.
	}

	function efectivo() {
		if ( elegido === 'claro' || elegido === 'oscuro' ) {
			return elegido;
		}

		return sistema.matches ? 'oscuro' : 'claro';
	}

	function aplicar() {
		const tema = efectivo();
		const boton = document.querySelector( '[data-tema-boton]' );

		raiz.setAttribute( 'data-tema', tema );

		if ( boton ) {
			boton.setAttribute( 'aria-pressed', tema === 'oscuro' ? 'true' : 'false' );
			boton.title = tema === 'oscuro' ? 'Pasar a modo claro' : 'Pasar a modo oscuro';
		}
	}

	aplicar();

	function alCambiarElSistema() {
		if ( ! elegido ) {
			aplicar();
		}
	}

	if ( sistema.addEventListener ) {
		sistema.addEventListener( 'change', alCambiarElSistema );
	} else if ( sistema.addListener ) {
		sistema.addListener( alCambiarElSistema );
	}

	document.addEventListener( 'DOMContentLoaded', function () {
		const boton = document.querySelector( '[data-tema-boton]' );

		if ( ! boton ) {
			return;
		}

		aplicar();

		boton.addEventListener( 'click', function () {
			elegido = efectivo() === 'oscuro' ? 'claro' : 'oscuro';

			try {
				localStorage.setItem( 'tema', elegido );
			} catch ( e ) {
				// Sin almacenamiento el cambio dura hasta recargar.
			}

			aplicar();
		} );
	} );
}() );
