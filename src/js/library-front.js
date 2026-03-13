const inner = document.querySelector('.inner')
let rotation = 0
let isPaused = false

// Doimiy aylanish funksiyasi
function animate() {
	if (!isPaused) {
		rotation += 0.5 // Aylanish tezligi
		inner.style.setProperty('--current-deg', rotation)
	}
	requestAnimationFrame(animate)
}

// Sichqoncha borganda
inner.addEventListener('mouseenter', () => {
	isPaused = true
	// To'xtash paytida ozgina inersiya qo'shish (ixtiyoriy)
	inner.style.transition = 'transform 0.8s ease-out'
})

// Sichqoncha ketganda
inner.addEventListener('mouseleave', () => {
	isPaused = false
	inner.style.transition = 'transform 0.1s linear' // Davom etganda tezroq ulanishi uchun
})

animate()
