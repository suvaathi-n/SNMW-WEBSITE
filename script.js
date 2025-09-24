const counters = document.querySelectorAll('.counter');
const speed = 200; // lower is faster

// Function to update count
function animateCounter(counter) {
  const target = +counter.getAttribute('data-target');
  let count = +counter.innerText;
  const increment = target / speed;

  const updateCount = () => {
    if (count < target) {
      count += increment;
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(updateCount);
    } else {
      counter.innerText = target;
    }
  };
  updateCount();
}

// Intersection Observer with mobile-friendly threshold
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const countersInView = entry.target.querySelectorAll('.counter');
      countersInView.forEach(counter => animateCounter(counter));
      observer.unobserve(entry.target); // Animate only once
    }
  });
}, { threshold: 0.1 }); // Trigger when 10% of the section is visible

// Observe the Achievements section
const achievementsSection = document.getElementById('achievements');
observer.observe(achievementsSection);


 document.addEventListener("DOMContentLoaded", function () {
  const navbarCollapse = document.querySelector('.navbar-collapse');
  const dropdownToggle = document.querySelector('#coursesDropdown');
  const dropdownMenu = dropdownToggle.nextElementSibling;

  // Close navbar when clicking any link except the Courses dropdown
  document.querySelectorAll('.navbar-nav .nav-link, .dropdown-item').forEach(function (link) {
    link.addEventListener('click', function () {
      if (this.id === "coursesDropdown") return; // skip Courses
      if (navbarCollapse.classList.contains('show')) {
        new bootstrap.Collapse(navbarCollapse).hide();
      }
    });
  });

  // Manual toggle for Courses dropdown on mobile
  dropdownToggle.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation(); // prevent bubbling
    dropdownMenu.classList.toggle('show');

    // Close dropdown if clicking outside
    document.addEventListener('click', function closeDropdown(event) {
      if (!dropdownToggle.contains(event.target) && !dropdownMenu.contains(event.target)) {
        dropdownMenu.classList.remove('show');
        document.removeEventListener('click', closeDropdown);
      }
    });
  });
});
