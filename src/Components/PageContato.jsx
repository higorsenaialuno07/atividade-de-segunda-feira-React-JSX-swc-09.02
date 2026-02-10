import '../CSS/pagecontato.css';

function PageContato() {
  return (
    <section id="contato" className="page-contato-container">
      <h2 className="section-title-center">Fale Conosco</h2>

      <p className="contato-descricao">
        Tem alguma dúvida, sugestão ou quer falar com a nossa equipe?
        Preencha o formulário abaixo e entraremos em contato.
      </p>

      <form className="contato-form">
        <div className="form-group">
          <label htmlFor="nome">Nome</label>
          <input type="text" id="nome" placeholder="Seu nome" />
        </div>

        <div className="form-group">
          <label htmlFor="email">E-mail</label>
          <input type="email" id="email" placeholder="seu@email.com" />
        </div>

        <div className="form-group">
          <label htmlFor="mensagem">Mensagem</label>
          <textarea
            id="mensagem"
            rows="4"
            placeholder="Digite sua mensagem"
          ></textarea>
        </div>

        <button type="submit" className="contato-button">
          Enviar Mensagem
        </button>
      </form>
    </section>
  );
}

export default PageContato;

