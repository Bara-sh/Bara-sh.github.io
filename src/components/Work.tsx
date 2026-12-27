export function Work() {
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work</h2>
        <p>University work, presented without inflated claims.</p>
      </div>

      <article className="project">
        <div className="project-main">
          <p className="project-type">Full-stack web application · 2025</p>
          <h3>SAMA FASHION Online Store</h3>
          <p>
            A complete online store built as a university project during the
            first semester of my second year. I worked with React and
            JavaScript and connected the interface to a database so the store
            could operate as a full-stack application rather than a static
            presentation.
          </p>
        </div>
        <dl className="project-details">
          <div>
            <dt>Role</dt>
            <dd>University project developer</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>React, JavaScript, database integration</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>Web development coursework</dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
