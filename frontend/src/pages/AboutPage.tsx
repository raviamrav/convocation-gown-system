function AboutPage() {
  return (
    <div className="public-page about-page">
      <header className="public-page__intro">
        <span className="site-eyebrow">About the project</span>
        <h1>Convocation Gown Rental System</h1>
      </header>

      <div className="about-page__intro">
        <p>
          This project is a fullstack web application designed to manage
          convocation gown rentals, including customer handling, inventory
          management, and order processing. It was built as a learning-focused
          project with real-world use in mind, simulating a small business
          scenario where users can browse gowns and place rental orders. The
          project follows a modern development approach, using current
          technologies and agile (scrum-inspired) practices to deliver a
          working MVP within a short timeframe.
        </p>
      </div>

      <div className="about-page__grid">
        <section className="about-card">
          <h2>Project objectives</h2>
          <ul>
            <li>Build a complete end-to-end system (Frontend → Backend → Database)</li>
            <li>Learn and implement modern web technologies</li>
            <li>Simulate a real business use case</li>
            <li>Practice deployment and CI/CD workflows</li>
          </ul>
        </section>

        <section className="about-card">
          <h2>Technology stack</h2>
          <div className="about-card__stack">
            <section>
              <h3>Backend</h3>
              <ul>
                <li>ASP.NET Core (Web API)</li>
                <li>Entity Framework Core</li>
                <li>PostgreSQL (Neon DB)</li>
              </ul>
            </section>
            <section>
              <h3>Frontend</h3>
              <ul>
                <li>React (Vite)</li>
                <li>Axios (API communication)</li>
                <li>Tailwind CSS (UI styling – CDN)</li>
              </ul>
            </section>
            <section>
              <h3>Deployment</h3>
              <ul>
                <li>Backend: Render</li>
                <li>Frontend: Vercel</li>
                <li>GitHub auto-deploy</li>
              </ul>
            </section>
          </div>
          <p>
            <a
              href="https://convocation-gown-system.onrender.com/swagger/index.html"
              target="_blank"
              rel="noopener noreferrer"
            >
              API documentation and testing (Swagger)
            </a>
          </p>
        </section>

        <section className="about-card">
          <h2>How the system works</h2>
          <ol>
            <li>User browses available gowns</li>
            <li>Selects a gown and places an order</li>
            <li>Frontend sends request via REST API</li>
            <li>Backend processes the request</li>
            <li>Data is stored in PostgreSQL database</li>
            <li>Response is returned and shown in UI</li>
          </ol>
        </section>

        <section className="about-card">
          <h2>Project backlog</h2>
          <div className="about-card__status">
            <div>
              <h3>Implemented</h3>
              <ul>
                <li>Customer Management (basic)</li>
                <li>Gown Inventory Management</li>
                <li>Order Placement &amp; Storage</li>
                <li>REST API integration</li>
                <li>Frontend UI with routing</li>
                <li>Deployment (Render + Vercel)</li>
              </ul>
            </div>
            <div>
              <h3>Planned / Upcoming</h3>
              <ul>
                <li>Admin Dashboard (order status management)</li>
                <li>WhatsApp integration for order notifications</li>
                <li>Improved UI/UX design</li>
                <li>CI/CD pipeline enhancements</li>
                <li>AI-based reporting / assistant</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="about-card">
          <h2>Development approach</h2>
          <p>The project was developed in weekly sprints with incremental delivery:</p>
          <ol>
            <li>Sprint 1 → Backend setup, database design</li>
            <li>Sprint 2 → API development (CRUD operations)</li>
            <li>Sprint 3 → Frontend setup and integration</li>
            <li>Sprint 4 → Order workflow completion</li>
            <li>Sprint 5 → Deployment and MVP release</li>
          </ol>
          <p>Focus was on delivering a working MVP quickly, then improving iteratively.</p>
        </section>

        <section className="about-card">
          <h2>Key concepts demonstrated</h2>
          <ul>
            <li>REST API design and integration</li>
            <li>Dependency Injection in ASP.NET Core</li>
            <li>Database design with Entity Framework Core</li>
            <li>Environment configuration (.env for dev/prod)</li>
            <li>CORS handling and API connectivity</li>
            <li>Fullstack deployment and debugging</li>
          </ul>
        </section>

        <section className="about-card about-card--wide">
          <h2>Environment, configuration, and future enhancements</h2>
          <div className="about-card__status">
            <div>
              <h3>Environment &amp; configuration</h3>
              <ul>
                <li>Separate configurations for local and production environments</li>
                <li>Secure database connection using SSL</li>
                <li>API base URLs managed via environment variables</li>
              </ul>
            </div>
            <div>
              <h3>Future enhancements</h3>
              <ul>
                <li>Admin panel for business users</li>
                <li>Automated notifications (WhatsApp / Email)</li>
                <li>Enhanced UI using Tailwind components</li>
                <li>AI-based analytics and reporting</li>
                <li>Role-based access control</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default AboutPage;
