import React, { useState } from "react";
import "./App.css";

const PRODUCT_OPTIONS = {
  Plagas: [
    "Extracto de Neem (azadirachtina) - producto botánico",
    "Jabón potásico (tensoactivo)",
    "Imidacloprid (insecticida sistémico)",
    "Abamectin (insecticida acaricida)",
    "Trampas adhesivas / feromonas (manejo integrado)"
  ],
  Enfermedades: [
    "Mancozeb (fungicida protectante)",
    "Oxicloruro de Cobre (fungicida preventivo)",
    "Trichoderma (biofungicida / control biológico)"
  ],
  Malezas: [
    "Glifosato (herbicida de contacto sistémico)",
    "Control mecánico (desyerbe manual/máquinas)"
  ],
  "Deficiencia de nutrientes": [
    "Urea (N)",
    "Fertilizante NPK (balanceado según análisis de suelo)",
    "Enmiendas orgánicas (compost)"
  ],
  Sequía: [
    "Implementación de riego (goteo) / reservorios",
    "Mulching (cobertura de suelo) / conservación de humedad"
  ],
  "Exceso de humedad": [
    "Drenaje (canales, camas elevadas)",
    "Manejo de suelo y materia orgánica"
  ]
};

function App() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    agricultor: "",
    nombreFinca: "",
    tipoProduccion: "Convencional",
    tipoCultivo: "Café",
    ubicacion: "",
    tamanoHectareas: ""
  });

  const [problemas, setProblemas] = useState(() => {
    const obj = {};
    Object.keys(PRODUCT_OPTIONS).forEach(k => {
      obj[k] = { selected: false, solution: PRODUCT_OPTIONS[k][0] || "" };
    });
    return obj;
  });

  const toggleProblema = (key) => {
    setProblemas(prev => ({ ...prev, [key]: { ...prev[key], selected: !prev[key].selected } }));
  };

  const setSolution = (key, value) => {
    setProblemas(prev => ({ ...prev, [key]: { ...prev[key], solution: value } }));
  };

  const next = () => setStep(s => Math.min(3, s + 1));
  const back = () => setStep(s => Math.max(1, s - 1));

  const saveRecord = () => {
    const payload = {
      meta: formData,
      problemas: problemas,
      savedAt: new Date().toISOString()
    };
    const records = [];
    try {
      const stored = window.sessionStorage?.getItem("registros_finca");
      if (stored) records.push(...JSON.parse(stored));
    } catch (e) {}
    records.push(payload);
    try {
      window.sessionStorage?.setItem("registros_finca", JSON.stringify(records));
    } catch (e) {}
    alert("✅ Registro guardado exitosamente");
    setStep(1);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="header-icon">🌾</div>
          <h1 className="title">AgriTrack</h1>
          <p className="subtitle">Sistema de Gestión Agrícola</p>
        </div>

        {step === 1 && (
          <Paso1 formData={formData} setFormData={setFormData} next={next} />
        )}

        {step === 2 && (
          <Paso2
            problemas={problemas}
            toggleProblema={toggleProblema}
            setSolution={setSolution}
            next={next}
            back={back}
          />
        )}

        {step === 3 && (
          <Resumen
            formData={formData}
            problemas={problemas}
            back={back}
            saveRecord={saveRecord}
          />
        )}

        <div className="progress-container">
          {[1, 2, 3].map(i => (
            <div key={i} className={`progress-dot ${step >= i ? "active" : ""}`}>
              {step > i && "✓"}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Paso1({ formData, setFormData, next }) {
  return (
    <div className="step-container">
      <div className="step-header">
        <span className="step-number">01</span>
        <h2 className="step-title">Información de la Finca</h2>
      </div>

      <div className="input-group">
        <label className="label">👨‍🌾 Nombre del Agricultor</label>
        <input
          className="input"
          value={formData.agricultor}
          onChange={e => setFormData({ ...formData, agricultor: e.target.value })}
          placeholder="Ingrese el nombre completo"
        />
      </div>

      <div className="input-group">
        <label className="label">🏡 Nombre de la Finca</label>
        <input
          className="input"
          value={formData.nombreFinca}
          onChange={e => setFormData({ ...formData, nombreFinca: e.target.value })}
          placeholder="Ej: Finca La Esperanza"
        />
      </div>

      <div className="row">
        <div className="input-group">
          <label className="label">🌱 Tipo de Producción</label>
          <select
            className="select"
            value={formData.tipoProduccion}
            onChange={e => setFormData({ ...formData, tipoProduccion: e.target.value })}
          >
            <option>Convencional</option>
            <option>Orgánico</option>
            <option>Mixto</option>
          </select>
        </div>

        <div className="input-group">
          <label className="label">🌾 Tipo de Cultivo</label>
          <select
            className="select"
            value={formData.tipoCultivo}
            onChange={e => setFormData({ ...formData, tipoCultivo: e.target.value })}
          >
            <option>Café</option>
            <option>Cacao</option>
            <option>Maíz</option>
            <option>Banano</option>
            <option>Hortalizas</option>
            <option>Otro</option>
          </select>
        </div>
      </div>

      <div className="input-group">
        <label className="label">📍 Ubicación</label>
        <input
          className="input"
          value={formData.ubicacion}
          onChange={e => setFormData({ ...formData, ubicacion: e.target.value })}
          placeholder="Provincia / Cantón / Coordenadas"
        />
      </div>

      <div className="input-group">
        <label className="label">📐 Tamaño (hectáreas)</label>
        <input
          className="input"
          type="number"
          step="0.1"
          value={formData.tamanoHectareas}
          onChange={e => setFormData({ ...formData, tamanoHectareas: e.target.value })}
          placeholder="Ej: 2.5"
        />
      </div>

      <div className="button-container">
        <button className="btn-primary" onClick={next}>
          Siguiente →
        </button>
      </div>
    </div>
  );
}

function Paso2({ problemas, toggleProblema, setSolution, back, next }) {
  const icons = {
    "Plagas": "🐛",
    "Enfermedades": "🦠",
    "Malezas": "🌿",
    "Deficiencia de nutrientes": "🧪",
    "Sequía": "☀️",
    "Exceso de humedad": "💧"
  };

  return (
    <div className="step-container">
      <div className="step-header">
        <span className="step-number">02</span>
        <h2 className="step-title">Diagnóstico y Soluciones</h2>
      </div>
      <p className="step-description">Seleccione los problemas identificados y elija la solución recomendada</p>

      {Object.keys(PRODUCT_OPTIONS).map(key => (
        <div key={key} className="problem-card">
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={problemas[key].selected}
              onChange={() => toggleProblema(key)}
              className="checkbox"
            />
            <span className="problem-title">
              <span className="problem-icon">{icons[key]}</span>
              {key}
            </span>
          </label>

          {problemas[key].selected && (
            <div className="solution-container">
              <label className="solution-label">✅ Solución Recomendada</label>
              <select
                className="select"
                value={problemas[key].solution}
                onChange={(e) => setSolution(key, e.target.value)}
              >
                {PRODUCT_OPTIONS[key].map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
              <div className="hint">
                💡 Consulte la ficha técnica y asesórese con un técnico local
              </div>
            </div>
          )}
        </div>
      ))}

      <div className="button-container">
        <button className="btn-secondary" onClick={back}>
          ← Atrás
        </button>
        <button className="btn-primary" onClick={next}>
          Ver Resumen →
        </button>
      </div>
    </div>
  );
}

function Resumen({ formData, problemas, back, saveRecord }) {
  const selected = Object.keys(problemas).filter(k => problemas[k].selected);

  const generarMensajeWhatsApp = () => {
  let mensaje = `🌱 *REPORTE DE FINCA - AgriTrack*\n`;
  mensaje += `═══════════════════════════\n\n`;
  mensaje += `👨 Agricultor: ${formData.agricultor}\n`;
  mensaje += `🏡 Finca: ${formData.nombreFinca}\n`;
  mensaje += `🌾 Cultivo: ${formData.tipoCultivo}\n`;
  mensaje += `🛠️ Producción: ${formData.tipoProduccion}\n`;
  mensaje += `📍 Ubicación: ${formData.ubicacion}\n`;
  mensaje += `📐 Tamaño: ${formData.tamanoHectareas} ha\n\n`;

  const selectedProblems = Object.keys(problemas).filter(
    key => problemas[key].selected
  );

  if (selectedProblems.length > 0) {
    mensaje += `⚠️ *DIAGNÓSTICO Y SOLUCIONES*\n`;
    mensaje += `═══════════════════════════\n`;
    selectedProblems.forEach(p => {
      mensaje += `\n🔹 ${p}\n`;
      mensaje += `   ✔️ ${problemas[p].solution}\n`;
    });
  }

  mensaje += `\n\n⭐ *RECOMENDACIONES*\n`;
  mensaje += `═══════════════════════════\n`;
  mensaje += `• Seguir instrucciones del fabricante\n`;
  mensaje += `• Verificar compatibilidad de productos\n`;
  mensaje += `• Realizar pruebas en áreas pequeñas\n`;
  mensaje += `• Monitoreo continuo del cultivo\n`;
  mensaje += `\n📱 Generado con AgriTrack`;

  const url = "https://wa.me/?text=" + encodeURIComponent(mensaje);
  window.open(url, "_blank");
};

  return (
    <div className="summary-container">
      <h2 className="summary-title">📋 Resumen Final del Cultivo</h2>

      <div className="summary-section">
        <h3>👨‍🌾 Información del Agricultor</h3>
        <p className="summary-text">
          <strong>Nombre:</strong> {formData.agricultor}<br />
          <strong>Finca:</strong> {formData.nombreFinca}<br />
          <strong>Ubicación:</strong> {formData.ubicacion}<br />
          <strong>Cultivo:</strong> {formData.tipoCultivo}<br />
          <strong>Producción:</strong> {formData.tipoProduccion}<br />
          <strong>Tamaño:</strong> {formData.tamanoHectareas} ha
        </p>
      </div>

      <div className="summary-section">
        <h3>🚨 Problemas Detectados & Soluciones</h3>
        {selected.length === 0 ? (
          <p className="summary-text">No se han seleccionado problemas.</p>
        ) : (
          selected.map((p, i) => (
            <div key={i} className="summary-item">
              <span className="summary-icon">🔍</span>
              <div>
                <strong>{p}</strong>
                <br />
                <span className="summary-text">
                  ✔ Solución recomendada: {problemas[p].solution}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="recommend-box">
        <h3>🌱 Recomendaciones Finales</h3>
        <p className="recommend-text">
          Para tu cultivo se recomienda realizar aplicaciones dirigidas según las necesidades
          específicas detectadas, complementando con manejo integrado y monitoreo constante.
          Asegurar buena nutrición del suelo y un programa equilibrado de fertilización.
        </p>
      </div>

      <div className="button-container">
        <button className="btn-secondary" onClick={back}>← Regresar</button>
        <button className="btn-primary" onClick={saveRecord}>💾 Guardar Registro</button>
        <button className="btn-whatsapp" onClick={generarMensajeWhatsApp}>📤 Compartir WhatsApp</button>
      </div>
    </div>
  );
}


export default App;
