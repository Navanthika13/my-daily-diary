
import { useState, useEffect } from "react";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Check,
  Heart,
  Pencil,
  Star,
  Home as HomeIcon,
  ListTodo,
  LayoutDashboard,
  User,
  Settings,
  LogOut,
  Trash2
} from "lucide-react";
import "./App.css";

// HOME PAGE
function Home() {
  return (
    <div className="diary-app">
      <nav className="navbar">
        <Link to="/" className="brand">📔 My Daily Diary</Link>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">Login</Link>
          <Link to="/register" className="nav-button">Get Started</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <span className="hand-label">✿ YOUR PERSONAL PLANNER ✿</span>

          <h1>
            Dear Diary,
            <br />
            <span>Let's make today count.</span>
          </h1>

          <p>
            A little space for your daily plans, dreams and everything
            you want to get done. Write it down, check it off and enjoy
            your little achievements.
          </p>

          <Link to="/register" className="start-button">
            Open My Diary <ArrowRight size={18} />
          </Link>

          <div className="hero-note">
            <Heart size={16} /> One day at a time, one task at a time.
          </div>
        </div>

        <div className="diary-scene">
          <div className="tape">TODAY'S PLANS</div>

          <div className="notebook">
            <div className="spiral">
              {Array.from({ length: 8 }, (_, i) => (
                <span key={i}></span>
              ))}
            </div>

            <div className="paper">
              <div className="paper-date">MY DAILY PLANNER</div>
              <h2>My To-Do List</h2>
              <p className="paper-subtitle">Little things to do today ♡</p>

              <div className="task-line">
                <span className="tick"><Check size={13} /></span>
                <span>Wake up early</span>
              </div>
              <div className="task-line">
                <span className="tick"><Check size={13} /></span>
                <span>Finish my assignments</span>
              </div>
              <div className="task-line">
                <span className="empty-tick"></span>
                <span>Read a book</span>
              </div>
              <div className="task-line">
                <span className="empty-tick"></span>
                <span>Practice coding</span>
              </div>
              <div className="task-line">
                <span className="empty-tick"></span>
                <span>Plan tomorrow</span>
              </div>

              <div className="paper-footer">Make today beautiful! ✿</div>
            </div>
          </div>

          <div className="sticky-note">
            <Star size={17} />
            <p>Remember to take a break!</p>
            <span>♡ little reminder ♡</span>
          </div>

          <div className="flower-decoration">✿</div>
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="section-title">
          <span>✿ A LITTLE ABOUT US ✿</span>
          <h2>Your day, your diary.</h2>
          <p>Make space for everything that matters to you.</p>
        </div>

        <div className="about-card">
          <div className="about-illustration">🖊️ 📖 🌷</div>
          <div>
            <h3>Just like writing in your favourite notebook</h3>
            <p>
              Add your daily tasks, set due dates, choose priorities
              and mark each task when it is done. Keep your everyday
              plans organised in one lovely place.
            </p>
            <Link to="/register" className="text-link">
              Start writing <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section" id="features">
        <div className="section-title">
          <span>✎ YOUR DIARY TOOLKIT</span>
          <h2>Everything you need, on one page.</h2>
        </div>

        <div className="feature-grid">
          <div className="feature-card">
            <div>📝</div>
            <h3>Daily To-Do List</h3>
            <p>Write down your tasks and tick them off as you finish.</p>
          </div>

          <div className="feature-card">
            <div>🗓️</div>
            <h3>Calendar</h3>
            <p>Keep track of your plans, dates and special days.</p>
          </div>

          <div className="feature-card">
            <div>🌸</div>
            <h3>Daily Progress</h3>
            <p>See how many tasks you have completed each day.</p>
          </div>
        </div>
      </section>

      <section className="last-page">
        <span>♡ A NOTE TO YOU ♡</span>
        <h2>Every little step matters.</h2>
        <p>Start your own diary and make every day count.</p>
        <Link to="/register" className="start-button">
          Create My Diary <Pencil size={17} />
        </Link>
      </section>

      <footer>
        <span>📔 My Daily Diary</span>
        <p>Made with love, one page at a time. ♡</p>
      </footer>
    </div>
  );
}

