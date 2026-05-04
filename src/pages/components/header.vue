<template>
  <header class="header">
    <div class="container">
      <div class="logo-section">
        <img 
          src="/images/uok-logo.png" 
          alt="University of Kigali Logo"
          class="logo"
        >
        <h1 class="university-name">University of Kigali</h1>
      </div>
      <nav class="nav">
        <router-link to="/" class="nav-link">Home</router-link>
        <router-link to="/about" class="nav-link">About</router-link>
        <router-link to="/academics" class="nav-link">Academics</router-link>
        <div class="dropdown">
          <router-link to="/facility" class="nav-link dropdown-toggle">Facilities ▼</router-link>
          <div class="dropdown-menu">
            <a href="/facility#lecture-halls" class="dropdown-item">Modern Lecture Halls</a>
            <a href="/facility#labs" class="dropdown-item">Advanced Laboratories</a>
            <a href="/facility#library" class="dropdown-item">Digital Library</a>
            <a href="/facility#computer-labs" class="dropdown-item">Computer Labs</a>
            <a href="/facility#sports" class="dropdown-item">Sports Complex</a>
            <a href="/facility#hostels" class="dropdown-item">Student Hostels</a>
            <a href="/facility#auditorium" class="dropdown-item">Auditorium</a>
            <a href="/facility#cafeteria" class="dropdown-item">Cafeteria</a>
            <a href="/facility#medical" class="dropdown-item">Medical Center</a>
            <a href="/facility#conference" class="dropdown-item">Conference Hall</a>
          </div>
        </div>
        <router-link to="/admissions" class="nav-link">Admissions</router-link>
        <router-link to="/research" class="nav-link">Research</router-link>
        <router-link to="/students" class="nav-link">Students</router-link>
        <router-link to="/faculty" class="nav-link">Faculty</router-link>
        <router-link to="/contact" class="nav-link">Contact</router-link>
        <router-link to="/login" class="nav-link">Login</router-link>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  height: 60px;
  width: auto;
  border-radius: 8px;
}

.university-name {
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
}

.nav {
  display: flex;
  gap: 2rem;
  position: relative;
}

.nav-link, .dropdown-toggle {
  color: white;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  transition: all 0.3s ease;
  display: block;
}

.nav-link:hover, .dropdown-toggle:hover {
  background: rgba(255,255,255,0.2);
  transform: translateY(-2px);
}

.dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  left: 0;
  background: rgba(30, 60, 114, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  min-width: 250px;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s ease;
  z-index: 1000;
  padding: 1rem 0;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: block;
  padding: 0.8rem 1.5rem;
  color: white;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
}

.dropdown-item:hover {
  background: rgba(255,255,255,0.1);
  border-left-color: #4a90e2;
  padding-left: 2rem;
}

@media (max-width: 768px) {
  .container {
    flex-direction: column;
    gap: 1rem;
  }
  
  .nav {
    gap: 1rem;
  }
}
</style>

