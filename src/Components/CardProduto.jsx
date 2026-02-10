import '../CSS/cardproduto.css';

function CardProduto({ nome, preco, imagem }) {
  return (
    <article className="card-product">
      <img
        src={imagem}
        alt={`Imagem do produto ${nome}`}
        className="card-image"
      />

      <div className="card-content">
        <h3 className="card-title">{nome}</h3>
        <span className="card-price">{preco}</span>
        <button className="card-button">
          Comprar
        </button>
      </div>
    </article>
  );
}

export default CardProduto;

