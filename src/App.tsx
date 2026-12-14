
import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import './App.css';

type Task = {
  id: string;
  title: string;
  category: string;
  priority: string;
  description: string;
  completed: boolean;
};

const initialTasks: Task[] = [
  {
    id: '1',
    title: 'Learn React fundamentals',
    category: 'React',
    priority: 'High',
    description: 'Understand components and hooks.',
    completed: true
  },
  {
    id: '2',
    title: 'Practice JavaScript',
    category: 'JavaScript',
    priority: 'Medium',
    description: 'Revise arrays, objects and functions.',
    completed: false
  },
  {
    id: '3',
    title: 'Complete internship assignment',
    category: 'Work',
    priority: 'High',
    description: 'Implement React state management.',
    completed: false
  }
];

const emptyForm = {
  title: '',
  category: 'React',
  priority: 'Medium',
  description: ''
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function App() {

  // State management

  const [tasks, setTasks] = useState<Task[]>(() =>
    readStorage('daysync-tasks', initialTasks)
  );

  const [profile, setProfile] = useState(() =>
    readStorage('daysync-profile', {
      name: 'Megha Manoj',
      email: '',
      role: 'Web Developer Intern'
    })
  );

  const [darkMode, setDarkMode] = useState(() =>
    readStorage('daysync-theme', false)
  );

  const [page, setPage] = useState('Overview');
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);

  // Save data in localStorage

  useEffect(() => {
    localStorage.setItem('daysync-tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('daysync-profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('daysync-theme', JSON.stringify(darkMode));
  }, [darkMode]);

  // Dashboard calculations

  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = total - completed;

  const progress = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  // Search and filter

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' ||
      (filter === 'Completed' && task.completed) ||
      (filter === 'Pending' && !task.completed);

    return matchesSearch && matchesFilter;
  });

  // Open task creation form

  function openAddTask() {
    setForm(emptyForm);
    setEditingId(null);
    setShowModal(true);
  }

  // Add or update task

  function saveTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.title.trim()) return;

    if (editingId !== null) {
      setTasks(previous =>
        previous.map(task =>
          task.id === editingId
            ? {
                ...task,
                ...form,
                title: form.title.trim()
              }
            : task
        )
      );
    } else {
      setTasks(previous => [
        ...previous,
        {
          ...form,
          title: form.title.trim(),
          id: crypto.randomUUID(),
          completed: false
        }
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
  }

  // Change task completion status

  function toggleTask(id: string) {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // Delete task

  function deleteTask(id: string) {
    setTasks(previous =>
      previous.filter(task => task.id !== id)
    );
  }

  // Edit task

  function editTask(task: Task) {
    setForm({
      title: task.title,
      category: task.category,
      priority: task.priority,
      description: task.description
    });

    setEditingId(task.id);
    setShowModal(true);
  }

  return (
    <div className={`app ${darkMode ? 'dark' : ''}`}>

      {/* Sidebar */}

      <aside className="sidebar">

        <div className="brand">
          <div className="logo">✳</div>

          <div>
            <h2>daysync.</h2>
            <small>PERSONAL WORKSPACE</small>
          </div>
        </div>

        <p className="menu-label">WORKSPACE</p>

        <nav>
          {[
            ['Overview', '◈'],
            ['My Tasks', '☷'],
            ['My Profile', '◎'],
            ['React Counter', '⊞']
          ].map(([item, icon]) => (
            <button
              key={item}
              className={page === item ? 'nav active' : 'nav'}
              onClick={() => setPage(item)}
            >
              <span>{icon}</span>
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">

          <div className="reminder">
            <small>✦ DAILY REMINDER</small>
            <p>Small steps create big changes.</p>
          </div>

          <button
            className="theme-button"
            onClick={() => setDarkMode(previous => !previous)}
          >
            {darkMode ? '☀ Light Mode' : '☾ Dark Mode'}
          </button>

          <div className="user">
            <div className="avatar">
              {profile.name.charAt(0).toUpperCase() || 'U'}
            </div>

            <div>
              <strong>{profile.name}</strong>
              <small>{profile.role}</small>
            </div>
          </div>

        </div>
      </aside>

      {/* Main workspace */}

      <main className="main">

        <header className="topbar">
          <span>
            Workspace / <strong>{page}</strong>
          </span>

          <span className="saved">
            ● Saved locally
          </span>
        </header>

        <div className="content">

          {/* Overview Dashboard */}

          {page === 'Overview' && (
            <>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">
                    YOUR PERSONAL SPACE
                  </p>

                  <h1>
                    Hello, {profile.name.split(' ')[0]}!
                  </h1>

                  <p>Stay organized. Stay in sync.</p>
                </div>

                <button
                  className="primary"
                  onClick={openAddTask}
                >
                  + New Task
                </button>
              </div>

              <section className="hero">

                <div>
                  <small>YOUR PRODUCTIVITY JOURNEY</small>

                  <h2>Good things take practice.</h2>

                  <p>
                    You have completed {completed} out of {total} tasks.
                    Keep moving forward!
                  </p>

                  <button
                    className="hero-button"
                    onClick={() => setPage('My Tasks')}
                  >
                    Explore my tasks →
                  </button>
                </div>

                <div className="hero-decoration">✳</div>

              </section>
            </>
          )}

          {/* My Tasks Heading */}

          {page === 'My Tasks' && (
            <div className="page-heading">
              <div>
                <p className="eyebrow">
                  STAY ORGANIZED
                </p>

                <h1>My Tasks</h1>

                <p>Plan your work and achieve your goals.</p>
              </div>

              <button
                className="primary"
                onClick={openAddTask}
              >
                + New Task
              </button>
            </div>
          )}

          {/* Dashboard Statistics */}

          {(page === 'Overview' || page === 'My Tasks') && (
            <>
              <section className="stats">

                {[
                  ['Total Tasks', total, '☷', 'lavender'],
                  ['Completed', completed, '✓', 'green'],
                  ['Pending', pending, '◷', 'orange'],
                  ['Progress', `${progress}%`, '↗', 'blue']
                ].map(([label, value, icon, color]) => (

                  <div className="stat-card" key={label}>

                    <div className={`stat-icon ${color}`}>
                      {icon}
                    </div>

                    <p>{label}</p>
                    <h2>{value}</h2>

                  </div>
                ))}

              </section>

              {/* Progress Bar */}

              <section className="panel progress-panel">

                <div className="section-heading">
                  <div>
                    <h2>Your Progress</h2>
                    <p>Track your daily accomplishments.</p>
                  </div>

                  <strong className="progress-number">
                    {progress}%
                  </strong>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <div className="progress-labels">
                  <span>{completed} completed</span>
                  <span>{pending} remaining</span>
                </div>

              </section>

              {/* Task Manager */}

              <section className="panel">

                <div className="section-heading">
                  <div>
                    <h2>Task Manager</h2>
                    <p>Organize and update your learning tasks.</p>
                  </div>

                  <button
                    className="primary"
                    onClick={openAddTask}
                  >
                    + Add Task
                  </button>
                </div>

                <div className="task-controls">

                  <input
                    placeholder="Search tasks..."
                    value={search}
                    onChange={event =>
                      setSearch(event.target.value)
                    }
                  />

                  <select
                    value={filter}
                    onChange={event =>
                      setFilter(event.target.value)
                    }
                  >
                    <option>All</option>
                    <option>Pending</option>
                    <option>Completed</option>
                  </select>

                </div>

                {filteredTasks.length === 0 && (
                  <div className="empty">
                    No tasks found.
                  </div>
                )}

                {filteredTasks.map(task => (

                  <div className="task-row" key={task.id}>

                    <input
                      type="checkbox"
                      aria-label={`Complete ${task.title}`}
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />

                    <div className="task-info">

                      <h3 className={task.completed ? 'finished' : ''}>
                        {task.title}
                      </h3>

                      <p>
                        {task.description || 'No description'}
                      </p>

                      <small>{task.category}</small>

                    </div>

                    <span className={`tag ${task.priority.toLowerCase()}`}>
                      {task.priority}
                    </span>

                    <span className={`tag ${task.completed ? 'done' : 'pending'}`}>
                      {task.completed ? 'Completed' : 'Pending'}
                    </span>

                    <button
                      className="icon-button"
                      aria-label={`Edit ${task.title}`}
                      onClick={() => editTask(task)}
                    >
                      ✎
                    </button>

                    <button
                      className="icon-button delete"
                      aria-label={`Delete ${task.title}`}
                      onClick={() => deleteTask(task.id)}
                    >
                      ×
                    </button>

                  </div>
                ))}

              </section>
            </>
          )}

          {/* Profile Management */}

          {page === 'My Profile' && (
            <>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">PERSONAL DETAILS</p>
                  <h1>My Profile</h1>
                  <p>Manage your personal workspace.</p>
                </div>
              </div>

              <section className="panel profile-panel">

                <div className="profile-avatar">
                  {profile.name.charAt(0).toUpperCase() || 'U'}
                </div>

                <h2>Profile Information</h2>

                <label>Full Name</label>

                <input
                  value={profile.name}
                  onChange={event =>
                    setProfile({
                      ...profile,
                      name: event.target.value
                    })
                  }
                />

                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={profile.email}
                  onChange={event =>
                    setProfile({
                      ...profile,
                      email: event.target.value
                    })
                  }
                />

                <label>Role</label>

                <input
                  value={profile.role}
                  onChange={event =>
                    setProfile({
                      ...profile,
                      role: event.target.value
                    })
                  }
                />

                <div className="live-preview">

                  <small>LIVE PROFILE PREVIEW</small>

                  <h2>{profile.name}</h2>

                  <p>{profile.email || 'Email not provided'}</p>

                  <p>{profile.role}</p>

                </div>

                <p className="saved">
                  ✓ Changes are saved automatically
                </p>

              </section>
            </>
          )}

          {/* React Counter */}

          {page === 'React Counter' && (
            <>
              <div className="page-heading">
                <div>
                  <p className="eyebrow">REACT STATE LAB</p>
                  <h1>React Counter</h1>
                  <p>Experiment with state updates.</p>
                </div>
              </div>

              <section className="panel counter-panel">

                <h2>Current Count</h2>

                <div className="counter-value">
                  {count}
                </div>

                <div className="counter-buttons">

                  <button
                    className="primary"
                    onClick={() =>
                      setCount(previous => previous + 1)
                    }
                  >
                    + Increase
                  </button>

                  <button
                    className="secondary"
                    onClick={() =>
                      setCount(previous => previous - 1)
                    }
                  >
                    − Decrease
                  </button>

                  <button
                    className="secondary"
                    onClick={() => setCount(0)}
                  >
                    Reset
                  </button>

                  <button
                    className="primary"
                    onClick={() =>
                      setCount(previous => previous + 3)
                    }
                  >
                    + Increase by 3
                  </button>

                </div>
              </section>
            </>
          )}

          <footer>
            DaySync · Built with React and TypeScript
          </footer>

        </div>
      </main>

      {/* Add and Edit Task Modal */}

      {showModal && (
        <div className="modal-overlay">

          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >

            <div className="section-heading">

              <div>
                <p className="eyebrow">YOUR WORKSPACE</p>

                <h2 id="modal-title">
                  {editingId ? 'Edit Task' : 'Create a Task'}
                </h2>
              </div>

              <button
                className="icon-button"
                aria-label="Close dialog"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>

            </div>

            <form onSubmit={saveTask}>

              <label>Task Name</label>

              <input
                autoFocus
                required
                placeholder="What do you need to do?"
                value={form.title}
                onChange={event =>
                  setForm({
                    ...form,
                    title: event.target.value
                  })
                }
              />

              <div className="form-grid">

                <div>
                  <label>Category</label>

                  <select
                    value={form.category}
                    onChange={event =>
                      setForm({
                        ...form,
                        category: event.target.value
                      })
                    }
                  >
                    <option>React</option>
                    <option>JavaScript</option>
                    <option>Work</option>
                    <option>Personal</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label>Priority</label>

                  <select
                    value={form.priority}
                    onChange={event =>
                      setForm({
                        ...form,
                        priority: event.target.value
                      })
                    }
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>

              </div>

              <label>Description</label>

              <textarea
                rows={4}
                placeholder="Add a short note..."
                value={form.description}
                onChange={event =>
                  setForm({
                    ...form,
                    description: event.target.value
                  })
                }
              />

              <div className="modal-actions">

                <button
                  type="button"
                  className="secondary"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary"
                >
                  {editingId ? 'Save Changes' : '+ Create Task'}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
