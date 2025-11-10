import { useEffect, useState } from "react";

export function Divisa() {
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRates = async () => {
      try {
        const res = await fetch("https://api.frankfurter.dev/v1/latest?from=USD");
        const data = await res.json();
        setRates(data.rates);
      } catch (err) {
        setError("No se pudieron obtener las tasas de cambio.");
      }
    };
    fetchRates();
  }, []);

  const convertir = () => {
    if (!rates[to]) return;
    setResult((amount * rates[to]).toFixed(2));
  };

  return (
    <div className="card mx-auto mt-5 shadow-sm border-0" style={{ width: "350px", borderRadius: "15px" }}>
      <div className="card-body text-center">
        <h5 className="card-title fw-bold mb-3">Conversor de Divisas</h5>
        <div className="mb-2">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="form-control mb-2"
            placeholder="Cantidad"
          />
          <select
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="form-select mb-2"
          >
            <option>USD</option>
          </select>
          <select
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="form-select mb-2"
          >
            {Object.keys(rates).map((code) => (
              <option key={code}>{code}</option>
            ))}
          </select>
        </div>
        <button className="btn btn-primary w-100" onClick={convertir}>
          Convertir
        </button>
        {result && <p className="mt-3 fw-bold">Resultado: {result} {to}</p>}
        {error && <p className="text-danger">{error}</p>}
      </div>
    </div>
  );
}
