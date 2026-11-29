/* VINK Web Interactiva · perfil «salud»
   Mejora progresiva: el contenido es visible sin este módulo.
   Firma: entrada serena del estetoscopio (CSS en styles.css).
   Apoyos: revelados de 12 px al entrar en pantalla y parallax de 10 px en fotos (solo puntero fino).
   Los módulos ES necesitan servirse por http(s); con file:// el navegador no los carga. */
import { initMotion } from './vink-motion.mjs';

const root = document.querySelector('#main');
if (root) initMotion(root);
