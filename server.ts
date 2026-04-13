import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database (In-memory for demo, but structured for OOP)
  // In a real project, this would be MongoDB
  let applications: any[] = [
    {
      id: "1",
      company: "Google",
      role: "Software Engineering Intern",
      date: "2026-03-15",
      status: "Interview",
      notes: "Technical interview scheduled for next week.",
      resumeId: "res-1"
    },
    {
      id: "2",
      company: "Meta",
      role: "Frontend Intern",
      date: "2026-03-20",
      status: "Applied",
      notes: "Applied via referral.",
      resumeId: "res-1"
    },
    {
      id: "3",
      company: "Amazon",
      role: "SDE Intern",
      date: "2026-02-10",
      status: "Rejected",
      notes: "OA was tough.",
      resumeId: "res-2"
    }
  ];

  let resumes = [
    { id: "res-1", name: "Software Engineer Resume", url: "#" },
    { id: "res-2", name: "Frontend Specialist Resume", url: "#" }
  ];

  // API Routes
  app.get("/api/applications", (req, res) => {
    res.json(applications);
  });

  app.post("/api/applications", (req, res) => {
    const newApp = { ...req.body, id: Date.now().toString() };
    applications.push(newApp);
    res.status(201).json(newApp);
  });

  app.put("/api/applications/:id", (req, res) => {
    const { id } = req.params;
    const index = applications.findIndex(a => a.id === id);
    if (index !== -1) {
      applications[index] = { ...applications[index], ...req.body };
      res.json(applications[index]);
    } else {
      res.status(404).json({ message: "Application not found" });
    }
  });

  app.delete("/api/applications/:id", (req, res) => {
    const { id } = req.params;
    applications = applications.filter(a => a.id !== id);
    res.status(204).send();
  });

  app.get("/api/resumes", (req, res) => {
    res.json(resumes);
  });

  app.get("/api/stats", (req, res) => {
    const stats = {
      total: applications.length,
      offers: applications.filter(a => a.status === "Offer").length,
      rejected: applications.filter(a => a.status === "Rejected").length,
      interviewing: applications.filter(a => a.status === "Interview").length,
      applied: applications.filter(a => a.status === "Applied").length,
      oa: applications.filter(a => a.status === "Online Assessment").length,
    };
    res.json(stats);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
