import React from 'react';
import '../styles/AmbulanciaAnimation.css';

function AmbulanciaAnimation() {
  return (
    <div className="ambulancia-container">
      <div className="ambulancia-wrapper">
        {/* Sirena */}
        <div className="sirena">
          <div className="luz roja"></div>
          <div className="luz azul"></div>
        </div>

        {/* Ambulancia */}
        <div className="ambulancia">
          <div className="cabina">
            <div className="ventana-parabrisas"></div>
            <div className="ventana-lateral"></div>
          </div>
          <div className="cuerpo">
            <div className="puerta-trasera"></div>
            <div className="simbolo-cruz">+</div>
          </div>
          <div className="ruedas">
            <div className="rueda">
              <div className="llanta"></div>
            </div>
            <div className="rueda">
              <div className="llanta"></div>
            </div>
          </div>
        </div>

        {/* Movimiento */}
        <div className="carril-1"></div>
        <div className="carril-2"></div>
        <div className="carril-3"></div>
      </div>

      {/* Pulso del EKG */}
      <div className="ekg-container">
        <svg className="ekg-line" viewBox="0 0 1000 200" preserveAspectRatio="none">
          <polyline
            points="0,100 50,100 100,50 150,100 200,100 250,80 300,100 350,100 400,30 450,100 500,100 550,90 600,100 650,100 700,60 750,100 800,100 850,85 900,100 950,100 1000,100"
            fill="none"
            stroke="#6c757d"
            strokeWidth="2"
          />
        </svg>
      </div>

      <style jsx>{`
        .ambulancia-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2rem;
        }

        .ambulancia-wrapper {
          position: relative;
          height: 150px;
        }

        .ambulancia {
          position: absolute;
          display: flex;
          align-items: flex-end;
          gap: 0;
          animation: movimiento 3s infinite ease-in-out;
        }

        @keyframes movimiento {
          0%, 100% {
            left: 0;
          }
          50% {
            left: 100px;
          }
        }

        .ekg-container {
          width: 100%;
          max-width: 400px;
          height: 100px;
          display: flex;
          align-items: center;
        }

        .ekg-line {
          width: 100%;
          height: 100%;
          animation: pulso 2s infinite ease-in-out;
        }

        @keyframes pulso {
          0%, 100% {
            opacity: 0.8;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

export default AmbulanciaAnimation;
