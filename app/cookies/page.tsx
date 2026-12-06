import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de cookies — Kontrol App Studio',
  description: 'Información sobre el uso de cookies y almacenamiento local en Kontrol App Studio.',
};

export default function CookiesPage() {
  return (
    <main>
      <article className="legal-page shell" id="contenido">
        <p className="kicker">Kontrol App Studio</p>
        <h1>Política de cookies</h1>
        <p className="legal-page-introduction">Esta web está diseñada para funcionar con la mínima recogida de datos posible.</p>
        <div className="legal-page-content">
          <div className="privacy-meta"><span>Última actualización</span><strong>6 de diciembre de 2026</strong></div>
          <aside className="privacy-summary"><p className="privacy-summary-label">En pocas palabras</p><p>No usamos cookies de publicidad, perfiles comerciales ni analítica de terceros. Solo guardamos preferencias técnicas en tu navegador.</p></aside>
          <section><h2>1. Qué usamos</h2><p>Kontrol App Studio utiliza almacenamiento local del navegador para recordar la apariencia que eliges (modo claro u oscuro) y tu respuesta al aviso de cookies. Esta información permanece en tu dispositivo y no se envía a nuestros servidores.</p></section>
          <section><h2>2. Para qué sirve</h2><p>Estas preferencias permiten que la web mantenga la experiencia que has escogido y evitan mostrarte el aviso de cookies repetidamente. La decisión sobre el aviso se conserva durante un máximo de seis meses.</p></section>
          <section><h2>3. Lo que no usamos</h2><p>No incorporamos cookies de publicidad, analítica de terceros, seguimiento entre sitios ni herramientas para crear perfiles de navegación.</p></section>
          <section><h2>4. Cómo gestionar tus preferencias</h2><p>Puedes borrar el almacenamiento de este sitio desde los ajustes de tu navegador. Al hacerlo, se restablecerán el tema elegido y tu decisión sobre el aviso de cookies.</p></section>
          <section><h2>5. Contacto y cambios</h2><p>Si tienes alguna pregunta sobre esta política, escríbenos a <a className="text-link" href="mailto:info@kontroldesignstudio.com">info@kontroldesignstudio.com</a>. Actualizaremos esta página si cambiamos el uso de estas tecnologías.</p></section>
        </div>
        <p className="legal-page-back"><Link className="text-link" href="/">Volver a Kontrol App Studio</Link></p>
      </article>
    </main>
  );
}
