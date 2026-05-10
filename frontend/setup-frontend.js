const fs = require('fs');

const files = {

'src/api/axios.js': `import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  const user = localStorage.getItem('user');
  if (user) req.headers.Authorization = 'Bearer ' + JSON.parse(user).token;
  return req;
});

export default API;`,

'src/context/AuthContext.jsx': `import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')) || null);

  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);`,

'src/components/PrivateRoute.jsx': `import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

export default PrivateRoute;`,

'src/components/Loader.jsx': `const Loader = () => (
  <div style={{
    display: 'flex', justifyContent: 'center',
    alignItems: 'center', height: '100vh'
  }}>
    <div className="spinner"></div>
  </div>
);

export default Loader;`,

'src/components/Navbar.jsx': `import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/dashboard">🚀 ProjectHub</Link>
      </div>
      <div className="nav-links">
        {user && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/projects">Projects</Link>
            <span className="nav-user">👤 {user.name}</span>
            <span className="nav-role">{user.role}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;`,

'src/pages/Login.jsx': `import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return toast.error('All fields required!');
    setLoading(true);
    try {
      const { data } = await API.post('/auth/login', form);
      login(data);
      toast.success('Welcome back ' + data.name + '!');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🚀 ProjectHub</h1>
          <p>Sign in to your account</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter email"
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Enter password"
              value={form.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        <p className="auth-link">
          No account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;`,

'src/pages/Register.jsx': `import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import toast from 'react-hot-toast';

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'member' });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) return toast.error('All fields required!');
    if (form.password.length < 6) return toast.error('Password min 6 characters!');
    setLoading(true);
    try {
      const { data } = await API.post('/auth/register', form);
      login(data);
      toast.success('Account created! Welcome ' + data.name);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>🚀 ProjectHub</h1>
          <p>Create your account</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" placeholder="Enter name"
              value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Enter email"
              value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" name="password" placeholder="Min 6 characters"
              value={form.password} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="member">Member</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p className="auth-link">
          Have account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;`,

'src/pages/Dashboard.jsx': `import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import Loader from '../components/Loader';

const Dashboard = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/projects').then(({ data }) => {
      setProjects(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: '📁', color: '#6366f1' },
    { label: 'Active', value: projects.filter(p => p.status === 'active').length, icon: '✅', color: '#10b981' },
    { label: 'Completed', value: projects.filter(p => p.status === 'completed').length, icon: '🏆', color: '#f59e0b' },
    { label: 'On Hold', value: projects.filter(p => p.status === 'on-hold').length, icon: '⏸️', color: '#ef4444' },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1>Welcome back, {user?.name}! 👋</h1>
        <span className="role-badge">{user?.role}</span>
      </div>

      <div className="stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat-card" style={{ borderLeft: '4px solid ' + s.color }}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-info">
              <h3>{s.value}</h3>
              <p>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="recent-projects">
        <h2>Recent Projects</h2>
        {projects.length === 0 ? (
          <div className="empty-state">
            <p>No projects yet. Create your first project!</p>
          </div>
        ) : (
          <div className="projects-grid">
            {projects.slice(0, 6).map(p => (
              <div key={p._id} className="project-card">
                <div className="project-card-header">
                  <h3>{p.title}</h3>
                  <span className={'status-badge status-' + p.status}>{p.status}</span>
                </div>
                <p>{p.description || 'No description'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;`,

'src/pages/Projects.jsx': `import { useState, useEffect } from 'react';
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

export default Projects;`,

'src/pages/Tasks.jsx': `import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/axios';
import toast from 'react-hot-toast';
import Loader from '../components/Loader';

const Tasks = () => {
  const { projectId } = useParams();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', status: 'todo', priority: 'medium' });
  const [editId, setEditId] = useState(null);

  const fetchTasks = async () => {
    try {
      const { data } = await API.get('/projects/' + projectId + '/tasks');
      setTasks(data);
    } catch { toast.error('Failed to load tasks'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTasks(); }, [projectId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) return toast.error('Title required!');
    try {
      if (editId) {
        await API.put('/projects/' + projectId + '/tasks/' + editId, form);
        toast.success('Task updated!');
      } else {
        await API.post('/projects/' + projectId + '/tasks', form);
        toast.success('Task created!');
      }
      setShowModal(false);
      setForm({ title: '', description: '', status: 'todo', priority: 'medium' });
      setEditId(null);
      fetchTasks();
    } catch (err) { toast.error(err.response?.data?.message || 'Error'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await API.delete('/projects/' + projectId + '/tasks/' + id);
      toast.success('Task deleted!');
      fetchTasks();
    } catch { toast.error('Delete failed'); }
  };

  const handleEdit = (t) => {
    setForm({ title: t.title, description: t.description || '', status: t.status, priority: t.priority });
    setEditId(t._id);
    setShowModal(true);
  };

  if (loading) return <Loader />;

  return (
    <div className="page">
      <div className="page-header">
        <h1>📋 Tasks</h1>
        <button className="btn-primary" onClick={() => { setShowModal(true); setEditId(null); setForm({ title: '', description: '', status: 'todo', priority: 'medium' }); }}>
          + New Task
        </button>
      </div>

      <div className="tasks-columns">
        {['todo', 'in-progress', 'done'].map(status => (
          <div key={status} className="task-column">
            <h3 className={'column-header column-' + status}>
              {status === 'todo' ? '📝 Todo' : status === 'in-progress' ? '⚡ In Progress' : '✅ Done'}
              <span className="task-count">{tasks.filter(t => t.status === status).length}</span>
            </h3>
            {tasks.filter(t => t.status === status).map(t => (
              <div key={t._id} className="task-card">
                <div className="task-header">
                  <h4>{t.title}</h4>
                  <span className={'priority-badge priority-' + t.priority}>{t.priority}</span>
                </div>
                <p>{t.description || 'No description'}</p>
                <div className="card-actions">
                  <button onClick={() => handleEdit(t)} className="btn-sm btn-yellow">Edit</button>
                  <button onClick={() => handleDelete(t._id)} className="btn-sm btn-red">Delete</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h2>{editId ? 'Edit Task' : 'New Task'}</h2>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Title</label>
                <input type="text" placeholder="Task title"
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
                  <option value="todo">Todo</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div className="form-group">
                <label>Priority</label>
                <select value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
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

export default Tasks;`,

'src/App.jsx': `import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Projects from './pages/Projects';
import Tasks from './pages/Tasks';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/projects" element={<PrivateRoute><Projects /></PrivateRoute>} />
          <Route path="/tasks/:projectId" element={<PrivateRoute><Tasks /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;`

};

Object.entries(files).forEach(([f, content]) => {
  fs.writeFileSync(f, content, { encoding: 'utf8' });
  console.log('Written: ' + f);
});
console.log('\nAll frontend files done!');