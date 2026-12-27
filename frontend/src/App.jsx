
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <span className="brand-icon">H</span>
          <span>
            Hostel<span className="brand-highlight">Care</span>
          </span>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#raise-complaint">Raise Complaint</a>
          <a href="#complaints">How It Works</a>
          <a href="#about">About</a>
        </nav>

        <button className="login-btn">Login</button>
      </header>

      <main>
        {/* Hero Section */}
        <section className="hero-section" id="home">
          <div className="hero-content">
            <span className="tagline">YOUR HOSTEL, YOUR VOICE</span>

            <h1>
              A better hostel
              <br />
              starts with <span>being heard.</span>
            </h1>

            <p>
              Report hostel problems, follow their progress,
              and stay updated until they're resolved.
            </p>

            <a href="#raise-complaint" className="primary-btn">
              Raise a Complaint
            </a>
          </div>

          <div className="hero-card">
            <div className="card-icon">🏠</div>
            <h2>Your concerns matter.</h2>
            <p>One place to report. One place to track.</p>

            <div className="status-row">
              <span className="status-dot"></span>
              Complaint tracking made simple
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features" id="complaints">
          <div className="section-heading">
            <span>HOW IT WORKS</span>
            <h2>Small problems deserve quick attention.</h2>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon">📝</span>
              <h3>Report an Issue</h3>
              <p>
                Describe your hostel problem and submit a complaint.
              </p>
            </article>

            <article className="feature-card">
              <span className="feature-icon">🔍</span>
              <h3>Track Progress</h3>
              <p>
                Know whether your complaint is pending or being handled.
              </p>
            </article>

            <article className="feature-card">
              <span className="feature-icon">✅</span>
              <h3>Get it Resolved</h3>
              <p>
                Stay informed when action is taken on your complaint.
              </p>
            </article>
          </div>
        </section>

        {/* Complaint Form */}
        <section className="complaint-section" id="raise-complaint">
          <div className="section-heading">
            <span>RAISE AN ISSUE</span>
            <h2>What's bothering you?</h2>
            <p>
              Tell us about the problem. We'll help you get it sorted.
            </p>
          </div>

          <form className="complaint-form">
            <div className="form-group">
              <label htmlFor="studentName">Student Name</label>
              <input
                id="studentName"
                type="text"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="roomNumber">Room Number</label>
              <input
                id="roomNumber"
                type="text"
                placeholder="e.g. A-204"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Complaint Category</label>
              <select id="category" defaultValue="" required>
                <option value="" disabled>
                  Select a category
                </option>
                <option value="Electrical">Electrical</option>
                <option value="Plumbing">Plumbing</option>
                <option value="Cleanliness">Cleanliness</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="description">Describe the Problem</label>
              <textarea
                id="description"
                rows="5"
                placeholder="Explain your problem and where it occurred..."
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="photo">Attach a Photo (Optional)</label>
              <input
                id="photo"
                type="file"
                accept="image/*"
              />
            </div>

            <button type="button" className="primary-btn">
              Submit Complaint
            </button>
          </form>
        </section>
      </main>

      <footer id="about">
        <p>HostelCare — Making hostel life a little easier.</p>
        <p>Built to make hostel complaint management simpler.</p>
      </footer>
    </div>
  )
}

export default App
