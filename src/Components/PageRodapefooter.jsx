import '../CSS/pagerodapefooter.css';

function PageRodapefooter() {
  return (
    <section className="rodape-contato">
      <p className="rodape-texto">
        © {new Date().getFullYear()} Minha Empresa. Todos os direitos reservados.
      </p>

      <div className="rodape-links">
        <a href="#inicio">Início</a>
        <a href="#sobre">Sobre</a>
        <a href="#produtos">Produtos</a>
        <a href="#contato">Contato</a>
      </div>
    </section>
  );
}

export default PageRodapefooter;

