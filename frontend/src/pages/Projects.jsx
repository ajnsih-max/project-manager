import { useState, useEffect } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';
import { Link } from 'react-router-dom';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', status: 'active' });
  const [editId, setEditId] = useState(null);

  const fetchProjects = async () => {
    try {
      const { data } = await API.get('/projects');
      setProjects(data);
    } catch { toast.error('Failed to load projects'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) return toast.error('Title required!');
    try {
      if (editId) {
        await API.put('/projects/' + editId, form);
        toast.success('Project updated!');
      } else {
        await API.post('/projects', form);
        toast.success('Project created!');
      }
      setShowModal(false);
      setForm({ title: '', description: '', status: 'active' });
      setEditId(null);
      fetchProjects();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await API.delete('/projects/' + id);
      toast.success('Project deleted!');
      fetchProjects();
    } catch { toast.error('Delete failed'); }
  };

  const handleEdit = (p) => {
    setForm({ title: p.title, description: p.description || '', status: p.status });
    setEditId(p._id);
    setShowModal(true);
  };

  if (loading) return <Loader />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>📁 Projects</h1>
        <button className="btn-primary" onClick={() => { setShowModal(true); setEditId(null); setForm({ title: '', description: '', status: 'active' }); }}>
          + New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="empty-state"><p>No projects yet!</p></div>
      ) : (
        <div className="projects-grid">
          {projects.map(p => (
            <div key={p._id} className="project-card">
              <div className="project-card-header">
                <h3>{p.title}</h3>
                <span className={'status-badge status-' + p.status}>{p.status}</span>
              </div>
              <p>{p.description || 'No description'}</p>
              <div className="card-actions">
                <Link to={'/tasks/' + p._id} className="btn-sm btn-blue">Tasks</Link>
                <button onClick={() => handleEdit(p)} className="btn-sm btn-yellow">Edit</button>
                <button onClick={() => handleDelete(p._id)} className="btn-sm btn-red">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editId ? 'Edit Project' : 'New Project'}</h2>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Title</label>
                <input type="text" placeholder="Project title"
                  value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea placeholder="Description..." rows={3}
                  value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Status</label>
                <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                  <option value="active">Active</option>
                  <option value="completed">Completed</option>
                  <option value="on-hold">On Hold</option>
                </select>
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;