
import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API = 'http://localhost:5000/api/jobs'

const emptyForm = {
  company: '',
  role: '',
  status: 'Applied',
  location: '',
  date: new Date().toISOString().slice(0, 10),
}

function App() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')

  const loadJobs = async () => {
    try {
      setError('')
      const response = await fetch(API)
      if (!response.ok) throw new Error('Could not load applications')
      const data = await response.json()
      setJobs(data)
    } catch (err) {
      setError(err.message + '. Check that your backend is running on port 5000.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadJobs()
  }, [])

  const stats = useMemo(() => ({
    total: jobs.length,
    applied: jobs.filter(j => j.status === 'Applied').length,
    interviews: jobs.filter(j => j.status === 'Interview').length,
    selected: jobs.filter(j => j.status === 'Selected').length,
    rejected: jobs.filter(j => j.status === 'Rejected').length,
  }), [jobs])

  const filteredJobs = jobs.filter(job => {
    const term = search.toLowerCase()
    const matchesSearch =
      job.company.toLowerCase().includes(term) ||
      job.role.toLowerCase().includes(term) ||
      (job.location || '').toLowerCase().includes(term)

    const matchesStatus = filter === 'All' || job.status === filter
    return matchesSearch && matchesStatus
  })

  const openAddForm = () => {
    setEditingId(null)
    setForm({ ...emptyForm, date: new Date().toISOString().slice(0, 10) })
    setShowForm(true)
  }

  const openEditForm = (job) => {
    setEditingId(job._id)
    setForm({
      company: job.company || '',
      role: job.role || '',
      status: job.status || 'Applied',
      location: job.location || '',
      date: job.date
        ? new Date(job.date).toISOString().slice(0, 10)
        : new Date().toISOString().slice(0, 10),
    })
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    try {
      const payload = {
        ...form,
        date: new Date(`${form.date}T12:00:00`).toISOString(),
      }

      const response = await fetch(
        editingId ? `${API}/${editingId}` : API,
        {
          method: editingId ? 'PUT' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      )

      if (!response.ok) {
        const result = await response.json()
        throw new Error(result.error || 'Could not save application')
      }

      setShowForm(false)
      setEditingId(null)
      await loadJobs()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const deleteJob = async (id) => {
    if (!window.confirm('Are you sure you want to delete this application?')) return

    try {
      const response = await fetch(`${API}/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Could not delete application')
      await loadJobs()
    } catch (err) {
      setError(err.message)
    }
  }

  const formatDate = (date) => {
    if (!date) return '—'
    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">J</div>
          <span>JobTrack</span>
        </div>

        <div className="side-label">WORKSPACE</div>
        <div
  className={`nav-item ${activePage === 'Dashboard' ? 'active' : ''}`}
  onClick={() => setActivePage('Dashboard')}
>
  ▦ &nbsp; Dashboard
</div>

<div
  className={`nav-item ${activePage === 'Applications' ? 'active' : ''}`}
  onClick={() => setActivePage('Applications')}
>
  ▤ &nbsp; Applications
</div>
       
        <div className="sidebar-bottom">
          <div className="profile-avatar">JT</div>
          <div>
            <strong>Job Seeker</strong>
            <small>My workspace</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / {activePage}</span>
<h1>{activePage}</h1>
<p className="subtitle">
  {activePage === 'Dashboard'
    ? 'Track your job search and career progress.'
    : 'View and manage all your job applications.'}
</p>
          </div>
          <button className="primary-btn" onClick={openAddForm}>
            + Add Application
          </button>
        </header>

        {error && <div className="error-message">{error}</div>}

         {activePage === 'Dashboard' && (
  <>
    <section className="welcome-banner">
      <div>
        <span className="welcome-tag">YOUR CAREER JOURNEY</span>
        <h2>Keep moving forward!</h2>
        <p>Every application brings you one step closer to your next opportunity.</p>
      </div>
      <div className="banner-icon">↗</div>
    </section>

    <section className="stats-grid">
      <StatCard title="Total Applications" value={stats.total} icon="▣" color="blue" />
      <StatCard title="Applied" value={stats.applied} icon="➤" color="purple" />
      <StatCard title="Interviews" value={stats.interviews} icon="◷" color="orange" />
      <StatCard title="Selected" value={stats.selected} icon="✓" color="green" />
      <StatCard title="Rejected" value={stats.rejected} icon="×" color="red" />
    </section>
  </>
)}
        <section className="applications-section">
          <div className="section-heading">
            <div>
              <h2>{activePage === 'Dashboard' ? 'Recent Applications' : 'All Applications'}</h2>
<p>Manage and monitor all your job applications.</p>
              
            </div>
            <span className="record-count">{jobs.length} records</span>
          </div>

          <div className="toolbar">
            <input
              className="search-input"
              placeholder="⌕  Search company, role or location..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            <select value={filter} onChange={e => setFilter(e.target.value)}>
              <option>All</option>
              <option>Applied</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>COMPANY</th>
                  <th>POSITION</th>
                  <th>LOCATION</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="6" className="empty-state">Loading applications...</td></tr>
                ) : filteredJobs.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="empty-state">
                      <div className="empty-icon">▤</div>
                      <strong>No applications found</strong>
                      <p>Add your first job application to get started.</p>
                      <button className="primary-btn small-btn" onClick={openAddForm}>
                        + Add Application
                      </button>
                    </td>
                  </tr>
                ) : (
                  filteredJobs.map(job => (
                    <tr key={job._id}>
                      <td>
                        <div className="company-cell">
                          <div className="company-avatar">
                            {job.company.charAt(0).toUpperCase()}
                          </div>
                          <strong>{job.company}</strong>
                        </div>
                      </td>
                      <td>{job.role}</td>
                      <td>{job.location || '—'}</td>
                      <td>{formatDate(job.date)}</td>
                      <td>
                        <span className={`status ${job.status?.toLowerCase()}`}>
                          {job.status}
                        </span>
                      </td>
                      <td>
                        <div className="actions">
                          <button title="Edit" onClick={() => openEditForm(job)}>✎</button>
                          <button title="Delete" className="delete-btn" onClick={() => deleteJob(job._id)}>⌫</button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>JobTrack © 2026 · Stay organized. Stay focused.</footer>
      </main>

      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-heading">
              <div>
                <h2>{editingId ? 'Edit Application' : 'Add Application'}</h2>
                <p>Enter the details of your job application.</p>
              </div>
              <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Company Name *</label>
              <input
                required
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
                placeholder="e.g. Google"
              />

              <label>Job Position *</label>
              <input
                required
                value={form.role}
                onChange={e => setForm({ ...form, role: e.target.value })}
                placeholder="e.g. Software Developer"
              />

              <label>Location</label>
              <input
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Hyderabad"
              />

              <div className="form-row">
                <div>
                  <label>Application Date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={e => setForm({ ...form, date: e.target.value })}
                  />
                </div>
                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={e => setForm({ ...form, status: e.target.value })}
                  >
                    <option>Applied</option>
                    <option>Interview</option>
                    <option>Selected</option>
                    <option>Rejected</option>
                  </select>
                </div>
              </div>

              <div className="modal-actions">
                <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
                <button type="submit" className="primary-btn" disabled={saving}>
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Application'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ title, value, icon, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>{icon}</div>
      <div>
        <p>{title}</p>
        <h3>{value}</h3>
      </div>
    </div>
  )
}

export default App
