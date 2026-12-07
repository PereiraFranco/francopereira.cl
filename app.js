/*
 * Portafolio para reclutadores. Sin dependencias.
 *
 * DEMO_URL es la dirección del WordPress donde viven las demos, sin la barra
 * del final. LinkedIn y GitHub se cambian en index.html.
 */
const DEMO_URL = 'https://demo.francopereira.cl';

( function () {
	'use strict';

	const rutas = {
		pos: '/?mipos_demo=1',
		catalogo: '/catalogo/',
	};

	// Mientras no haya una dirección real, los botones de demo se quedan en la
	// sección de la página: un enlace a "TU_DOMINIO" sería un enlace roto.
	const hayDemo = ! /TU_DOMINIO/.test( DEMO_URL );

	document.querySelectorAll( '[data-demo]' ).forEach( function ( a ) {
		const ruta = rutas[ a.getAttribute( 'data-demo' ) ];

		if ( hayDemo && ruta ) {
			a.href = DEMO_URL.replace( /\/$/, '' ) + ruta;
		}
	} );

	// Un enlace de contacto que todavía dice TU_ algo se esconde, en vez de
	// llevar a un perfil que no existe.
	document.querySelectorAll( '.contacto__lista a' ).forEach( function ( a ) {
		if ( /TU_/.test( a.getAttribute( 'href' ) || '' ) ) {
			a.closest( 'li' ).hidden = true;
		}
	} );

	// El correo viene partido en el HTML (usuario|dominio) para que no lo lean
	// los bots que buscan direcciones en el texto de las páginas. El <wbr>
	// después de la arroba le da un punto de corte en el teléfono: entero, en la
	// letra grande del contacto, es más ancho que la pantalla.
	document.querySelectorAll( '[data-correo]' ).forEach( function ( a ) {
		const partes = a.getAttribute( 'data-correo' ).split( '|' );

		a.href = 'mailto:' + partes[ 0 ] + '@' + partes[ 1 ];
		a.textContent = '';
		a.append( partes[ 0 ] + '@', document.createElement( 'wbr' ), partes[ 1 ] );
	} );

	document.querySelectorAll( '[data-anio]' ).forEach( function ( el ) {
		el.textContent = String( new Date().getFullYear() );
	} );
}() );
