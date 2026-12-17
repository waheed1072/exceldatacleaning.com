import { PageHead, CtaBand } from "../../../components/Blocks";
import ProjectFilter from "../../../components/ProjectFilter";
import { projects, categories } from "../../../lib/projects";

export const metadata = {
  title: "All projects",
  description: `${projects.length} Excel, VBA, Python, data cleaning, PDF conversion and dashboard projects, filterable by category.`,
  alternates: { canonical: "/projects/all/" },
};

export default function AllProjects() {
  const sorted = [...projects].sort((a, b) => a.title.localeCompare(b.title));
  return (
    <>
      <PageHead title={`All ${projects.length} projects`} eyebrow="Portfolio">
        Filter by the kind of work, or search for a tool or task.
      </PageHead>
      <section>
        <div className="wrap"><ProjectFilter projects={sorted} categories={categories} /></div>
      </section>
      <CtaBand title="Don't see your exact task?" text="Most jobs are a mix of these. Send a sample file and I'll tell you how I'd handle it." />
    </>
  );
}
