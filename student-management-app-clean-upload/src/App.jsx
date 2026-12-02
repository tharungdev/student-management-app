import { useEffect, useMemo, useState } from "react";
import {
  GraduationCap, Search, UserPlus, Users, BookOpen, CheckCircle2,
  Pencil, Trash2, X, Mail, Phone, CalendarDays, Filter, ArrowUpRight
} from "lucide-react";

const initialStudents = [
  { id: 1, name: "Aarav Sharma", email: "aarav.sharma@example.com", phone: "9876543210", course: "Computer Science", year: "2nd Year", status: "Active" },
  { id: 2, name: "Priya Nair", email: "priya.nair@example.com", phone: "9876501234", course: "Information Technology", year: "3rd Year", status: "Active" },
  { id: 3, name: "Rahul Kumar", email: "rahul.kumar@example.com", phone: "9123456780", course: "Computer Science", year: "1st Year", status: "Active" },
  { id: 4, name: "Meera Iyer", email: "meera.iyer@example.com", phone: "9988776655", course: "Data Science", year: "4th Year", status: "Inactive" }
];

const emptyForm = { name: "", email: "", phone: "", course: "Computer Science", year: "1st Year", status: "Active" };

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("studenthub-students");
      return saved ? JSON.parse(saved) : initialStudents;
    } catch { return initialStudents; }
  });
  const [query, setQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("All courses");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("studenthub-students", JSON.stringify(students));
  }, [students]);

  const courses = ["All courses", ...new Set(students.map(s => s.course))];
  const filtered = useMemo(() => students.filter(s => {
    const term = query.trim().toLowerCase();
    const matchesSearch = !term || [s.name, s.email, s.phone, s.course].some(v => v.toLowerCase().includes(term));
    return matchesSearch && (courseFilter === "All courses" || s.course === courseFilter);
  }), [students, query, courseFilter]);

  const activeCount = students.filter(s => s.status === "Active").length;
  const courseCount = new Set(students.map(s => s.course)).size;

  function openAdd() {
    setEditingId(null); setForm(emptyForm); setErrors({}); setModalOpen(true);
  }
  function openEdit(student) {
    setEditingId(student.id); setForm({ ...student }); setErrors({}); setModalOpen(true);
  }
  function closeModal() { setModalOpen(false); setErrors({}); }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter the student's name.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    else if (!/^[0-9+\-\s()]{7,15}$/.test(form.phone)) next.phone = "Enter a valid phone number.";
    if (!form.course) next.course = "Choose a course.";
    return next;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    if (editingId !== null) {
      setStudents(prev => prev.map(s => s.id === editingId ? { ...form, id: editingId, name: form.name.trim(), email: form.email.trim() } : s));
      showToast("Student details updated");
    } else {
      setStudents(prev => [{ ...form, id: Date.now(), name: form.name.trim(), email: form.email.trim() }, ...prev]);
      showToast("Student registered successfully");
    }
    closeModal();
  }

  function removeStudent(student) {
    if (window.confirm(`Delete ${student.name} from the student list?`)) {
      setStudents(prev => prev.filter(s => s.id !== student.id));
      showToast("Student record deleted");
    }
  }
  function showToast(message) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-icon"><GraduationCap size={23} /></span><span>Student<span className="brand-accent">Hub</span></span></div>
        <div className="side-label">WORKSPACE</div>
        <button className="nav-item active"><Users size={18} /> Students <span className="nav-count">{students.length}</span></button>
        <div className="sidebar-bottom"><div className="avatar">TG</div><div><strong>Tharun G</strong><small>Student Admin</small></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div><div className="eyebrow">STUDENT PORTAL / MANAGEMENT</div><h1>Student Directory</h1><p className="subtitle">Manage registrations, student details and records.</p></div>
          <button className="primary-btn" onClick={openAdd}><UserPlus size={18} /> Add student</button>
        </header>

        <section className="stats-grid">
          <Stat icon={<Users size={19}/>} label="Total students" value={students.length} note="Registered records" tone="purple"/>
          <Stat icon={<CheckCircle2 size={19}/>} label="Active students" value={activeCount} note="Currently active" tone="green"/>
          <Stat icon={<BookOpen size={19}/>} label="Courses" value={courseCount} note="Course categories" tone="blue"/>
        </section>

        <section className="directory-card">
          <div className="card-heading"><div><h2>All students</h2><p>View and manage student information.</p></div><span className="record-pill">{filtered.length} records</span></div>
          <div className="toolbar">
            <label className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search name, email, phone..." aria-label="Search students"/>{query && <button className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={15}/></button>}</label>
            <label className="filter-box"><Filter size={17}/><select value={courseFilter} onChange={e => setCourseFilter(e.target.value)} aria-label="Filter by course">{courses.map(c => <option key={c}>{c}</option>)}</select></label>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>STUDENT</th><th>COURSE</th><th>YEAR</th><th>STATUS</th><th className="actions-head">ACTIONS</th></tr></thead>
              <tbody>
                {filtered.map(student => <tr key={student.id}>
                  <td><div className="student-cell"><div className="student-avatar">{student.name.split(" ").map(n => n[0]).slice(0,2).join("").toUpperCase()}</div><div><strong>{student.name}</strong><span><Mail size={13}/>{student.email}</span><span><Phone size={13}/>{student.phone}</span></div></div></td>
                  <td><span className="course-name">{student.course}</span></td>
                  <td><span className="year-label"><CalendarDays size={14}/>{student.year}</span></td>
                  <td><span className={`status ${student.status.toLowerCase()}`}><i/> {student.status}</span></td>
                  <td><div className="action-buttons"><button onClick={() => openEdit(student)} className="icon-btn edit" title="Edit student" aria-label={`Edit ${student.name}`}><Pencil size={16}/></button><button onClick={() => removeStudent(student)} className="icon-btn delete" title="Delete student" aria-label={`Delete ${student.name}`}><Trash2 size={16}/></button></div></td>
                </tr>)}
              </tbody>
            </table>
            {filtered.length === 0 && <div className="empty-state"><Search size={28}/><strong>No students found</strong><p>Try another search or change the course filter.</p></div>}
          </div>
          <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{students.length}</strong> students</span><span className="footer-tip">Student records are saved in this browser <CheckCircle2 size={14}/></span></div>
        </section>
        <footer>© 2026 StudentHub <span>Built with React.js <span className="dot">•</span> Student Registration & Management</span></footer>
      </main>

      {modalOpen && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && closeModal()}>
        <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-header"><div><span className="modal-kicker">{editingId ? "UPDATE RECORD" : "NEW REGISTRATION"}</span><h2 id="modal-title">{editingId ? "Edit student" : "Add a student"}</h2><p>Enter the student's information below.</p></div><button className="close-btn" onClick={closeModal} aria-label="Close"><X size={20}/></button></div>
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <Field label="Full name" error={errors.name}><input value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="e.g. Arjun Kumar" autoFocus/></Field>
              <Field label="Email address" error={errors.email}><input type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="student@example.com"/></Field>
              <Field label="Phone number" error={errors.phone}><input value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="e.g. 9876543210"/></Field>
              <Field label="Course" error={errors.course}><select value={form.course} onChange={e => setForm({...form, course:e.target.value})}><option>Computer Science</option><option>Information Technology</option><option>Data Science</option><option>Electronics & Communication</option><option>Mechanical Engineering</option><option>Business Administration</option></select></Field>
              <Field label="Academic year"><select value={form.year} onChange={e => setForm({...form, year:e.target.value})}><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>4th Year</option></select></Field>
              <Field label="Status"><select value={form.status} onChange={e => setForm({...form, status:e.target.value})}><option>Active</option><option>Inactive</option></select></Field>
            </div>
            <div className="modal-actions"><button type="button" className="secondary-btn" onClick={closeModal}>Cancel</button><button type="submit" className="primary-btn"><CheckCircle2 size={17}/>{editingId ? "Save changes" : "Register student"}</button></div>
          </form>
        </section>
      </div>}
      {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
    </div>
  );
}

function Stat({icon,label,value,note,tone}) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div><ArrowUpRight className="stat-arrow" size={17}/></div>;
}
function Field({label,error,children}) {
  return <label className="field"><span>{label}</span>{children}{error && <small className="field-error">{error}</small>}</label>;
}

export default App;