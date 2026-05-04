<template>
  <div>
    <Header />
    <main class="facility-main">
      <section class="hero-facility">
        <div class="container">
          <h1>Our World-Class Facilities</h1>
          <p class="hero-subtitle">State-of-the-art infrastructure designed for academic excellence</p>
        </div>
      </section>
      
      <section class="facilities-grid">
        <div class="container" id="facilities">
          <div id="lecture-halls" class="facility-card">
            <div class="facility-icon">🏛️</div>
            <h3>Modern Lecture Halls</h3>
            <p>Equipped with latest multimedia technology and comfortable seating for 200+ students</p>
          </div>
          <div id="labs" class="facility-card">
            <div class="facility-icon">🔬</div>
            <h3>Advanced Laboratories</h3>
            <p>Specialized labs for Science, Engineering, IT, and Medical research</p>
          </div>
          <div id="library" class="facility-card">
            <div class="facility-icon">📚</div>
            <h3>Digital Library</h3>
            <p>50,000+ physical books, e-library access, study rooms, and research centers</p>
          </div>
          <div id="computer-labs" class="facility-card">
            <div class="facility-icon">💻</div>
            <h3>Computer Labs</h3>
            <p>High-performance computers with latest software for programming and design</p>
          </div>
          <div id="sports" class="facility-card">
            <div class="facility-icon">🏋️</div>
            <h3>Sports Complex</h3>
            <p>Olympic-size swimming pool, gym, basketball, volleyball, and tennis courts</p>
          </div>
          <div id="hostels" class="facility-card">
            <div class="facility-icon">🏘️</div>
            <h3>Student Hostels</h3>
            <p>Modern accommodation with WiFi, laundry, dining, and 24/7 security</p>
          </div>
          <div id="auditorium" class="facility-card">
            <div class="facility-icon">🎭</div>
            <h3>Auditorium &amp; Theater</h3>
            <p>1,000-seat capacity with professional sound/lighting for events and performances</p>
          </div>
          <div id="cafeteria" class="facility-card">
            <div class="facility-icon">🍽️</div>
            <h3>Cafeteria &amp; Dining</h3>
            <p>Healthy meals, international cuisine, 500+ seating capacity, open 24/7</p>
          </div>
          <div id="medical" class="facility-card">
            <div class="facility-icon">🏥</div>
            <h3>Medical Center</h3>
            <p>24/7 clinic, doctors, pharmacy, ambulance service, health programs</p>
          </div>
          <div id="conference" class="facility-card">
            <div class="facility-icon">🎤</div>
            <h3>Conference Hall</h3>
            <p>Executive boardrooms, seminar rooms, video conferencing, for 500 delegates</p>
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
.facility-main {
  min-height: calc(100vh - 200px);
}

.hero-facility {
  background: linear-gradient(135deg, #2c3e50 0%, #3498db 100%);
  color: white;
  padding: 5rem 0;
  text-align: center;
}

.hero-facility h1 {
  font-size: clamp(2.5rem, 5vw, 4rem);
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.95;
  max-width: 600px;
  margin: 0 auto;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.facilities-grid {
  padding: 5rem 0;
  background: #f8f9ff;
}

.facilities-grid .container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2.5rem;
}

.facility-card {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 20px;
  text-align: center;
  box-shadow: 0 10px 40px rgba(0,0,0,0.08);
  transition: all 0.4s ease;
  border-top: 4px solid #3498db;
}

.facility-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 25px 60px rgba(0,0,0,0.15);
}

.facility-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.facility-card h3 {
  font-size: 1.6rem;
  color: #2c3e50;
  margin-bottom: 1rem;
}

.facility-card p {
  color: #666;
  line-height: 1.6;
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .facilities-grid {
    padding: 3rem 0;
  }
  
  .facilities-grid .container {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>

