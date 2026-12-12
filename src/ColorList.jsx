function ColorList() {
  const colors = ["red", "blue", "green", "pink", "purple"];

  return (
    <>
      <h2>Список кольорів</h2>
      <ul className="list">
        {colors.map((color) => {
          return (
            <li className="list-item" key={color}>
              <p className="text" style={{ color: color }}>
                {color}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default ColorList;
