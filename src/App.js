import Header from "./Components/Header/Header"
import Section from "./Pages/Section/Section";
import Main from "./Pages/Main/Main"
import Article from "./Pages/Article/Article"
import Footer from "./Components/Footer/Footer"
import './App.css';

function App() {
  return (
    <div className="container">
      <Header />
      <Section />
      <Main />
      <Article />
      <Footer />
    </div>
  );
}

export default App;
