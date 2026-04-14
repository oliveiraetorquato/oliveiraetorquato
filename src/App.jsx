export default function App() {
  const services = [
    {
      title: 'Redes Estruturadas',
      description:
        'Instalação e organização de redes RJ45 para empresas, lojas, escritórios e habitações.',
    },
    {
      title: 'Fibra Ótica',
      description:
        'Execução de trabalhos em fibra ótica, apoio técnico, infraestrutura e organização de rede.',
    },
    {
      title: 'CCTV',
      description:
        'Instalação de câmaras de vigilância para maior segurança e controlo dos espaços.',
    },
    {
      title: 'Bastidores e Rack',
      description:
        'Reorganização, identificação e otimização de bastidores técnicos e ligações existentes.',
    },
    {
      title: 'Infraestrutura Técnica',
      description:
        'Preparação de caminhos técnicos, passagem de cabos, pequenos ajustes e suporte à instalação.',
    },
    {
      title: 'Manutenção e Reparações',
      description:
        'Intervenções rápidas para resolver falhas, avarias e necessidades técnicas do dia a dia.',
    },
  ]

  const portfolioItems = [
    {
      title: 'CCTV',
      image: '/cctv.jpg',
      description:
        'Soluções de videovigilância para maior segurança, controlo e monitorização de espaços.',
    },
    {
      title: 'Redes RJ45',
      image: '/rj45.jpg',
      description:
        'Instalação e organização de pontos de rede estruturada para empresas, comércio e habitação.',
    },
    {
      title: 'Fibra Ótica',
      image: '/fibra.jpg',
      description:
        'Trabalhos técnicos em fibra ótica com foco em desempenho, organização e fiabilidade da rede.',
    },
    {
      title: 'Bastidores',
      image: '/bastidor.jpg',
      description:
        'Reorganização e otimização de bastidores técnicos para uma infraestrutura mais limpa e eficiente.',
    },
  ]

  return (
    <div className="site">
      <header className="topbar">
        <div className="container nav">
          <div className="brand">
            <img
              src="/logo.jpeg"
              alt="Oliveira & Torquato"
              className="brand-logo"
            />
            <div>
              <h1>Oliveira & Torquato</h1>
              <p>Redes e Manutenção</p>
            </div>
          </div>

          <nav className="nav-links">
            <a href="#servicos">Serviços</a>
            <a href="#trabalhos">Trabalhos</a>
            <a href="#sobre">Sobre</a>
            <a href="#contactos">Contactos</a>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-top">
            <h2>
              Soluções em redes, comunicações e manutenção técnica com resposta
              rápida.
            </h2>
          </div>

          <div className="hero-middle">
            <div className="hero-card">
              <div className="card glow">
                <p className="mini-title">Serviços técnicos</p>
                <h3>Resposta rápida para clientes que precisam de solução.</h3>
                <ul>
                  <li>Redes RJ45</li>
                  <li>Fibra ótica</li>
                  <li>CCTV</li>
                  <li>Bastidores</li>
                  <li>Manutenção técnica</li>
                </ul>
              </div>
            </div>

            <div className="hero-description">
              <p>
                A <strong>Oliveira &amp; Torquato</strong> presta serviços
                técnicos com foco em organização, rapidez e eficiência.
                Trabalhamos com redes estruturadas, fibra ótica, CCTV,
                bastidores e apoio técnico para empresas e habitações.
              </p>
            </div>
          </div>

          <div className="hero-bottom">
            <div className="hero-actions centered">
              <a
                className="btn btn-primary"
                href="https://wa.me/351939720720?text=Ol%C3%A1%2C%20pretendo%20informa%C3%A7%C3%B5es%20sobre%20os%20vossos%20servi%C3%A7os."
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
              <a className="btn btn-secondary" href="#contactos">
                Contactos
              </a>
            </div>

            <div className="hero-note centered-note">
              <strong>Atendimento imediato:</strong> ligue-nos diretamente para
              resposta rápida.
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Serviços</span>
            <h2>O que fazemos</h2>
            <p>
              Prestamos serviços técnicos direcionados a empresas, comércio,
              condomínios e clientes particulares.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article className="service-card" key={index}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="trabalhos" className="section alt">
        <div className="container">
          <div className="section-header">
            <h2>Serviços que executamos</h2>
          </div>

          <div className="portfolio-grid">
            {portfolioItems.map((item, index) => (
              <div className="portfolio-card" key={index}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="portfolio-photo"
                />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="section">
        <div className="container about-grid">
          <div>
            <span className="section-tag">Sobre a empresa</span>
            <h2>Presença local, serviço direto e foco na solução</h2>
            <p>
              A <strong>Oliveira &amp; Torquato</strong> atua em{' '}
              <strong>Leiria</strong>, oferecendo serviços ligados a redes,
              comunicações, organização técnica e manutenção. O objetivo é
              prestar um serviço rápido, funcional e profissional, com
              comunicação simples e atendimento direto.
            </p>
            <p>
              Trabalhamos com seriedade, organização e rapidez, para que o
              cliente tenha resposta sem complicações.
            </p>
          </div>

          <div className="about-box">
            <h3>Zona de atuação</h3>
            <p>Leiria e arredores</p>

            <h3>Atendimento</h3>
            <p>Imediato por telefone</p>

            <h3>Email</h3>
            <p>oliveiraetorquato@gmail.com</p>
          </div>
        </div>
      </section>

      <section id="contactos" className="section contact-section">
        <div className="container">
          <div className="section-header center">
            <span className="section-tag">Contactos</span>
            <h2>Fale connosco diretamente</h2>
            <p>
              Não utilizamos formulário. Para atendimento rápido, ligue-nos
              diretamente.
            </p>
          </div>

          <div className="contact-grid">
            <a className="contact-card" href="tel:+351939720720">
              <span className="contact-label">Álvaro Oliveira</span>
              <strong>+351 939 720 720</strong>
              <p>Ligue agora para atendimento imediato</p>
            </a>

            <a className="contact-card" href="tel:+351933483395">
              <span className="contact-label">Maiania Torquato</span>
              <strong>+351 933 483 395</strong>
              <p>Ligue agora para atendimento imediato</p>
            </a>

            <a
              className="contact-card"
              href="mailto:oliveiraetorquato@gmail.com"
            >
              <span className="contact-label">Email</span>
              <strong>oliveiraetorquato@gmail.com</strong>
              <p>Contacte-nos também por email</p>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-content">
          <div>
            <strong>Oliveira &amp; Torquato</strong>
            <p>Redes e Manutenção · Leiria</p>
          </div>
          <div>
            <p>Atendimento imediato por telefone</p>
          </div>
        </div>
      </footer>
    </div>
  )
}