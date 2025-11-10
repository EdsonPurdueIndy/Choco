import './App.css';
import Header from "./Header.js"
import ChocoList from "./ChocoList.js"

function App() {
  const headingTitle = "Choco Factory World!"
  return (
    <div className="App">
     <Header headingText = {headingTitle}/>
     <ChocoList/>
    </div>
  );
}

export default App;
