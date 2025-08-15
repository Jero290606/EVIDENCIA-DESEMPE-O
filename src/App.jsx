import './App.css';
import ComponenteUno from './ComponenteUno';
import ComponenteDos from './ComponenteDos';
import ComponenteTres from './ComponenteTres';

function App() {
  return (
    <div className="contenedor-principal">
      <div className="columna-izquierda">
        <ComponenteTres />
      </div>
      <div className="columna-derecha">
        <ComponenteUno />
        <div className="fila-dos">
          <ComponenteDos />
          <ComponenteDos />
        </div>
      </div>
    </div>
  );
}

export default App;
