import imgCat from "./assets/cat.jpg";
import "./App.css";
import ColorList from "./ColorList";

function App() {
  const userName = "Анна";
  const imgAlt = "sleepy cat";
  const favoriteSite = {
    siteName: "Pinterest",
    url: "https://www.pinterest.com/",
  };

  const firstNum = Math.floor(Math.random() * 19 + 1);
  const secondNum = Math.floor(Math.random() * 19 + 1);

  return (
    <>
      <h1>{userName}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img className="img" src={imgCat} alt={imgAlt} />
      <a className="link" href={favoriteSite.url}>
        {favoriteSite.siteName}
      </a>
      <h2>Сума рандомних чисел</h2>
      <p>
        {firstNum}+{secondNum}={firstNum + secondNum}
      </p>
      <ColorList />
    </>
  );
}

export default App;
