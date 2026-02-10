import '../CSS/pagesobre.css';

function PageSobre() {
  return (
    <section id="sobre" className="section-card-container">
      <h2 className="section-title-center">Sobre Nós</h2>

      <p className="about-paragraph">
        Bem-vindo à nossa empresa! Somos dedicados a oferecer os melhores
        produtos e serviços para nossos clientes. Nossa missão é garantir
        a satisfação total, proporcionando qualidade, inovação e atendimento
        excepcional.
      </p>

      <p className="about-paragraph">
        Com anos de experiência no mercado, estamos comprometidos em construir
        relacionamentos duradouros baseados na confiança e no respeito.
        Obrigado por escolher-nos!
      </p>

      <h3 className="about-subtitle">Nossa liderança</h3>

      <ul className="about-list">
        <li><strong>Paulo Santos</strong> — CEO</li>
        <li><strong>Ana Silva</strong> — CTO</li>
        <li><strong>Marcos Oliveira</strong> — CFO</li>
        <li><strong>Carla Souza</strong> — COO</li>
      </ul>
    </section>
  );
}

export default PageSobre;