function openModal(modalId) {
    const modal = document.getElementById(modalId);
    
    // Set display to flex to make it visible in the DOM
    modal.style.display = 'flex';
    
    // Force a reflow so the transition works
    modal.offsetHeight;
    
    // Add active class to trigger the CSS transition (opacity and transform)
    modal.classList.add('active');
    
    // Prevent background scrolling
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    
    // Remove active class to trigger reverse transition
    modal.classList.remove('active');
    
    // Wait for transition to finish before hiding from DOM
    setTimeout(() => {
        modal.style.display = 'none';
    }, 300); // Matches the 0.3s in CSS transition
    
    // Restore background scrolling
    document.body.style.overflow = 'auto';
}

// Close modal when clicking on the overlay (outside the modal content)
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('active');
        
        setTimeout(() => {
            event.target.style.display = 'none';
        }, 300);
        
        document.body.style.overflow = 'auto';
    }
}

// Add event listener for escape key to close modals
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const activeModals = document.querySelectorAll('.modal.active');
        activeModals.forEach(modal => {
            closeModal(modal.id);
        });
    }
});
