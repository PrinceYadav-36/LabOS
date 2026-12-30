import { prisma } from "./prisma";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to LabOS API",
    status: "running",
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "LabOS Backend",
  });
});


app.post("/api/projects", async (req, res) => {
  try {
    const { name, description, researchArea } = req.body;

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof researchArea !== "string" ||
      !researchArea.trim()
    ) {
      return res.status(400).json({
        message: "Project name and research area are required",
      });
    }

    const project = await prisma.project.create({
      data: {
        name: name.trim(),
        description:
          typeof description === "string" ? description.trim() : null,
        researchArea: researchArea.trim(),
      },
    });

    return res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      message: "Unable to create project",
    });
  }
});

app.get("/api/projects", async (_req, res) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      projects,
    });
  } catch (error) {
    console.error("Fetch projects error:", error);

    return res.status(500).json({
      message: "Unable to fetch projects",
    });
  }
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`LabOS API running on http://localhost:${PORT}`);
});
