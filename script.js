/* ==========================================
   RAGHUVEER PORTFOLIO — SCRIPT.JS
   ========================================== */

/* ===== LOADER ===== */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('loading');

  const loader = document.getElementById('loader');

  setTimeout(() => {
    if (loader) {
      loader.classList.add('hidden');
    }

    document.body.classList.remove('loading');
    initRevealOnLoad();
  }, 2000);
});

function initRevealOnLoad() {
  document
    .querySelectorAll(
      '#hero .reveal-up, #hero .reveal-left, #hero .reveal-right'
    )
    .forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('visible');
      }, i * 80);
    });
}


/* ===== NAVBAR SCROLL ===== */

const navbar = document.getElementById('navbar');

window.addEventListener(
  'scroll',
  () => {
    if (navbar) {
      navbar.classList.toggle(
        'scrolled',
        window.scrollY > 50
      );
    }
  },
  { passive: true }
);


/* ===== HAMBURGER MENU ===== */

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
}

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    if (hamburger) hamburger.classList.remove('open');
    if (mobileMenu) mobileMenu.classList.remove('open');
  });
});


/* ===== SMOOTH SCROLL ===== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(
      anchor.getAttribute('href')
    );

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  });
});


/* ===== TYPING ANIMATION ===== */

const phrases = [
  'Transforming Data into Actionable Insights',
  'Finding Stories Hidden in Numbers',
  'Building Data-Driven Solutions',
  'Turning Complexity into Clarity'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingEl = document.getElementById('typingText');

function type() {
  if (!typingEl) return;

  const current = phrases[phraseIndex];

  const speed = isDeleting ? 40 : 70;

  if (!isDeleting) {
    typingEl.textContent = current.substring(
      0,
      charIndex + 1
    );

    charIndex++;

    if (charIndex === current.length) {
      isDeleting = true;

      setTimeout(type, 2200);

      return;
    }

  } else {

    typingEl.textContent = current.substring(
      0,
      charIndex - 1
    );

    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;

      phraseIndex =
        (phraseIndex + 1) % phrases.length;
    }
  }

  setTimeout(type, speed);
}

setTimeout(type, 2400);


/* ===== PARTICLE CANVAS ===== */

const canvas = document.getElementById('particleCanvas');

const ctx = canvas
  ? canvas.getContext('2d')
  : null;

let particles = [];
let animFrame;


function resizeCanvas() {
  if (!canvas) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}


function createParticle() {
  return {
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,

    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,

    size: Math.random() * 1.5 + 0.5,

    alpha: Math.random() * 0.5 + 0.1
  };
}


function initParticles() {
  if (!canvas) return;

  particles = [];

  const count = Math.floor(
    (canvas.width * canvas.height) / 12000
  );

  for (
    let i = 0;
    i < Math.min(count, 80);
    i++
  ) {
    particles.push(createParticle());
  }
}


function drawParticles() {
  if (!ctx) return;

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  particles.forEach(p => {

    ctx.beginPath();

    ctx.arc(
      p.x,
      p.y,
      p.size,
      0,
      Math.PI * 2
    );

    ctx.fillStyle =
      `rgba(201, 168, 76, ${p.alpha})`;

    ctx.fill();


    p.x += p.vx;
    p.y += p.vy;


    if (p.x < 0) {
      p.x = canvas.width;
    }

    if (p.x > canvas.width) {
      p.x = 0;
    }

    if (p.y < 0) {
      p.y = canvas.height;
    }

    if (p.y > canvas.height) {
      p.y = 0;
    }

  });


  /* Draw particle connections */

  for (
    let i = 0;
    i < particles.length;
    i++
  ) {

    for (
      let j = i + 1;
      j < particles.length;
      j++
    ) {

      const dx =
        particles[i].x -
        particles[j].x;

      const dy =
        particles[i].y -
        particles[j].y;

      const dist =
        Math.sqrt(
          dx * dx +
          dy * dy
        );


      if (dist < 120) {

        ctx.beginPath();

        ctx.moveTo(
          particles[i].x,
          particles[i].y
        );

        ctx.lineTo(
          particles[j].x,
          particles[j].y
        );

        ctx.strokeStyle =
          `rgba(
            201,
            168,
            76,
            ${0.08 * (1 - dist / 120)}
          )`;

        ctx.lineWidth = 0.5;

        ctx.stroke();
      }
    }
  }

  animFrame =
    requestAnimationFrame(drawParticles);
}


