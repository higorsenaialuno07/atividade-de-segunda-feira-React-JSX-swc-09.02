import CardProduto from "./CardProduto";

function PageProdutos() {
  return (
    <section id="produtos" className="page-container">
      <h2 className="section-title-center">Catálogo de Produtos</h2>

      <div className="card-list-container">
        <CardProduto
          nome="Liquidificador"
          preco="R$ 199,90"
          imagem="https://d296pbmv9m7g8v.cloudfront.net/Custom/Content/Products/10/56/1056036_liquidificador-britania-black-600w-21-litros-3-velocidades-funcao-pulsar-10008241_z25_638546514101369487.webp"
        />

        <CardProduto
          nome='Smart TV 50"'
          preco="R$ 2.199,90"
          imagem="https://i.zst.com.br/thumbs/12/34/34/1971653385.jpg"
        />

        <CardProduto
          nome="Micro-ondas"
          preco="R$ 899,90"
          imagem="https://panasonic.vtexassets.com/arquivos/ids/163220/GT68_frontal_V3.jpg?v=638786913304900000"
        />

        <CardProduto
          nome="Geladeira"
          preco="R$ 3.499,00"
          imagem="https://brastemp.vtexassets.com/arquivos/ids/262724/02-Brastemp_Geladeira_BRM55FE_Imagem_3_4_3_4_png_2.jpg?v=638950175293770000"
        />
      </div>
    </section>
  );
}

export default PageProdutos;
