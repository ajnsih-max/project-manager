import { useState, useEffect } from 'react';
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

export default Dashboard;