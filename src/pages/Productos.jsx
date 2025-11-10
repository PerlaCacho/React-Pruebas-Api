export function Productos() {
  const productos = [
    {
      id: 1,
      nombre: "Machuca",
      descripcion: "Se le llama así porque los plátanos deben ser machacados para obtener la consistencia de puré.",
      precio: 250.00
    },
    {
      id: 2,
      nombre: "Pescado frito",
      descripcion: "Es un plato que consiste en cocinar pescado sumergiéndolo en aceite o grasa caliente.",
      precio: 180.00
    },
    {
      id: 3,
      nombre: "Chocolate artesanal de cacao hondureño",
      descripcion: "Elaborado con cacao fino de aroma cultivado en la región de La Mosquitia.",
      precio: 150.00
    },
    {
      id: 4,
      nombre: "Rosquillas de maíz tradicionales",
      descripcion: "Crujientes rosquillas elaboradas con maíz y queso seco, típicas del norte de Honduras.",
      precio: 120.00
    },
    {
      id: 5,
      nombre: "Quesillo artesanal de Santa Bárbara",
      descripcion: "Quesillo fresco, suave y delicioso, elaborado con leche 100% natural.",
      precio: 200.00
    },
    {
      id: 6,
      nombre: "Chimol picante catracho",
      descripcion: "Salsa tradicional hecha con chile, tomate y cebolla, perfecta para acompañar carnes o baleadas.",
      precio: 90.00
    }
  ];

  return (
    <div className="container mt-5 pt-4 text-center">
      <h2 className="fw-bold mb-4" style={{ color: "#352728" }}>
        <i className="bi bi-shop me-2" style={{ color: "#90694A" }}></i>
        Productos Hondureños
      </h2>

      <div className="row justify-content-center">
        {productos.map((p) => (
          <div key={p.id} className="col-lg-4 col-md-6 col-sm-12 mb-4">
            <div
              className="card h-100 border-0 shadow-sm d-flex flex-column justify-content-between"
              style={{
                borderRadius: "12px",
                backgroundColor: "#FCF7FB",
                padding: "1.2rem"
              }}
            >
              <div className="card-body">
                <h5 className="card-title fw-bold" style={{ color: "#352728" }}>
                  {p.nombre}
                </h5>
                <p className="card-text text-muted small">{p.descripcion}</p>
              </div>
              <div className="card-footer bg-white border-0">
                <p className="fw-bold" style={{ color: "#90694A" }}>
                  L {p.precio.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
