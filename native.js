// Toggle modal visibility
function toggleModal() {
  const modal = document.getElementById('modal');
  modal.classList.toggle('hidden');
}

// Close modal when clicking on the overlay
document.addEventListener('DOMContentLoaded', function() {
  const modalOverlay = document.querySelector('.modal-overlay');
  if (modalOverlay) {
    modalOverlay.addEventListener('click', function() {
      document.getElementById('modal').classList.add('hidden');
    });
  }
});