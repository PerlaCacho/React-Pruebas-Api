export function Inicio() {
  return (
    <div className="container mt-5 pt-5 text-center">
      <h1 className="fw-bold mb-3">Bienvenido a Mi WebApp</h1>
      <p className="lead text-muted">
        Aplicación desarrollada en la clase del Ingeniero Jonatan Moncada
        por su alumna Perla Cacho, como práctica de React y consumo de APIs.
      </p>

      <div className="row justify-content-center mt-4">
        {/* Tarjeta de Clientes */}
        <div className="col-md-3 mb-3">
          <div
            className="card shadow-sm h-100 border-0"
            style={{ borderRadius: "15px" }}
          >
            <div className="card-body">
              <h5 className="card-title fw-bold">Clientes</h5>
              <p className="card-text">
                Consulta y gestiona la información de tus clientes fácilmente.
              </p>
              <a href="/clientes" className="btn btn-outline-primary btn-sm">
                Ir a Clientes
              </a>
            </div>
          </div>
        </div>

        {/* Tarjeta de Productos */}
        <div className="col-md-3 mb-3">
          <div
            className="card shadow-sm h-100 border-0"
            style={{ borderRadius: "15px" }}
          >
            <div className="card-body">
              <h5 className="card-title fw-bold">Productos</h5>
              <p className="card-text">
                Visualiza los productos disponibles y su información.
              </p>
              <a href="/productos" className="btn btn-outline-success btn-sm">
                Ver Productos
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
