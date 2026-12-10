const form = document.getElementById('registrationForm');
    const formView = document.getElementById('formView');
    const successView = document.getElementById('successView');
    const dob = document.getElementById('dob');
    dob.max = new Date().toISOString().split('T')[0];

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = Object.fromEntries(new FormData(form).entries());
      document.getElementById('summaryName').textContent = data.fullName;
      document.getElementById('summaryCourse').textContent = data.course;
      document.getElementById('summaryEmail').textContent = data.email;
      document.getElementById('summaryPhone').textContent = data.phone;

      formView.style.display = 'none';
      successView.classList.add('visible');
      successView.setAttribute('aria-hidden', 'false');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.getElementById('anotherStudent').addEventListener('click', () => {
      form.reset();
      formView.style.display = 'block';
      successView.classList.remove('visible');
      successView.setAttribute('aria-hidden', 'true');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      document.getElementById('fullName').focus({ preventScroll: true });
    });