if (canvas) {

  resizeCanvas();

  initParticles();

  drawParticles();


  window.addEventListener(
    'resize',
    () => {
      resizeCanvas();
      initParticles();
    },
    { passive: true }
  );

}


/* ===== INTERSECTION OBSERVER — REVEAL ===== */

const revealObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add(
            'visible'
          );


          /* Animate skill bars */

          if (
            entry.target.classList.contains(
              'skill-category'
            )
          ) {

            entry.target
              .querySelectorAll(
                '.skill-fill'
              )
              .forEach(bar => {

                const width =
                  bar.dataset.width;

                setTimeout(() => {
                  bar.style.width =
                    width + '%';
                }, 100);

              });

          }

        }

      });

    },
    {
      threshold: 0.1,
      rootMargin:
        '0px 0px -60px 0px'
    }
  );


document
  .querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  )
  .forEach(el => {

    if (!el.closest('#hero')) {
      revealObserver.observe(el);
    }

  });


/* Observe skill categories */

document
  .querySelectorAll('.skill-category')
  .forEach(el => {
    revealObserver.observe(el);
  });


/* ===== PARALLAX HERO ===== */

window.addEventListener(
  'scroll',
  () => {

    const hero =
      document.getElementById('hero');

    if (!hero) return;

    const scrollY =
      window.scrollY;

    const heroGrid =
      hero.querySelector('.hero-grid');


    if (
      heroGrid &&
      scrollY < window.innerHeight
    ) {

      heroGrid.style.transform =
        `translateY(${scrollY * 0.25}px)`;

    }

  },
  { passive: true }
);


/* ==========================================
   CONTACT FORM VALIDATION & EMAIL SUBMISSION
   ========================================== */

const form =
  document.getElementById('contactForm');


function setError(id, msg) {

  const errorElement =
    document.getElementById(id + 'Error');

  const input =
    document.getElementById(id);


  if (errorElement) {
    errorElement.textContent = msg;
  }


  if (input) {
    input.classList.toggle(
      'error',
      !!msg
    );
  }

}


function clearErrors() {

  [
    'name',
    'email',
    'subject',
    'message'
  ].forEach(field => {

    setError(field, '');

  });

}


