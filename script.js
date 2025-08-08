
        // Show surprise on button click
        function showLove() {
            const surprise = document.getElementById('surprise');
            surprise.classList.remove('hidden');
            setTimeout(() => {
                surprise.classList.add('hidden');
            }, 5000);
        }

        // Add floating hearts animation
        function createHeart() {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 3 + 2 + 's';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }

        // Create hearts periodically
        setInterval(createHeart, 3000);

        // Add some interactive elements
        document.addEventListener('DOMContentLoaded', function() {
            const photo = document.querySelector('.sister-photo');
            photo.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });
            photo.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        });
    

