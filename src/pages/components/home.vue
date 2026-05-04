<template>
  <div>
    <Header />
    <main class="home-main">
      <section class="hero">
        <div class="hero-content">
          <h1>Welcome to University of Kigali</h1>
          <p class="hero-subtitle">Excellence in Higher Education | Innovation | Leadership</p>
          <div class="hero-buttons">
            <router-link to="/facility" class="btn btn-primary">Explore Facilities</router-link>
            <router-link to="/login" class="btn btn-secondary">Student Portal</router-link>
          </div>
        </div>
        <div class="hero-image">
          <div class="campus-placeholder">
            <h2>🏫 Modern Campus</h2>
          </div>
        </div>
      </section>
      
      <section class="features">
        <div class="container">
          <h2>Why Choose UoK?</h2>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">🎓</div>
              <h3>Academic Excellence</h3>
              <p>World-class faculty and comprehensive programs</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🔬</div>
              <h3>Research &amp; Innovation</h3>
              <p>Cutting-edge research facilities and partnerships</p>
            </div>
            <div class="feature-card">
              <div class="feature-icon">🌍</div>
              <h3>Global Opportunities</h3>
              <p>International collaborations and exchange programs</p>
            </div>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Header from './header.vue'
import Footer from './footer.vue'
</script>

<style scoped>
.home-main {
  min-height: calc(100vh - 200px);
}

.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  min-height: 70vh;
}

.hero-content h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 1.4rem;
  margin-bottom: 2rem;
  opacity: 0.95;
}

.hero-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  padding: 1rem 2rem;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-primary {
  background: #ff6b6b;
  color: white;
}

.btn-primary:hover {
  background: #ff5252;
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(255,107,107,0.4);
}

.btn-secondary {
  background: transparent;
  color: white;
  border: 2px solid white;
}

.btn-secondary:hover {
  background: white;
  color: #667eea;
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
}

.campus-placeholder {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(10px);
  padding: 3rem;
  border-radius: 20px;
  text-align: center;
  border: 1px solid rgba(255,255,255,0.2);
}

.features {
  padding: 5rem 0;
  background: #f8f9ff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.features h2 {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 4rem;
  color: #333;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.1);
  transition: all 0.4s ease;
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 60px rgba(0,0,0,0.15);
}

.feature-icon {
  font-size: 3.5rem;
  margin-bottom: 1.5rem;
}

.feature-card h3 {
  font-size: 1.5rem;
  color: #333;
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .hero-buttons {
    justify-content: center;
  }
}
</style>