// COMMON NAVIGATION FOR INNER PAGES
function DiaryLayout({ children }) {
  const links = [
    { name: "Home", path: "/", icon: <HomeIcon size={16} /> },
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard size={16} /> },
    { name: "My Tasks", path: "/tasks", icon: <ListTodo size={16} /> },
    { name: "Calendar", path: "/calendar", icon: <CalendarDays size={16} /> },
    { name: "Profile", path: "/profile", icon: <User size={16} /> },
    { name: "Settings", path: "/settings", icon: <Settings size={16} /> }
  ];

  return (
    <div className="diary-app">
      <nav className="navbar inner-navbar">
        <Link to="/" className="brand">📔 My Daily Diary</Link>

        <div className="page-navigation">
          {links.map(link => (
            <Link key={link.path} to={link.path}>
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        <Link to="/login" className="login-link">Login</Link>
      </nav>

      <main className="inner-page">
        {children}
      </main>

      <footer>
        <span>📔 My Daily Diary</span>
        <p>Made with love, one page at a time. ♡</p>
      </footer>
    </div>
  );
}

// REGISTRATION PAGE
function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function registerUser(e) {
    e.preventDefault();

    const user = { name, email, password };

    localStorage.setItem("diaryUser", JSON.stringify(user));

    alert("Registration successful! Please login.");
    navigate("/login");
  }

  return (
    <DiaryLayout>
      <div className="form-paper">
        <span>✿ YOUR NEW BEGINNING ✿</span>
        <h1>Create Your Diary</h1>
        <p>Let's start your beautiful journey!</p>

        <form onSubmit={registerUser}>
          <label>Your Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Create Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="diary-submit">
            Create Account ♡
          </button>
        </form>

        <p className="form-bottom">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </DiaryLayout>
  );
}

// LOGIN PAGE
function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function loginUser(e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("diaryUser") || "null");

    if (user && user.email === email && user.password === password) {
      localStorage.setItem("loggedIn", "true");
      alert("Welcome back to your diary!");
      navigate("/dashboard");
    } else {
      alert("Incorrect details. Please register first.");
    }
  }

  return (
    <DiaryLayout>
      <div className="form-paper">
        <span>♡ NICE TO SEE YOU AGAIN ♡</span>
        <h1>Welcome Back!</h1>
        <p>Open your diary and continue your day.</p>

        <form onSubmit={loginUser}>
          <label>Email Address</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="diary-submit">
            Login to My Diary ♡
          </button>
        </form>

        <p className="form-bottom">
          New here? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </DiaryLayout>
  );
}

// DASHBOARD PAGE
function Dashboard() {
  const tasks = JSON.parse(localStorage.getItem("diaryTasks") || "[]");

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;

  const progress = tasks.length === 0
    ? 0
    : Math.round((completed / tasks.length) * 100);

  return (
    <DiaryLayout>
      <div className="page-heading">
        <span>✿ YOUR DAILY JOURNAL ✿</span>
        <h1>My Dashboard</h1>
        <p>A little look at your daily progress ♡</p>
      </div>

      <div className="summary-grid">
        <div className="summary-card">
          <span>📝</span>
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="summary-card">
          <span>🌷</span>
          <h2>{completed}</h2>
          <p>Completed</p>
        </div>

        <div className="summary-card">
          <span>⏳</span>
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>
      </div>

      <div className="lined-paper">
        <h2>Today's Progress ✿</h2>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <p>{progress}% completed. Keep going!</p>

        <Link to="/tasks" className="text-link">
          View My Tasks <ArrowRight size={16} />
        </Link>
      </div>
    </DiaryLayout>
  );
}

