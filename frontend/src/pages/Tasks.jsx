import { useState, useEffect } from 'react';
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

export default Tasks;