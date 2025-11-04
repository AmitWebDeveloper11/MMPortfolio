
  
        document.getElementById('menu-btn').addEventListener('click', function() {
            document.getElementById('mobile-menu').classList.toggle('open');
        });

  
        document.querySelectorAll('#mobile-menu a').forEach(link => {
            link.addEventListener('click', () => {
                document.getElementById('mobile-menu').classList.remove('open');
            });
        });

        function animateSkillBars() {
            document.querySelectorAll('.skill-bar').forEach(bar => {
                const width = bar.style.width;
                bar.style.width = '0';
                setTimeout(() => bar.style.width = width, 100);
            });
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const aboutSection = document.getElementById('about');
        if (aboutSection) observer.observe(aboutSection);

      
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            setTimeout(() => {
                alert("Thank you for your message! I'll get back to you soon.");
            }, 100);
            this.reset();
        });
  