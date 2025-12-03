// Detail Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Gallery thumbnail click
    const thumbnails = document.querySelectorAll('.gallery-thumbs img');
    const mainImage = document.querySelector('.gallery-main img');
    
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', function() {
            const src = this.getAttribute('src');
            mainImage.setAttribute('src', src);
            
            // Add active class
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Star rating
    const stars = document.querySelectorAll('.star-rating i');
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.getAttribute('data-rating');
            
            // Reset all stars
            stars.forEach(s => {
                s.classList.remove('fas');
                s.classList.add('far');
            });
            
            // Fill stars up to clicked rating
            for (let i = 0; i < rating; i++) {
                stars[i].classList.remove('far');
                stars[i].classList.add('fas');
            }
            
            // Show rating value
            document.querySelector('.rating-value')?.remove();
            
            const ratingValue = document.createElement('span');
            ratingValue.className = 'rating-value';
            ratingValue.textContent = ` ${rating}/5`;
            ratingValue.style.cssText = `
                color: var(--primary);
                font-weight: 600;
                margin-left: 10px;
            `;
            
            this.parentNode.appendChild(ratingValue);
        });
        
        // Hover effect
        star.addEventListener('mouseenter', function() {
            const rating = this.getAttribute('data-rating');
            
            stars.forEach((s, index) => {
                if (index < rating) {
                    s.style.transform = 'scale(1.2)';
                }
            });
        });
        
        star.addEventListener('mouseleave', function() {
            stars.forEach(s => {
                s.style.transform = 'scale(1)';
            });
        });
    });
    
    // Book ticket button
    const bookBtn = document.querySelector('.btn-book');
    if (bookBtn) {
        bookBtn.addEventListener('click', function() {
            const wisataName = document.querySelector('.detail-title').textContent;
            const ticketPrice = document.querySelector('.ticket-price').textContent;
            
            showBookingModal(wisataName, ticketPrice);
        });
    }
    
    // Submit review
    const reviewBtn = document.querySelector('.add-review .btn-primary');
    if (reviewBtn) {
        reviewBtn.addEventListener('click', function() {
            const reviewText = document.querySelector('.add-review textarea').value;
            const rating = document.querySelectorAll('.star-rating .fas').length;
            
            if (!reviewText.trim()) {
                showMessage('Silakan tulis ulasan terlebih dahulu', 'error');
                return;
            }
            
            if (rating === 0) {
                showMessage('Silakan beri rating', 'error');
                return;
            }
            
            // Simulate API call
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
            this.disabled = true;
            
            setTimeout(() => {
                showMessage('Ulasan berhasil dikirim!', 'success');
                document.querySelector('.add-review textarea').value = '';
                
                // Reset stars
                stars.forEach(s => {
                    s.classList.remove('fas');
                    s.classList.add('far');
                });
                
                // Reset button
                this.innerHTML = 'Kirim Ulasan';
                this.disabled = false;
            }, 1500);
        });
    }
    
    // Share functionality
    const shareBtn = document.createElement('button');
    shareBtn.className = 'btn-secondary';
    shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> Bagikan';
    shareBtn.style.cssText = `
        margin-top: 20px;
        width: 100%;
    `;
    
    const sidebar = document.querySelector('.detail-sidebar');
    if (sidebar) {
        sidebar.appendChild(shareBtn);
        
        shareBtn.addEventListener('click', function() {
            const url = window.location.href;
            const title = document.querySelector('.detail-title').textContent;
            
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: `Lihat ${title} di SemarangSpot`,
                    url: url
                });
            } else {
                navigator.clipboard.writeText(url)
                    .then(() => showMessage('Link berhasil disalin!', 'success'))
                    .catch(() => showMessage('Gagal menyalin link', 'error'));
            }
        });
    }
    
    // Helper functions
    function showBookingModal(wisataName, price) {
        const modal = document.createElement('div');
        modal.className = 'booking-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3><i class="fas fa-ticket-alt"></i> Pesan Tiket ${wisataName}</h3>
                    <button class="close-modal">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="booking-form">
                        <div class="form-group">
                            <label>Tanggal Kunjungan</label>
                            <input type="date" id="visitDate">
                        </div>
                        <div class="form-group">
                            <label>Jumlah Tiket</label>
                            <div class="quantity-selector">
                                <button class="qty-btn minus">-</button>
                                <input type="number" id="ticketQty" value="1" min="1" max="10">
                                <button class="qty-btn plus">+</button>
                            </div>
                        </div>
                        <div class="price-summary">
                            <div class="price-item">
                                <span>${wisataName} (x<span id="qtyDisplay">1</span>)</span>
                                <span id="totalPrice">${price}</span>
                            </div>
                            <div class="price-total">
                                <span>Total</span>
                                <span id="finalPrice">${price}</span>
                            </div>
                        </div>
                        <button class="btn-primary" id="confirmBooking">
                            <i class="fas fa-shopping-cart"></i> Konfirmasi Pemesanan
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 100);
        
        // Set minimum date to tomorrow
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const minDate = tomorrow.toISOString().split('T')[0];
        document.getElementById('visitDate').min = minDate;
        document.getElementById('visitDate').value = minDate;
        
        // Quantity controls
        const qtyInput = document.getElementById('ticketQty');
        const qtyDisplay = document.getElementById('qtyDisplay');
        const totalPrice = document.getElementById('totalPrice');
        const finalPrice = document.getElementById('finalPrice');
        
        function updatePrices() {
            const qty = parseInt(qtyInput.value);
            const priceNum = parseInt(price.replace(/\D/g, ''));
            const total = priceNum * qty;
            
            qtyDisplay.textContent = qty;
            totalPrice.textContent = `Rp ${total.toLocaleString('id-ID')}`;
            finalPrice.textContent = `Rp ${total.toLocaleString('id-ID')}`;
        }
        
        document.querySelector('.qty-btn.minus').addEventListener('click', function() {
            if (qtyInput.value > 1) {
                qtyInput.value = parseInt(qtyInput.value) - 1;
                updatePrices();
            }
        });
        
        document.querySelector('.qty-btn.plus').addEventListener('click', function() {
            if (qtyInput.value < 10) {
                qtyInput.value = parseInt(qtyInput.value) + 1;
                updatePrices();
            }
        });
        
        qtyInput.addEventListener('change', updatePrices);
        
        // Confirm booking
        document.getElementById('confirmBooking').addEventListener('click', function() {
            const visitDate = document.getElementById('visitDate').value;
            const qty = qtyInput.value;
            
            if (!visitDate) {
                showMessage('Pilih tanggal kunjungan', 'error');
                return;
            }
            
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
            this.disabled = true;
            
            setTimeout(() => {
                showMessage(`Tiket ${wisataName} berhasil dipesan!`, 'success');
                modal.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            }, 1500);
        });
        
        // Close modal
        modal.querySelector('.close-modal').addEventListener('click', function() {
            modal.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        });
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.opacity = '0';
                setTimeout(() => {
                    document.body.removeChild(modal);
                }, 300);
            }
        });
    }
    
    function showMessage(message, type = 'info') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `detail-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'error' ? '#FF4757' : 
                        type === 'success' ? '#2ED573' : 'var(--primary)'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 9999;
            transform: translateX(150%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.transform = 'translateX(0)';
        }, 100);
        
        setTimeout(() => {
            messageDiv.style.transform = 'translateX(150%)';
            setTimeout(() => {
                document.body.removeChild(messageDiv);
            }, 300);
        }, 3000);
    }
    
    // Add print button
    const printBtn = document.createElement('button');
    printBtn.className = 'btn-secondary';
    printBtn.innerHTML = '<i class="fas fa-print"></i> Cetak Halaman';
    printBtn.style.cssText = `
        margin-top: 20px;
        width: 100%;
    `;
    
    if (sidebar) {
        sidebar.insertBefore(printBtn, shareBtn);
        
        printBtn.addEventListener('click', function() {
            window.print();
        });
    }
});