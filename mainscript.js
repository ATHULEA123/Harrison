function toggleAboutUs() {
  document.getElementById("aboutUsDropdown").classList.toggle("hidden");
}

// function toggleMissionSubItems() {
//   document.getElementById("missionSubItems").classList.toggle("hidden");
// }

function toggleMissionSubItems(button) {
    const subItems = document.getElementById("missionSubItems");
    const isOpen = !subItems.classList.contains("hidden");

    // Close Mission first
    closeMission();

    // If it was closed before, open and highlight
    if (!isOpen) {
        subItems.classList.remove("hidden");
        button.classList.add("text-sky-500");
    }
}

function closeMission() {
    document.getElementById("missionSubItems").classList.add("hidden");
    document.querySelectorAll(".mission-btn").forEach(btn => btn.classList.remove("text-sky-500"));
}

// Close Mission when clicking outside or clicking another dropdown button
document.addEventListener("click", function (event) {
    const clickedInsideMission = event.target.closest("#missionSubItems") || event.target.closest(".mission-btn");
    if (!clickedInsideMission) {
        closeMission();
    }
});



// Optional: Close dropdowns on outside click
document.addEventListener('click', function (event) {
  const aboutUs = document.getElementById("aboutUsDropdown");
  const mission = document.getElementById("missionSubItems");

  if (!event.target.closest("li.relative")) {
    aboutUs?.classList.add("hidden");
    mission?.classList.add("hidden");
  }
});


const slider = document.getElementById("slider");

// Duplicate ONLY the inner items
const items = Array.from(slider.children);
items.forEach(item => {
  const clone = item.cloneNode(true);
  slider.appendChild(clone);
});

let scrollAmount = 0;

function animateSlider() {
  scrollAmount += 1; // Change speed if needed
  if (scrollAmount >= slider.scrollWidth / 2) {
    scrollAmount = 0;
  }
  slider.scrollLeft = scrollAmount;
  requestAnimationFrame(animateSlider);
}

animateSlider();

function setupInfiniteRightSlider(sliderId, direction = 'right', speed = 0.5) {
  const wrapper = document.getElementById(sliderId);
  const track = wrapper.querySelector('.slider-track');

  // Clone items to allow seamless loop
  const items = Array.from(track.children);
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });

  let scrollPos = 0;

  function animate() {
    scrollPos += (direction === 'right' ? speed : -speed);

    // Reset scroll when halfway through (seamless loop)
    if (Math.abs(scrollPos) >= track.scrollWidth / 2) {
      scrollPos = 0;
    }

    wrapper.scrollLeft = scrollPos;
    requestAnimationFrame(animate);
  }

  animate();
}

// Initialize both sliders
setupInfiniteRightSlider('slider1', 'right', 0.4); // scroll left-to-right


function setupInfiniteLeftSlider(sliderId, direction = 'left', speed = 0.5) {
  const wrapper = document.getElementById(sliderId);
  const track = wrapper.querySelector('.slider-track');

  // Clone items to allow seamless loop
  const items = Array.from(track.children);
  items.forEach(item => {
    const clone = item.cloneNode(true);
    track.appendChild(clone);
  });

  let scrollPos = 0;

  function animate() {
    scrollPos += (direction === 'left' ? speed : -speed);

    // Reset scroll when halfway through (seamless loop)
    if (Math.abs(scrollPos) >= track.scrollWidth / 2) {
      scrollPos = 0;
    }

    wrapper.scrollLeft = scrollPos;
    requestAnimationFrame(animate);
  }

  animate();
}

// Initialize both sliders
setupInfiniteLeftSlider('slider2', 'left', 0.4); // scroll left-to-right



document.addEventListener("DOMContentLoaded", () => {
  const sliderImages = [
    "assests/herothree.jpeg",
    "assests/heroone.png",
    "assests/herotwo.png",
    "assests/herothree.png",
  ];

  let currentIndex = 0;
  const heroSlider = document.getElementById("heroSlider");
  const dots = document.querySelectorAll("#heroDots .dot");
  const nextBtn = document.getElementById("nextBtn");
  const preBtn = document.getElementById("preBtn");

  function updateSlider(index) {
    currentIndex = index;
    heroSlider.style.backgroundImage = `url('${sliderImages[currentIndex]}')`;
    updateDots();
    console.log(`Slide changed to: ${currentIndex}`);
  }

function updateDots() {
  dots.forEach((dot, i) => {
    if (i === currentIndex) {
      dot.classList.add("bg-white");
      dot.classList.remove("bg-transparent");
    } else {
      dot.classList.add("bg-transparent");
      dot.classList.remove("bg-white");
    }
  });
}

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const index = parseInt(dot.dataset.index);
    updateSlider(index);
  });
});

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      currentIndex = (currentIndex + 1) % sliderImages.length;
      updateSlider(currentIndex);
    });
  }

  if (preBtn) {
    preBtn.addEventListener("click", () => {
      currentIndex = (currentIndex - 1 + sliderImages.length) % sliderImages.length;
      updateSlider(currentIndex);
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      updateSlider(i);
    });
  });

  setInterval(() => {
    currentIndex = (currentIndex + 1) % sliderImages.length;
    updateSlider(currentIndex);
  }, 5000);

  updateSlider(0);
});

document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll(".count-up");

  function runCounter(counter) {
    counter.textContent = "0+";
    const target = +counter.getAttribute("data-target");
    let count = 0;
    const increment = target / 200; // Speed control

    function updateCount() {
      count += increment;
      if (count < target) {
        counter.textContent = Math.ceil(count) + "+";
        requestAnimationFrame(updateCount);
      } else {
        counter.textContent = target + "+";
      }
    }

    updateCount();
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
      }
    });
  }, { threshold: 0.5 }); // trigger when 50% visible

  counters.forEach(counter => observer.observe(counter));
});