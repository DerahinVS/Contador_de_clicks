import React from "react";
import { useState } from "react";
import TextType from "./TextType";
import "../estilos/Home.css";

const Home = () => {
  const [click, setClick] = useState(0);
  const [record, setRecord] = useState(0);

  const handlerClick = () => {
    setClick((click) => {
      let nuevoClick = click + 1;
      if (nuevoClick > record) {
        setRecord(nuevoClick);
      }
      return nuevoClick;
    });
  };

  return (
    <div className="home">
      <div className="contenedor_record">
        <h1>Record: {record}</h1>
      </div>
      <h1>
        <TextType
          text={[
            "¡El desafío está en tus manos! Haz click y conquista el contador.",
            "¡Atrévete a romper tus límites! Cada click cuenta, ¿cuántos puedes hacer?",
            "¿Listo para el reto? Haz click y demuestra que puedes vencer tu propio récord.",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />
      </h1>
      <div className="contenedor_click" onClick={handlerClick}>
        <h1>{click}</h1>
      </div>
      <button
        onClick={() => {
          setClick(() => {
            return 0;
          });
        }}
      >
        Limpiar
      </button>
    </div>
  );
};

export default Home;
