import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { db } from "./src/db/index.ts";
import { resources, students, teachers, classGroups, occurrences, bookings, auditLogs, users } from "./src/db/schema.ts";
import { eq } from "drizzle-orm";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  const SETTINGS_FILE = path.join(process.cwd(), "system_settings.json");

  function readServerSettings() {
    try {
      if (fs.existsSync(SETTINGS_FILE)) {
        const fileContent = fs.readFileSync(SETTINGS_FILE, "utf-8").trim();
        if (fileContent) {
          return JSON.parse(fileContent);
        }
      }
    } catch (err) {
      console.warn("Could not read server settings file:", err);
    }
    return null;
  }

  function writeServerSettings(settings: any) {
    try {
      fs.writeFileSync(SETTINGS_FILE, JSON.stringify(settings, null, 2), "utf-8");
    } catch (err) {
      console.warn("Could not write server settings file:", err);
    }
  }

  // System Settings API
  app.get("/api/settings", (req, res) => {
    const settings = readServerSettings();
    if (settings) {
      res.json(settings);
    } else {
      res.json({ isSystemInitialized: false });
    }
  });

  app.post("/api/settings", (req, res) => {
    writeServerSettings(req.body);
    res.json({ success: true, settings: req.body });
  });

  // Health check
  app.get("/api/health", async (req, res) => {
    try {
      const count = await db.select().from(resources).limit(1);
      res.json({ status: "ok", database: "connected", sampleCount: count.length });
    } catch (err: any) {
      res.json({ status: "ok", database: "error", error: err.message });
    }
  });

  // Resources API
  app.get("/api/resources", async (req, res) => {
    try {
      const data = await db.select().from(resources);
      res.json(data);
    } catch (err: any) {
      console.error("Error fetching resources:", err);
      res.status(500).json({ error: "Failed to fetch resources" });
    }
  });

  app.post("/api/resources", async (req, res) => {
    try {
      const created = await db.insert(resources).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      console.error("Error creating resource:", err);
      res.status(500).json({ error: "Failed to create resource" });
    }
  });

  app.delete("/api/resources/:id", async (req, res) => {
    try {
      const { id } = req.params;
      await db.delete(resources).where(eq(resources.id, id));
      res.json({ success: true });
    } catch (err: any) {
      console.error("Error deleting resource:", err);
      res.status(500).json({ error: "Failed to delete resource" });
    }
  });

  // Students API
  app.get("/api/students", async (req, res) => {
    try {
      const data = await db.select().from(students);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch students" });
    }
  });

  app.post("/api/students", async (req, res) => {
    try {
      const created = await db.insert(students).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to create student" });
    }
  });

  app.delete("/api/students/:id", async (req, res) => {
    try {
      await db.delete(students).where(eq(students.id, req.params.id));
      res.json({ success: true });
    } catch (err: any) {
      res.status(500).json({ error: "Failed to delete student" });
    }
  });

  // Teachers API
  app.get("/api/teachers", async (req, res) => {
    try {
      const data = await db.select().from(teachers);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch teachers" });
    }
  });

  app.post("/api/teachers", async (req, res) => {
    try {
      const created = await db.insert(teachers).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to create teacher" });
    }
  });

  // Class Groups API
  app.get("/api/classes", async (req, res) => {
    try {
      const data = await db.select().from(classGroups);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch class groups" });
    }
  });

  app.post("/api/classes", async (req, res) => {
    try {
      const created = await db.insert(classGroups).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to create class group" });
    }
  });

  // Occurrences API
  app.get("/api/occurrences", async (req, res) => {
    try {
      const data = await db.select().from(occurrences);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch occurrences" });
    }
  });

  app.post("/api/occurrences", async (req, res) => {
    try {
      const created = await db.insert(occurrences).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to create occurrence" });
    }
  });

  // Bookings API
  app.get("/api/bookings", async (req, res) => {
    try {
      const data = await db.select().from(bookings);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.post("/api/bookings", async (req, res) => {
    try {
      const created = await db.insert(bookings).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  // Audit Logs API
  app.get("/api/audit-logs", async (req, res) => {
    try {
      const data = await db.select().from(auditLogs);
      res.json(data);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to fetch audit logs" });
    }
  });

  app.post("/api/audit-logs", async (req, res) => {
    try {
      const created = await db.insert(auditLogs).values(req.body).returning();
      res.status(201).json(created[0]);
    } catch (err: any) {
      res.status(500).json({ error: "Failed to log audit action" });
    }
  });

  // Database Overview & Seeding API
  app.get("/api/db/overview", async (req, res) => {
    try {
      const [u, s, t, c, o, r, b, a] = await Promise.all([
        db.select().from(users),
        db.select().from(students),
        db.select().from(teachers),
        db.select().from(classGroups),
        db.select().from(occurrences),
        db.select().from(resources),
        db.select().from(bookings),
        db.select().from(auditLogs),
      ]);
      res.json({
        users: u,
        students: s,
        teachers: t,
        classGroups: c,
        occurrences: o,
        resources: r,
        bookings: b,
        auditLogs: a,
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post("/api/db/seed", async (req, res) => {
    try {
      // Seed sample initial data if empty
      const existingStudents = await db.select().from(students);
      if (existingStudents.length === 0) {
        await db.insert(students).values([
          { id: 'std-1', name: 'João Silva', birthDate: '2010-05-12', classGroupId: 'cg-1', status: 'Ativo', guardianName: 'Maria Silva', guardianPhone: '(11) 98765-4321' },
          { id: 'std-2', name: 'Maria Santos', birthDate: '2011-08-23', classGroupId: 'cg-1', status: 'Ativo', guardianName: 'José Santos', guardianPhone: '(11) 91234-5678' },
        ]);
        await db.insert(teachers).values([
          { id: 'tch-1', name: 'Prof. Carlos Oliveira', subject: 'Matemática', email: 'carlos@escola.com', phone: '(11) 97777-8888' },
          { id: 'tch-2', name: 'Profa. Ana Lima', subject: 'Português', email: 'ana@escola.com', phone: '(11) 96666-5555' },
        ]);
        await db.insert(classGroups).values([
          { id: 'cg-1', name: '6º Ano A', grade: '6º Ano', shift: 'Matutino', academicYear: '2026', capacity: 30 },
          { id: 'cg-2', name: '7º Ano B', grade: '7º Ano', shift: 'Vespertino', academicYear: '2026', capacity: 30 },
        ]);
        await db.insert(resources).values([
          { id: 'res-1', name: 'Projetor 01 - Bloco A', category: 'Equipamento', location: 'Sala dos Professores', capacity: 1, quantityAvailable: 1, status: 'Disponível' },
          { id: 'res-2', name: 'Laboratório de Informática', category: 'Espaço', location: 'Bloco B', capacity: 35, quantityAvailable: 1, status: 'Disponível' },
        ]);
      }
      res.json({ message: "Seed completado com sucesso no Cloud SQL!" });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware for development vs production static serving
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
