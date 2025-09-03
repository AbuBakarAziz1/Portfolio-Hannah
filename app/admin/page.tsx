"use client"

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [projects, setProjects] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    image: "",
    url: "",
    category: "",
    isVisible: true
  });
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [isAuthed, setIsAuthed] = useState(false);

  // Persist login state using localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const authed = localStorage.getItem("adminAuthed");
      if (authed === "true") {
        setIsAuthed(true);
      }
    }
  }, []);

  useEffect(() => {
    async function fetchCategories() {
      const res = await fetch("/api/categories");
      const cats = await res.json();
      setCategories(cats);
    }
    async function fetchProjects() {
      const res = await fetch("/api/portfolioItems");
      const items = await res.json();
      setProjects(items);
    }
    fetchCategories();
    fetchProjects();
  }, [showModal, isAuthed]);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setMessage("");
    try {
      const res = await fetch("/api/portfolioItems", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          category: form.category,
        })
      });
      if (res.ok) {
        setMessage("Project created successfully!");
        setForm({ title: "", description: "", image: "", url: "", category: "", isVisible: true });
        setShowModal(false);
      } else {
        setMessage("Error creating project.");
      }
    } catch {
      setMessage("Error creating project.");
    }
  }

  async function handleToggleVisibility(id: string, current: boolean) {
    try {
      const res = await fetch(`/api/portfolioItems/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isVisible: !current })
      });
      if (res.ok) {
        setProjects(projects => projects.map(p => p._id === id ? { ...p, isVisible: !current } : p));
      }
    } catch {}
  }

  function handleAuth(e: any) {
    e.preventDefault();
    if (password === "admin123") {
      setIsAuthed(true);
      if (typeof window !== "undefined") {
        localStorage.setItem("adminAuthed", "true");
      }
    } else {
      setMessage("Incorrect password.");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {!isAuthed ? (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <form onSubmit={handleAuth} className="bg-white p-8 rounded shadow w-full max-w-xs flex flex-col gap-4">
            <h2 className="text-xl font-bold mb-2">Admin Login</h2>
            <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border px-3 py-2 rounded" required />
            <Button type="submit" className="bg-orange-500 text-white">Login</Button>
            {message && <div className="text-red-600 mt-2">{message}</div>}
          </form>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold mb-8">Admin Project Manager</h1>
          <Button onClick={() => setShowModal(true)} className="bg-orange-500 text-white">Add New Project</Button>
          {message && <div className="mt-4 text-green-600">{message}</div>}

          <div className="mt-8">
            <h2 className="text-xl font-bold mb-4">Projects</h2>
            <div className="space-y-4">
              {projects.map(project => (
                <div key={project._id} className="bg-white rounded shadow p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="font-semibold text-lg">{project.title}</div>
                    <div className="text-sm text-gray-500 mb-2">{project.category?.name}</div>
                    <div className="text-sm text-gray-700">{project.description}</div>
                  </div>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" checked={project.isVisible} onChange={() => handleToggleVisibility(project._id, project.isVisible)} />
                      Visible
                    </label>
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className="text-orange-500 underline">Visit</a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {showModal && (
            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Create Project</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input type="text" placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} className="w-full border px-3 py-2 rounded" required />
                  <textarea placeholder="Description" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} className="w-full border px-3 py-2 rounded" required />
                  <input type="text" placeholder="Image Path (e.g. /my-image.png)" value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="w-full border px-3 py-2 rounded" required />
                  <input type="url" placeholder="Project URL" value={form.url} onChange={e => setForm(f => ({ ...f, url: e.target.value }))} className="w-full border px-3 py-2 rounded" required />
                  <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="w-full border px-3 py-2 rounded" required>
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat._id} value={cat._id}>{cat.name}</option>
                    ))}
                  </select>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" checked={form.isVisible} onChange={e => setForm(f => ({ ...f, isVisible: e.target.checked }))} />
                    Visible
                  </label>
                  <div className="flex gap-4 mt-4">
                    <Button type="submit" className="bg-orange-500 text-white">Create</Button>
                    <Button type="button" onClick={() => setShowModal(false)} className="bg-gray-300">Cancel</Button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
