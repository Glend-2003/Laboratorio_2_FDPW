  // Variables globales
        let currentSlideIndex = 0;
        let currentModalIndex = 0;
        let autoSlideInterval;
        
        // Imágenes de la galería
        const galleryImages = [
            {
                src: 'img/gato.png',
                alt: 'Lago sereno'
            },
            {
                src: 'img/pajaro.png',
                alt: 'Montañas majestuosas'
            },
            {
                src: 'img/gato.png',
                alt: 'Bosque encantado'
            },
            {
                src: 'img/pajaro.png',
                alt: 'Playa paradisíaca'
            },
            {
                src: 'img/gato.png',
                alt: 'Desierto dorado'
            },
            {
                src: 'img/pajaro.png',
                alt: 'Picos nevados'
            },
            {
                src: 'img/gato.png',
                alt: 'Valle verde'
            },
            {
                src: 'img/pajaro.png',
                alt: 'Cañón profundo'
            }
        ];
        
        // Funciones del Slider Principal
        function changeSlide(direction) {
            const slides = $('.slide');
            const indicators = $('.indicator');
            
            slides.eq(currentSlideIndex).removeClass('active');
            indicators.eq(currentSlideIndex).removeClass('active');
            
            currentSlideIndex += direction;
            if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
            if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
            
            slides.eq(currentSlideIndex).addClass('active');
            indicators.eq(currentSlideIndex).addClass('active');
        }
        
        // Función para ir a una diapositiva específica
        function currentSlide(index) {
            const slides = $('.slide');
            const indicators = $('.indicator');
            
            slides.eq(currentSlideIndex).removeClass('active');
            indicators.eq(currentSlideIndex).removeClass('active');
            
            currentSlideIndex = index - 1;
            
            slides.eq(currentSlideIndex).addClass('active');
            indicators.eq(currentSlideIndex).addClass('active');
        }
        
        // Funciones para el slider automático
        function startAutoSlide() {
            autoSlideInterval = setInterval(() => {
                changeSlide(1);
            }, 5000);
        }
        // Detener el slider automático
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        // Funciones del Modal Gallery
        function openModal(index) {
            currentModalIndex = index;
            const modal = $('#galleryModal');
            const modalImage = $('#modalImage');
            const currentCounter = $('#currentImageIndex');
            
            modalImage.attr('src', galleryImages[index].src);
            modalImage.attr('alt', galleryImages[index].alt);
            currentCounter.text(index + 1);
            
            modal.addClass('active');
            $('body').css('overflow', 'hidden');
        }
        
        function closeModal() {
            $('#galleryModal').removeClass('active');
            $('body').css('overflow', 'auto');
        }
        
        // Cambiar imagen en el modal
        function changeModalImage(direction) {
            currentModalIndex += direction;
            
            if (currentModalIndex >= galleryImages.length) currentModalIndex = 0;
            if (currentModalIndex < 0) currentModalIndex = galleryImages.length - 1;
            
            const modalImage = $('#modalImage');
            const currentCounter = $('#currentImageIndex');
            
            modalImage.attr('src', galleryImages[currentModalIndex].src);
            modalImage.attr('alt', galleryImages[currentModalIndex].alt);
            currentCounter.text(currentModalIndex + 1);
        }
        
        // Eventos jQuery
        $(document).ready(function() {
            startAutoSlide();
            
            // Pausar slider al pasar el mouse
            $('.main-slider').hover(
                function() { stopAutoSlide(); },
                function() { startAutoSlide(); }
            );
            
            $(document).keyup(function(e) {
                if (e.key === 'Escape') {
                    closeModal();
                }
            });
            
            $(document).keyup(function(e) {
                if ($('#galleryModal').hasClass('active')) {
                    if (e.key === 'ArrowLeft') {
                        changeModalImage(-1);
                    } else if (e.key === 'ArrowRight') {
                        changeModalImage(1);
                    }
                }
            });
            
            $('#galleryModal').click(function(e) {
                if (e.target === this) {
                    closeModal();
                }
            });
            
            $('.sponsors-track').hover(
                function() { $(this).css('animation-play-state', 'paused'); },
                function() { $(this).css('animation-play-state', 'running'); }
            );
            

            $('.gallery-item').hover(
                function() {
                    $(this).find('img').css('transform', 'scale(1.1)');
                },
                function() {
                    $(this).find('img').css('transform', 'scale(1)');
                }
            );
        });
        
        // Función para hacer el carrousel responsive
        function adjustCarousel() {
            const screenWidth = $(window).width();
            const track = $('.sponsors-track');
            
            if (screenWidth < 768) {
                track.css('animation-duration', '15s');
            } else {
                track.css('animation-duration', '20s');
            }
        }
        
        // Ajustar carrousel en resize
        $(window).resize(adjustCarousel);
        
        // Inicializar
        adjustCarousel();