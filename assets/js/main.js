// Toggle functionality for dog supporters section
function toggleDogs() {
    const dogImages = document.getElementById('dogImages');
    const toggleText = document.getElementById('toggleText');
    
    if (dogImages.style.display === 'none') {
        dogImages.style.display = 'flex';
        toggleText.textContent = 'Hide Supporters';
    } else {
        dogImages.style.display = 'none';
        toggleText.textContent = 'Show Supporters';
    }
}