// MY TASKS PAGE
function Tasks() {
  const [tasks, setTasks] = useState(
    () => JSON.parse(localStorage.getItem("diaryTasks") || "[]")
  );

  const [taskText, setTaskText] = useState("");
  const [date, setDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("diaryTasks", JSON.stringify(tasks));
  }, [tasks]);

  function saveTask(e) {
    e.preventDefault();

    if (!taskText.trim()) return;

    if (editId !== null) {
      setTasks(oldTasks =>
        oldTasks.map(task =>
          task.id === editId
            ? { ...task, text: taskText, date, priority }
            : task
        )
      );

      setEditId(null);
    } else {
      setTasks(oldTasks => [
        ...oldTasks,
        {
          id: Date.now(),
          text: taskText,
          date,
          priority,
          done: false
        }
      ]);
    }

    setTaskText("");
    setDate("");
    setPriority("Medium");
  }

  function editTask(task) {
    setTaskText(task.text);
    setDate(task.date);
    setPriority(task.priority);
    setEditId(task.id);
  }

  function toggleTask(id) {
    setTasks(oldTasks =>
      oldTasks.map(task =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks(oldTasks => oldTasks.filter(task => task.id !== id));

    if (editId === id) {
      setEditId(null);
      setTaskText("");
      setDate("");
    }
  }

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Pending" && !task.done) ||
      (filter === "Completed" && task.done);

    return matchesSearch && matchesFilter;
  });

  return (
    <DiaryLayout>
      <div className="page-heading">
        <span>✎ WRITE IT DOWN</span>
        <h1>My To-Do List</h1>
        <p>Little things to do, one by one. ♡</p>
      </div>

      <div className="lined-paper task-paper">
        <h2>Dear Diary, today's tasks are...</h2>

        <form className="task-form" onSubmit={saveTask}>
          <input
            type="text"
            placeholder="Write a new task..."
            value={taskText}
            onChange={e => setTaskText(e.target.value)}
            required
          />

          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />

          <select
            value={priority}
            onChange={e => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <button type="submit" className="diary-submit">
            {editId !== null ? "Update Task" : "Add Task +"}
          </button>
        </form>

        <div className="task-tools">
          <input
            type="text"
            placeholder="Search my tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select value={filter} onChange={e => setFilter(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Completed</option>
          </select>
        </div>

        <div className="task-list">
          {filteredTasks.length === 0 && (
            <p>No tasks found. Write your first task! ♡</p>
          )}

          {filteredTasks.map(task => (
            <div className="task-row" key={task.id}>
              <button
                type="button"
                className={task.done ? "task-check checked" : "task-check"}
                onClick={() => toggleTask(task.id)}
              >
                {task.done && <Check size={14} />}
              </button>

              <div className="task-details">
                <span className={task.done ? "task-done" : ""}>
                  {task.text}
                </span>
                <small>
                  {task.date || "No due date"} · {task.priority} priority
                </small>
              </div>

              {!task.done && (
                <button
                  type="button"
                  className="small-action"
                  onClick={() => editTask(task)}
                >
                  Edit
                </button>
              )}

              <button
                type="button"
                className="small-action delete"
                onClick={() => deleteTask(task.id)}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </DiaryLayout>
  );
}

// CALENDAR PAGE
function CalendarPage() {
  const tasks = JSON.parse(localStorage.getItem("diaryTasks") || "[]");

  const datedTasks = tasks
    .filter(task => task.date)
    .sort((a, b) => a.date.localeCompare(b.date));

  return (
    <DiaryLayout>
      <div className="page-heading">
        <span>✿ PLAN YOUR DAYS ✿</span>
        <h1>My Calendar</h1>
        <p>Your important plans in one place.</p>
      </div>

      <div className="lined-paper">
        <h2>My Planned Tasks 🗓️</h2>

        {datedTasks.length === 0 ? (
          <p>No dated tasks yet. Add a due date in My Tasks.</p>
        ) : (
          datedTasks.map(task => (
            <div className="calendar-task" key={task.id}>
              <strong>{task.date}</strong>
              <span>{task.text}</span>
              <span>{task.done ? "Completed ✓" : "Pending"}</span>
            </div>
          ))
        )}

        <Link to="/tasks" className="text-link">
          Add a task <ArrowRight size={16} />
        </Link>
      </div>
    </DiaryLayout>
  );
}

// PROFILE PAGE
function Profile() {
  const user = JSON.parse(localStorage.getItem("diaryUser") || "null");

  return (
    <DiaryLayout>
      <div className="page-heading">
        <span>♡ A LITTLE ABOUT ME ♡</span>
        <h1>My Profile</h1>
        <p>Your personal diary information.</p>
      </div>

      <div className="lined-paper profile-paper">
        <div className="profile-icon">🌷</div>
        <h2>{user?.name || "Dear Diary User"}</h2>
        <p>{user?.email || "No registered email yet"}</p>
        <p className="profile-note">This is your personal diary space. ♡</p>

        {!user && (
          <Link to="/register" className="text-link">
            Create an account →
          </Link>
        )}
      </div>
    </DiaryLayout>
  );
}

// SETTINGS PAGE
function SettingsPage() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("loggedIn");
    alert("You have logged out.");
    navigate("/");
  }

  return (
    <DiaryLayout>
      <div className="page-heading">
        <span>✎ PERSONALISE YOUR DIARY</span>
        <h1>Settings</h1>
        <p>Make your diary feel like yours.</p>
      </div>

      <div className="lined-paper">
        <h2>Account Settings</h2>
        <p>Manage your diary account here.</p>

        <button className="diary-submit logout-button" onClick={logout}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    </DiaryLayout>
  );
}

// MAIN APP
function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/calendar" element={<CalendarPage />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/settings" element={<SettingsPage />} />
    </Routes>
  );
}

export default App;
