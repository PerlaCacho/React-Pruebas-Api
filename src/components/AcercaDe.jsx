export function AcercaDe() {
  return (
    <div className="container mt-5 pt-5 text-center">
      <div className="mb-5 p-4 shadow-sm rounded bg-light">
        <h2
          className="fw-bold mb-3 text-dark"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Acerca de Nosotros
        </h2>
        <p
          className="text-muted mx-auto"
          style={{ maxWidth: "700px" }}
        >
          Somos una cafetería hondureña comprometida con resaltar los sabores y
          tradiciones de nuestro país. Nos enfocamos en ofrecer productos
          artesanales de alta calidad, elaborados por manos locales que ponen el
          corazón en cada detalle.
        </p>
      </div>

      <div className="text-center">
        <div className="p-4 shadow-sm rounded bg-dark text-light mx-auto" style={{ maxWidth: "700px" }}>
          <h4
            className="fw-bold mb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Nuestros Valores
          </h4>
          <p>
            Honestidad, compromiso, respeto y amor por lo nuestro. Cada taza,
            cada producto y cada sonrisa reflejan nuestra pasión por Honduras.
          </p>
        </div>
      </div>
    </div>
  );
}