function validateForm() {

  let valid = true;

  clearErrors();


  const name =
    document
      .getElementById('name')
      .value
      .trim();


  const email =
    document
      .getElementById('email')
      .value
      .trim();


  const subject =
    document
      .getElementById('subject')
      .value
      .trim();


  const message =
    document
      .getElementById('message')
      .value
      .trim();


  /* Name validation */

  if (
    !name ||
    name.length < 2
  ) {

    setError(
      'name',
      'Please enter your full name (min 2 characters).'
    );

    valid = false;

  }


  /* Email validation */

  if (
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {

    setError(
      'email',
      'Please enter a valid email address.'
    );

    valid = false;

  }


  /* Subject validation */

  if (
    !subject ||
    subject.length < 3
  ) {

    setError(
      'subject',
      'Please enter a subject (min 3 characters).'
    );

    valid = false;

  }


  /* Message validation */

  if (
    !message ||
    message.length < 10
  ) {

    setError(
      'message',
      'Message must be at least 10 characters.'
    );

    valid = false;

  }


  return valid;

}


/* ===== FORM SUBMISSION ===== */

if (form) {

  form.addEventListener(
    'submit',
    async e => {

      e.preventDefault();


      if (!validateForm()) {
        return;
      }


      const btn =
        document.getElementById(
          'submitBtn'
        );


      const btnText =
        btn.querySelector(
          '.btn-text'
        );


      const btnSending =
        btn.querySelector(
          '.btn-sending'
        );


      const successMsg =
        document.getElementById(
          'formSuccess'
        );


      /* Disable button while sending */

      btn.disabled = true;

      if (btnText) {
        btnText.style.display =
          'none';
      }

      if (btnSending) {
        btnSending.style.display =
          'inline';
      }


      /* Create FormData */

      const formData =
        new FormData();


      formData.append(
        'name',
        document
          .getElementById('name')
          .value
          .trim()
      );


      formData.append(
        'email',
        document
          .getElementById('email')
          .value
          .trim()
      );


      formData.append(
        'subject',
        document
          .getElementById('subject')
          .value
          .trim()
      );


      formData.append(
        'message',
        document
          .getElementById('message')
          .value
          .trim()
      );


      /* FormSubmit settings */

      formData.append(
        '_subject',
        'New Portfolio Contact Message'
      );


      formData.append(
        '_template',
        'table'
      );


      formData.append(
        '_captcha',
        'false'
      );


      try {

        const response =
          await fetch(
            'https://formsubmit.co/ajax/raghuveer3129@gmail.com',
            {
              method: 'POST',

              headers: {
                Accept:
                  'application/json'
              },

              body: formData
            }
          );


        const result =
          await response.json();


        console.log(
          'FormSubmit response:',
          result
        );


        /* Success */

        if (response.ok) {

          successMsg.textContent =
            "✓ Message sent successfully! I'll get back to you soon.";


          successMsg.classList.add(
            'show'
          );


          form.reset();

          clearErrors();


          setTimeout(() => {

            successMsg.classList.remove(
              'show'
            );

          }, 5000);


        } else {

          console.error(
            'FormSubmit error:',
            result
          );

          throw new Error(
            'Failed to send message'
          );

        }


      } catch (error) {

        console.error(
          'Form submission error:',
          error
        );


        successMsg.textContent =
          '✗ Something went wrong. Please try again or contact me via email.';


        successMsg.classList.add(
          'show'
        );


        setTimeout(() => {

          successMsg.classList.remove(
            'show'
          );

        }, 5000);

      }


      finally {

        btn.disabled = false;


        if (btnText) {

          btnText.style.display =
            'inline';

        }


        if (btnSending) {

          btnSending.style.display =
            'none';

        }

      }

    }
  );


  /* ===== LIVE VALIDATION ===== */

  [
    'name',
    'email',
    'subject',
    'message'
  ].forEach(fieldId => {

    const el =
      document.getElementById(
        fieldId
      );


    if (!el) return;


    el.addEventListener(
      'blur',
      () => {

        const value =
          el.value.trim();


        /* Name */

        if (
          fieldId === 'name'
        ) {

          if (
            value &&
            value.length < 2
          ) {

            setError(
              'name',
              'Min 2 characters.'
            );

          } else {

            setError(
              'name',
              ''
            );

          }

        }


        /* Email */

        if (
          fieldId === 'email'
        ) {

          if (
            value &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ) {

            setError(
              'email',
              'Invalid email.'
            );

          } else {

            setError(
              'email',
              ''
            );

          }

        }


        /* Subject */

        if (
          fieldId === 'subject'
        ) {

          if (
            value &&
            value.length < 3
          ) {

            setError(
              'subject',
              'Min 3 characters.'
            );

          } else {

            setError(
              'subject',
              ''
            );

          }

        }


        /* Message */

        if (
          fieldId === 'message'
        ) {

          if (
            value &&
            value.length < 10
          ) {

            setError(
              'message',
              'Min 10 characters.'
            );

          } else {

            setError(
              'message',
              ''
            );

          }

        }

      }
    );

  });

}


/* ===== ACTIVE NAV LINK ON SCROLL ===== */

const sections =
  document.querySelectorAll(
    'section[id]'
  );


const navLinks =
  document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );


const sectionObserver =
  new IntersectionObserver(
    entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const id =
            entry.target.getAttribute(
              'id'
            );


          navLinks.forEach(link => {

            link.classList.toggle(
              'active-nav',

              link.getAttribute('href') ===
              '#' + id
            );

          });

        }

      });

    },
    {
      threshold: 0.4
    }
  );


sections.forEach(section => {

  sectionObserver.observe(section);

});


/* ===== CARD TILT EFFECT ===== */

document
  .querySelectorAll('.project-card')
  .forEach(card => {

    card.addEventListener(
      'mousemove',
      e => {

        const rect =
          card.getBoundingClientRect();


        const x =
          (e.clientX - rect.left) /
          rect.width -
          0.5;


        const y =
          (e.clientY - rect.top) /
          rect.height -
          0.5;


        card.style.transform =
          `translateY(-6px)
           rotateX(${-y * 5}deg)
           rotateY(${x * 5}deg)`;

      }
    );


    card.addEventListener(
      'mouseleave',
      () => {

        card.style.transform = '';

      }
    );

  });
