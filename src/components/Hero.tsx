import { ArrowDown } from "lucide-react";

const tools = ["AWS", "Kubernetes", "Terraform", "GitLab CI/CD", "Argo CD", "Grafana"];

export function Hero() {
  return (
    <>
      <section className="hy-hero" id="home" aria-labelledby="home-title">
        <div className="hy-hero-heading">
          <div className="hy-eyebrow">Infrastructure engineer · Singapore</div>
          <h1 id="home-title">
            Behind the apps.
            <br />
            <em>Under the hood.</em>
          </h1>
        </div>
        <div className="hy-hero-copy">
          <p>
            I build and operate cloud infrastructure, automate deployments, and
            create environments for AI agents to run.
          </p>
          <div className="hy-actions">
            <a className="hy-primary" href="#work">
              Explore my work <ArrowDown aria-hidden="true" />
            </a>
            <a href="#experience">My experience</a>
          </div>
          <div className="hy-current">
            Currently Infrastructure Engineer at <strong>Homeswift.ai</strong>
          </div>
        </div>
      </section>
      <div className="hy-toolstrip">
        <span id="tools-label">Tools I work with</span>
        <ul aria-labelledby="tools-label">
          {tools.map((tool) => <li key={tool}>{tool}</li>)}
        </ul>
      </div>
    </>
  );
}
