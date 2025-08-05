// DOM Content Loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all functionality
  initNavigation()
  initHeroAnimations()
  initScrollAnimations()
  initProjectCards()
  initTestimonialCarousel()
  initContactForm()
  initSmoothScrolling()
})

// Navigation functionality
function initNavigation() {
  const navToggle = document.getElementById("nav-toggle")
  const navMenu = document.getElementById("nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")
  const header = document.getElementById("header")

  // Mobile menu toggle
  navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active")
    navToggle.classList.toggle("active")
  })

  // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active")
      navToggle.classList.remove("active")
    })
  })

  // Header scroll effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }
  })

  // Active navigation link highlighting
  window.addEventListener("scroll", () => {
    let current = ""
    const sections = document.querySelectorAll("section")

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active")
      }
    })
  })
}

// Hero section animations
function initHeroAnimations() {
  const heroButtons = document.querySelectorAll(".hero-buttons .btn")

  heroButtons.forEach((button) => {
    button.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) scale(1.05)"
    })

    button.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })
}

// Scroll animations for sections
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate")
      }
    })
  }, observerOptions)

  // Observe service cards
  const serviceCards = document.querySelectorAll(".service-card")
  serviceCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`
    observer.observe(card)
  })

  // Observe other elements
  const fadeElements = document.querySelectorAll(".fade-in")
  fadeElements.forEach((element) => {
    observer.observe(element)
  })
}

// Project cards functionality
function initProjectCards() {
  const projectCards = document.querySelectorAll(".project-card")

  projectCards.forEach((card) => {
    const projectBtn = card.querySelector(".project-btn")
    const projectId = card.getAttribute("data-project")
    const projectDetails = document.getElementById(`project-details-${projectId}`)

    if (projectBtn && projectDetails) {
      projectBtn.addEventListener("click", (e) => {
        e.preventDefault()

        // Close all other project details
        document.querySelectorAll(".project-details").forEach((detail) => {
          if (detail !== projectDetails) {
            detail.classList.remove("show")
          }
        })

        // Toggle current project details
        projectDetails.classList.toggle("show")

        // Update button text
        if (projectDetails.classList.contains("show")) {
          projectBtn.textContent = "Hide Details"
        } else {
          projectBtn.textContent = "View Details"
        }
      })
    }
  })
}

// Testimonial carousel
function initTestimonialCarousel() {
  const testimonialCards = document.querySelectorAll(".testimonial-card")
  const prevBtn = document.getElementById("testimonial-prev")
  const nextBtn = document.getElementById("testimonial-next")
  const dots = document.querySelectorAll(".dot")
  let currentSlide = 0

  function showSlide(index) {
    // Hide all slides
    testimonialCards.forEach((card) => {
      card.classList.remove("active")
    })

    // Remove active class from all dots
    dots.forEach((dot) => {
      dot.classList.remove("active")
    })

    // Show current slide
    if (testimonialCards[index]) {
      testimonialCards[index].classList.add("active")
    }

    // Activate current dot
    if (dots[index]) {
      dots[index].classList.add("active")
    }
  }

  function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonialCards.length
    showSlide(currentSlide)
  }

  function prevSlide() {
    currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length
    showSlide(currentSlide)
  }

  // Event listeners
  if (nextBtn) {
    nextBtn.addEventListener("click", nextSlide)
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", prevSlide)
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      currentSlide = index
      showSlide(currentSlide)
    })
  })

  // Auto-play carousel
  setInterval(nextSlide, 5000)
}

// Contact form functionality
function initContactForm() {
  const contactForm = document.getElementById("contact-form")
  const nameInput = document.getElementById("name")
  const emailInput = document.getElementById("email")
  const messageInput = document.getElementById("message")

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault()

      // Clear previous errors
      clearErrors()

      // Validate form
      let isValid = true

      // Name validation
      if (!nameInput.value.trim()) {
        showError("name-error", "Name is required")
        isValid = false
      } else if (nameInput.value.trim().length < 2) {
        showError("name-error", "Name must be at least 2 characters")
        isValid = false
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailInput.value.trim()) {
        showError("email-error", "Email is required")
        isValid = false
      } else if (!emailRegex.test(emailInput.value.trim())) {
        showError("email-error", "Please enter a valid email address")
        isValid = false
      }

      // Message validation
      if (!messageInput.value.trim()) {
        showError("message-error", "Message is required")
        isValid = false
      } else if (messageInput.value.trim().length < 10) {
        showError("message-error", "Message must be at least 10 characters")
        isValid = false
      }

      if (isValid) {
        // Show loading state
        const submitBtn = contactForm.querySelector(".form-submit")
        const originalText = submitBtn.textContent
        submitBtn.textContent = "Sending..."
        submitBtn.classList.add("loading")
        submitBtn.disabled = true

        // Simulate form submission
        setTimeout(() => {
          alert("Thank you for your message! We'll get back to you soon.")
          contactForm.reset()
          submitBtn.textContent = originalText
          submitBtn.classList.remove("loading")
          submitBtn.disabled = false
        }, 2000)
      }
    })
  }

  function showError(elementId, message) {
    const errorElement = document.getElementById(elementId)
    if (errorElement) {
      errorElement.textContent = message
    }
  }

  function clearErrors() {
    const errorElements = document.querySelectorAll(".error-message")
    errorElements.forEach((element) => {
      element.textContent = ""
    })
  }

  // Real-time validation
  if (nameInput) {
    nameInput.addEventListener("blur", function () {
      if (this.value.trim() && this.value.trim().length < 2) {
        showError("name-error", "Name must be at least 2 characters")
      } else {
        document.getElementById("name-error").textContent = ""
      }
    })
  }

  if (emailInput) {
    emailInput.addEventListener("blur", function () {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (this.value.trim() && !emailRegex.test(this.value.trim())) {
        showError("email-error", "Please enter a valid email address")
      } else {
        document.getElementById("email-error").textContent = ""
      }
    })
  }

  if (messageInput) {
    messageInput.addEventListener("blur", function () {
      if (this.value.trim() && this.value.trim().length < 10) {
        showError("message-error", "Message must be at least 10 characters")
      } else {
        document.getElementById("message-error").textContent = ""
      }
    })
  }
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
  const navLinks = document.querySelectorAll('a[href^="#"]')

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerHeight = document.getElementById("header").offsetHeight
        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })
}

// Product button functionality
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("product-btn")) {
    e.preventDefault()
    const productName = e.target.closest(".product-card").querySelector(".product-name").textContent
    alert(`Thank you for your interest in ${productName}! This would redirect to the checkout page.`)
  }
})

// Add scroll-to-top functionality
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    if (!document.querySelector(".scroll-to-top")) {
      const scrollBtn = document.createElement("button")
      scrollBtn.className = "scroll-to-top"
      scrollBtn.innerHTML = "↑"
      scrollBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background: #00ADEF;
                color: white;
                border: none;
                border-radius: 50%;
                font-size: 1.2rem;
                cursor: pointer;
                z-index: 1000;
                transition: all 0.3s ease;
                box-shadow: 0 4px 15px rgba(0, 173, 239, 0.3);
            `

      scrollBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      })

      scrollBtn.addEventListener("mouseenter", function () {
        this.style.transform = "scale(1.1)"
        this.style.background = "#0088cc"
      })

      scrollBtn.addEventListener("mouseleave", function () {
        this.style.transform = "scale(1)"
        this.style.background = "#00ADEF"
      })

      document.body.appendChild(scrollBtn)
    }
  } else {
    const scrollBtn = document.querySelector(".scroll-to-top")
    if (scrollBtn) {
      scrollBtn.remove()
    }
  }
})

// Performance optimization: Debounce scroll events
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Apply debouncing to scroll events
const debouncedScrollHandler = debounce(() => {
  // Any scroll-heavy operations can be placed here
}, 10)

window.addEventListener("scroll", debouncedScrollHandler)

// Add loading animation for images
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img")

  images.forEach((img) => {
    img.addEventListener("load", function () {
      this.style.opacity = "1"
    })

    // Set initial opacity for smooth loading
    img.style.opacity = "0"
    img.style.transition = "opacity 0.3s ease"
  })
})
