
import { useEffect, useState } from "react";
import "./App.css";

interface Project {
  id: string;
  name: string;
  description: string | null;
  researchArea: string;
  status: string;
  createdAt: string;
}

const API_URL = "http://localhost:5000/api/projects";

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [researchArea, setResearchArea] = useState("Materials Science");
  const [saving, setSaving] = useState(false);

  async function fetchProjects() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Failed to fetch projects");
      }

      const data = await response.json();
      setProjects(data.projects);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !researchArea.trim()) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          description,
          researchArea,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create project");
      }

      setName("");
      setDescription("");
      setResearchArea("Materials Science");

      await fetchProjects();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create project"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">LabOS<span>.</span></h2>

        <p className="nav-heading">WORKSPACE</p>

        <nav>
          <a className="nav-item active" href="#">
            ▦ Dashboard
          </a>
          <a className="nav-item" href="#">
            ◫ Projects
          </a>
          <a className="nav-item" href="#">
            ⚗ Experiments
          </a>
          <a className="nav-item" href="#">
            ◷ Version History
          </a>
        </nav>

        <div className="sidebar-bottom">
          <p>LABOS v0.1.0</p>
          <p>Research Workspace</p>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <span>Workspace / Dashboard</span>
          <div className="user-avatar">P</div>
        </header>

        <section className="content">
          <div className="welcome">
            <div>
              <p className="eyebrow">RESEARCH WORKSPACE</p>
              <h1>Good to see you.</h1>
              <p className="subtitle">
                Manage your research projects and track every experiment.
              </p>
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="stats">
            <div className="stat-card">
              <p>Total Projects</p>
              <h2>{projects.length}</h2>
              <span>Research projects</span>
            </div>

            <div className="stat-card">
              <p>Total Experiments</p>
              <h2>0</h2>
              <span>Recorded experiments</span>
            </div>

            <div className="stat-card">
              <p>Saved Versions</p>
              <h2>0</h2>
              <span>Version snapshots</span>
            </div>
          </div>

          <div className="dashboard-grid">
            <section className="panel">
              <div className="panel-heading">
                <h3>Recent Projects</h3>
                <button onClick={fetchProjects}>Refresh</button>
              </div>

              {loading ? (
                <p className="empty-state">Loading projects...</p>
              ) : projects.length === 0 ? (
                <div className="empty-state">
                  <h3>No projects yet</h3>
                  <p>Create your first research project.</p>
                </div>
              ) : (
                <div className="project-list">
                  {projects.map((project) => (
                    <div className="project-card" key={project.id}>
                      <div>
                        <h3>{project.name}</h3>
                        <p>{project.description || "No description"}</p>
                        <span>{project.researchArea}</span>
                      </div>
                      <span className="project-status">
                        {project.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="panel">
              <div className="panel-heading">
                <h3>Create Project</h3>
              </div>

              <form className="project-form" onSubmit={handleSubmit}>
                <label>Project Name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter project name"
                  required
                />

                <label>Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your research"
                  rows={4}
                />

                <label>Research Area</label>
                <select
                  value={researchArea}
                  onChange={(e) => setResearchArea(e.target.value)}
                >
                  <option>Materials Science</option>
                  <option>Chemistry</option>
                  <option>Biology</option>
                  <option>Physics</option>
                  <option>Computer Science</option>
                  <option>Other</option>
                </select>

                <button
                  className="primary-button"
                  type="submit"
                  disabled={saving}
                >
                  {saving ? "Creating..." : "+ Create Project"}
                </button>
              </form>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
