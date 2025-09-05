   // Initialize map (pseudo-code for map integration)
        function initMap() {
            // This would be replaced with actual map initialization code
            // For example, using Google Maps API
            const mapElement = document.getElementById('map');
            mapElement.innerHTML = '<div style="height:100%; width:100%; background:#0C2340; display:flex; align-items:center; justify-content:center; color:white;"><div style="text-align:center;"><i class="fas fa-map-marker-alt" style="font-size:48px; color:#D4AF37;"></i><p style="margin-top:15px;">Map would be displayed here<br>with location of Trump Tower Jeddah</p></div></div>';
        }

        // Scroll to top functionality
        const scrollToTopBtn = document.querySelector('.scroll-to-top');
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('active');
            } else {
                scrollToTopBtn.classList.remove('active');
            }
        });
        
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Activate the coming soon modal after page load
        document.addEventListener('DOMContentLoaded', function() {
            setTimeout(function() {
                var myModal = new bootstrap.Modal(document.getElementById('comingSoonModal'));
                myModal.show();
            }, 2000);
            
            // Initialize map
            initMap();
        });