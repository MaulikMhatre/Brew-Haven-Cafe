document.addEventListener('DOMContentLoaded', () => {
  const reservationForm = document.getElementById('reservationForm');
  const bookingCard = document.querySelector('.booking-card');

  if (reservationForm && bookingCard) {
    reservationForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const originalHTML = bookingCard.innerHTML;
      const fullName = document.getElementById('fullname').value;
      
      bookingCard.innerHTML = `
        <div style="text-align: center; padding: 30px 20px;">
          <div style="margin-bottom: 20px;">
            <img 
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=200&h=200" 
              alt="Freshly brewed coffee" 
              style="width: 80px; height: 80px; object-fit: cover; border-radius: 50%; box-shadow: 0 4px 10px rgba(0,0,0,0.1);"
            />
          </div>
          <h2 class="form-main-title" style="color: #2b1d12; margin-bottom: 10px;">Table Reserved!</h2>
          <p class="form-subtitle" style="margin-bottom: 25px;">
            Thank you, <strong>${fullName}</strong>. Your sanctuary at Brew Haven Café is locked in!
          </p>
          <p class="form-subtitle" style="font-size: 0.9em; opacity: 0.8;">
            A confirmation details breakdown has been sent to your email.
          </p>
        </div>
      `;

      setTimeout(() => {
        bookingCard.innerHTML = originalHTML;
        const newForm = document.getElementById('reservationForm');
        if (newForm) {
          newForm.reset();
        }
      }, 5000);
    });
  }
});