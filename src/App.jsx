import Header from './Components/Header';
import PageInicio from './Components/PageInicio';
import PageSobre from './Components/PageSobre';
import PageProdutos from './Components/PageProdutos';
import PageContato from './Components/PageContato';
import PageRodapefooter from './Components/PageRodapefooter';
import Carrossel from './Components/Carrossel';

function App() {
  return (
    <div className="app-container">
      <Header />
      <PageInicio />
      <PageSobre />
      <PageProdutos />
      <PageContato />
      <PageRodapefooter />
      <Carrossel />
    </div>
  );
} 

export default App;
