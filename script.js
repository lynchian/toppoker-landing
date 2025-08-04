// Smooth scrolling and animations
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS-like animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("aos-animate")
      }
    })
  }, observerOptions)

  // Observe all elements with data-aos attribute
  document.querySelectorAll("[data-aos]").forEach((el) => {
    observer.observe(el)
  })

  // Form handling
  const forms = document.querySelectorAll(".waitlist-form")

  forms.forEach((form) => {
    form.addEventListener("submit", handleFormSubmit)
  })
})

function handleFormSubmit(e) {
  e.preventDefault()

  const formData = new FormData(e.target)
  const name = formData.get("name")
  const countryCode = formData.get("countryCode")
  const whatsapp = formData.get("whatsapp")

  // Basic validation
  if (!name || !whatsapp) {
    showNotification("Please fill in all fields", "error")
    return
  }

  if (!isValidPhoneNumber(whatsapp)) {
    showNotification("Please enter a valid WhatsApp number", "error")
    return
  }

  // Simulate form submission
  const button = e.target.querySelector(".cta-button")
  const originalText = button.querySelector("span").textContent

  button.querySelector("span").textContent = "JOINING..."
  button.disabled = true

  setTimeout(() => {
    // Reset button
    button.querySelector("span").textContent = originalText
    button.disabled = false

    // Clear form
    e.target.reset()

    // Show success modal
    showSuccessModal()

    // Track conversion (you would integrate with your analytics here)
    trackConversion(name, countryCode + whatsapp)
  }, 2000)
}

function isValidPhoneNumber(phone) {
  // Basic phone number validation
  const phoneRegex = /^[\d\s\-+$$$$]{7,15}$/
  return phoneRegex.test(phone.replace(/\s/g, ""))
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification ${type}`
  notification.textContent = message

  // Style the notification
  Object.assign(notification.style, {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "16px 24px",
    borderRadius: "8px",
    color: "white",
    fontWeight: "500",
    zIndex: "9999",
    transform: "translateX(400px)",
    transition: "transform 0.3s ease",
    backgroundColor: type === "error" ? "#ef4444" : "#10b981",
  })

  document.body.appendChild(notification)

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)"
  }, 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(400px)"
    setTimeout(() => {
      document.body.removeChild(notification)
    }, 300)
  }, 3000)
}

function showSuccessModal() {
  const modal = document.getElementById("successModal")
  modal.style.display = "block"

  // Add click outside to close
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal()
    }
  })
}

function closeModal() {
  const modal = document.getElementById("successModal")
  modal.style.display = "none"
}

function trackConversion(name, phone) {
  // This is where you would integrate with your analytics
  // For example: Google Analytics, Facebook Pixel, etc.
  console.log("Conversion tracked:", { name, phone })

  // Example Google Analytics 4 event
  const gtag = window.gtag // Declare gtag variable
  if (typeof gtag !== "undefined") {
    gtag("event", "sign_up", {
      method: "waitlist_form",
    })
  }

  // Example Facebook Pixel event
  const fbq = window.fbq // Declare fbq variable
  if (typeof fbq !== "undefined") {
    fbq("track", "Lead")
  }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Add parallax effect to hero background
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset
  const heroBackground = document.querySelector(".hero-background")
  if (heroBackground) {
    heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`
  }
})

// Keyboard accessibility
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal()
  }
})

// Additional form submission handling for specific form
document.getElementById("waitlist-form").addEventListener("submit", (event) => {
  event.preventDefault()
  alert("Thank you for joining the waitlist!")
  // Here you would typically send the data to your backend
})
