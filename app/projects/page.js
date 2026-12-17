import Link from "next/link";
import { PageHead, CtaBand } from "../../components/Blocks";
import { ProjectGrid } from "../../components/Projects";
import { getFeatured, projects } from "../../lib/projects";

export const metadata = {
  title: "Projects & case studies",
  description: "Selected Excel data cleaning, VBA, PDF to Excel, mail merge and dashboard projects, each with before and after screenshots.",
  alternates: { canonical: "/projects/" },
};

export default function Projects() {
  return (
    <>
      <PageHead title="Projects & case studies" eyebrow="Portfolio">
        A selection of recent work, each with the problem, the steps and before-and-after screenshots.
        Client names and personal data are masked; the problems and results are real.
      </PageHead>
      <section>
        <div className="wrap">
          <div className="section-head">
            <h2>Featured projects</h2>
            <p>One or two from each kind of work I do.</p>
          </div>
          <ProjectGrid projects={getFeatured()} />
          <div className="pmore">
            <p>These are {getFeatured().length} of {projects.length} documented projects.</p>
            <Link className="btn" href="/projects/all/">Browse all {projects.length} projects</Link>
          </div>
        </div>
      </section>
      <CtaBand title="Got a similar problem?" />
    </>
  );
}
