// Küçük etkileşimler: butona tıklanınca events bölümüne kaydır
document.addEventListener('DOMContentLoaded', function(){
	try{
		document.documentElement.style.scrollBehavior = 'smooth';
		var btn = document.getElementById('viewEvents');
		var target = document.getElementById('events');
		if(btn && target){
			btn.addEventListener('click', function(e){
				e.preventDefault();
				btn.setAttribute('aria-pressed','true');
				// hafif animasyon
				btn.classList.add('clicked');
				setTimeout(function(){ btn.classList.remove('clicked'); }, 350);
				target.scrollIntoView({behavior:'smooth', block:'start'});
			});
			btn.addEventListener('keydown', function(e){
				if(e.key === 'Enter' || e.key === ' '){
					e.preventDefault();
					btn.click();
				}
			});
		}
	}catch(err){console.warn(err)}
});

// Modal açma/kapama
document.addEventListener('DOMContentLoaded', function(){
	/* Side panel: toggle, close, and active-link persistence */
	const sideMenuBtn = document.getElementById('sideMenuBtn');
	const sidePanel = document.getElementById('sidePanel');
	const sideBackdrop = document.getElementById('sidePanelBackdrop');
	const sideClose = document.getElementById('sidePanelClose');
	const sideLinks = document.querySelectorAll('.side-panel-list a[data-key]');
	const pageLinks = document.querySelectorAll('.side-panel-nav-list a');

	function openPanel(){
		if(!sidePanel || !sideBackdrop) return;
		sidePanel.classList.add('active');
		sidePanel.setAttribute('aria-hidden','false');
		sideBackdrop.classList.add('active');
		sideBackdrop.setAttribute('aria-hidden','false');
		document.body.style.overflow = 'hidden';
		if(sideMenuBtn) sideMenuBtn.classList.add('active');
	}
	function closePanel(){
		if(!sidePanel || !sideBackdrop) return;
		sidePanel.classList.remove('active');
		sidePanel.setAttribute('aria-hidden','true');
		sideBackdrop.classList.remove('active');
		sideBackdrop.setAttribute('aria-hidden','true');
		document.body.style.overflow = '';
		if(sideMenuBtn) sideMenuBtn.classList.remove('active');
	}

	if(sideMenuBtn) sideMenuBtn.addEventListener('click', openPanel);
	if(sideBackdrop) sideBackdrop.addEventListener('click', closePanel);
	if(sideClose) sideClose.addEventListener('click', closePanel);

	function highlightPageLink(targetHref){
		if(!pageLinks.length) return;
		const normalizedTarget = (targetHref || window.location.pathname.split('/').pop() || 'index.html').replace(/^\//,'') || 'index.html';
		pageLinks.forEach(link=>{
			const href = (link.getAttribute('href') || '').replace(/^\//,'');
			if(href === normalizedTarget){
				link.classList.add('active');
			}else{
				link.classList.remove('active');
			}
		});
	}
	highlightPageLink();

	pageLinks.forEach(link=>{
		link.addEventListener('click', function(){
			const href = link.getAttribute('href');
			try{ localStorage.setItem('kuantum_active_nav', href); }catch(e){}
			highlightPageLink(href);
			closePanel();
		});
	});

	// Link click: set active (persist) and navigate for category links
	sideLinks.forEach(link=>{
		link.addEventListener('click', function(e){
			e.preventDefault();
			sideLinks.forEach(l=>l.classList.remove('active'));
			link.classList.add('active');
			const key = link.dataset.key || link.getAttribute('href');
			try{ localStorage.setItem('kuantum_side_active', key); }catch(e){}
			closePanel();
			// navigate after a short delay so panel close animates
			setTimeout(()=>{ window.location.href = link.getAttribute('href'); }, 160);
		});
	});

	// On load: restore saved active item or use current location
	try{
		const saved = localStorage.getItem('kuantum_side_active');
		if(saved){
			const found = Array.from(sideLinks).find(a=> (a.dataset.key===saved) || (a.getAttribute('href')===saved));
			if(found) found.classList.add('active');
		} else {
			// set active based on current URL
			const path = window.location.pathname + window.location.hash;
			sideLinks.forEach(a=>{
				const href = a.getAttribute('href');
				if(href && path.endsWith(href) || (window.location.hash && window.location.hash===('#'+a.dataset.key))){
					a.classList.add('active');
				}
			});
		}
	}catch(e){/* ignore storage errors */}

	try{
		var modal = document.getElementById('eventModal');
		var checkoutModal = document.getElementById('checkoutModal');
		if(!modal) return; // Modal yoksa işlem yapma

		var closeBtn = document.querySelector('.modal-close');
		var checkoutCloseBtn = document.querySelector('.checkout-close');

		if(closeBtn){
			closeBtn.addEventListener('click', function(){
				modal.classList.remove('active');
			});
		}

		if(checkoutCloseBtn && checkoutModal){
			checkoutCloseBtn.addEventListener('click', function(){
				checkoutModal.classList.remove('active');
			});
		}
		
		// Backdrop'a tıklanınca kapat
		modal.addEventListener('click', function(e){
			if(e.target === modal){
				modal.classList.remove('active');
			}
		});
		
		if(checkoutModal){
			checkoutModal.addEventListener('click', function(e){
				if(e.target === checkoutModal){
					checkoutModal.classList.remove('active');
				}
			});
		}
		
		// Payment modal close
		var paymentModal = document.getElementById('paymentModal');
		var paymentCloseBtn = document.querySelector('.payment-close');
		if(paymentCloseBtn){
			paymentCloseBtn.addEventListener('click', function(){
				paymentModal.classList.remove('active');
			});
		}
		if(paymentModal){
			paymentModal.addEventListener('click', function(e){
				if(e.target === paymentModal){
					paymentModal.classList.remove('active');
				}
			});
		}
		
		// Bilet Adedi input'u değişiminde toplam tutarı güncelle
		if(checkoutModal){
			var ticketInput = checkoutModal.querySelector('[name="bilet-adedi"]');
			if(ticketInput){
				ticketInput.addEventListener('input', function(){
					var price = parseFloat(checkoutModal.dataset.price) || 0;
					var quantity = parseInt(this.value) || 1;
					var total = price * quantity;
					var totalElement = checkoutModal.querySelector('.checkout-total-amount');
					if(totalElement) totalElement.innerText = total + ' TL';
					
					// Payment modal'daki tutarı da güncelle
					if(paymentModal){
						var paymentTotal = paymentModal.querySelector('.payment-summary-total-amount');
						if(paymentTotal) paymentTotal.innerText = total + ' TL';
					}
				});
			}
		}
		
		// Kart detay butonları — event delegation ile daha güvenli kurulum
		document.addEventListener('click', function(e){
			var btn = e.target.closest && e.target.closest('.card-cta');
			if(!btn) return;
			e.preventDefault();
			try{
				var card = btn.closest('.card');
				if(!card) return;

				var titleEl = card.querySelector('.card-title');
				var title = titleEl ? titleEl.innerText : 'Etkinlik';
				var mediaEl = card.querySelector('.card-media');
				var mediaUrl = mediaEl ? mediaEl.style.backgroundImage : '';
				mediaUrl = mediaUrl.replace(/^url\(["']?/, '').replace(/["']?\)$/, '');

				var meta = card.querySelector('.meta');
				var tarih = '';
				var lokasyon = '';
				if(meta){
					if(meta.children[0]) tarih = meta.children[0].innerText.replace('📅 ', '');
					if(meta.children[1]) lokasyon = meta.children[1].innerText.replace('📍 ', '');
				}
				var priceEl = card.querySelector('.price');
				var price = priceEl ? priceEl.innerText : '';
				
				// Ürün ID'sini al
				var productId = card.dataset.productId || '1';

				// Modal'ı doldur
				var modalTitle = modal.querySelector('.modal-title');
				var modalImage = modal.querySelector('.modal-image');
				var modalTarih = modal.querySelector('[data-field="tarih"]');
				var modalLokasyon = modal.querySelector('[data-field="lokasyon"]');
				var modalFiyat = modal.querySelector('.modal-price');

				if(modalTitle) modalTitle.innerText = title;
				if(modalImage) modalImage.style.backgroundImage = 'url(' + mediaUrl + ')';
				if(modalTarih) modalTarih.innerText = tarih;
				if(modalLokasyon) modalLokasyon.innerText = lokasyon;
				if(modalFiyat) modalFiyat.innerText = 'Hemen Satın Al - ' + price;

				if(checkoutModal){
					checkoutModal.dataset.price = (price || '0').replace(/[^\d]/g, '') || '0';
					checkoutModal.dataset.title = title;
					checkoutModal.dataset.productId = productId;
				}

				console.log('Opening modal for', title, 'Product ID:', productId);
				modal.classList.add('active');
			}catch(err){console.error('Detail button handler error:', err)}
		});
		
		// Satın Al (checkout) butonu
		var buyBtn = modal.querySelector('.modal-buy-btn');
		if(buyBtn){
			buyBtn.addEventListener('click', function(){
				modal.classList.remove('active');
				if(checkoutModal) checkoutModal.classList.add('active');
			});
		}
		
		// Ödemeye Geç butonu -> checkout modal'dan payment modal'a geç
		var submitCheckoutBtn = checkoutModal.querySelector('.checkout-btn-submit');
		if(submitCheckoutBtn){
			submitCheckoutBtn.addEventListener('click', function(){
				// Checkout modal'dan bilgileri al ve payment modal'a kaydet
				try{
					var adSoyadEl = document.getElementById('ad-soyad');
					var emailEl = document.getElementById('email');
					var telefonEl = document.getElementById('telefon');
					var biletAdediEl = document.getElementById('bilet-adedi');
					
					var adSoyad = adSoyadEl ? adSoyadEl.value.trim() : '';
					var email = emailEl ? emailEl.value.trim() : '';
					var telefon = telefonEl ? telefonEl.value.trim() : '';
					var biletAdedi = biletAdediEl ? parseInt(biletAdediEl.value, 10) || 1 : 1;
					
					// Validasyon - checkout aşamasında kontrol et
					if(!adSoyad || !email || !telefon){
						alert('Lütfen tüm bilgileri eksiksiz doldurun!');
						return;
					}
					
					// Bilgileri payment modal'a data attribute olarak kaydet
					if(paymentModal){
						paymentModal.dataset.buyerName = adSoyad;
						paymentModal.dataset.buyerEmail = email;
						paymentModal.dataset.buyerPhone = telefon;
						paymentModal.dataset.biletAdedi = biletAdedi;
					}
					
					// Checkout modal'ı gizle ama DOM'da tut (bilgileri alabilmek için)
					checkoutModal.classList.remove('active');
					if(paymentModal) paymentModal.classList.add('active');
				}catch(err){console.error('Checkout -> payment error', err)}
			});
		}

		// Payment modal actions (taslak)
		var paymentCancel = document.querySelector('.payment-btn-cancel');
		var paymentPay = document.querySelector('.payment-btn-pay');
		if(paymentCancel){
			paymentCancel.addEventListener('click', function(){
				if(paymentModal) paymentModal.classList.remove('active');
			});
		}
		if(paymentPay){
			paymentPay.addEventListener('click', async function(){
				// Ödeme işlemi: checkout modal'dan bilgileri al ve satın alma yap
				try{
					var title = checkoutModal.dataset.title || 'Etkinlik Bileti';
					var price = checkoutModal.dataset.price || '0';
					var productId = checkoutModal.dataset.productId || '1';
					
					// Önce payment modal'dan bilgileri al (checkout'tan aktarılan)
					var buyerName = paymentModal.dataset.buyerName || '';
					var buyerEmail = paymentModal.dataset.buyerEmail || '';
					var buyerPhone = paymentModal.dataset.buyerPhone || '';
					var quantity = parseInt(paymentModal.dataset.biletAdedi || '1', 10) || 1;
					
					// Eğer payment modal'da yoksa, checkout modal'dan direkt al (fallback)
					if(!buyerName || !buyerEmail || !buyerPhone){
						var adSoyadEl = document.getElementById('ad-soyad');
						var emailEl = document.getElementById('email');
						var telefonEl = document.getElementById('telefon');
						var quantityEl = document.getElementById('bilet-adedi');
						
						buyerName = adSoyadEl ? adSoyadEl.value.trim() : '';
						buyerEmail = emailEl ? emailEl.value.trim() : '';
						buyerPhone = telefonEl ? telefonEl.value.trim() : '';
						quantity = quantityEl ? parseInt(quantityEl.value, 10) || 1 : 1;
					}

					// Validasyon
					if(!buyerName || !buyerEmail || !buyerPhone){
						alert('Lütfen tüm bilgileri eksiksiz doldurun!');
						return;
					}

					paymentPay.disabled = true; 
					paymentPay.innerText = 'İşleniyor...';

					// Backend URL'ini belirle (localhost:3000 veya mevcut origin)
					var baseUrl = window.location.origin;
					if(baseUrl === 'null' || baseUrl.startsWith('file://')){
						// Dosya direkt açıldıysa localhost kullan
						baseUrl = 'http://localhost:3000';
					}
					
					// Önce Iyzico initialize (eğer konfigüre edilmişse)
					var useIyzico = false;
					try{
						var iyzicoResp = await fetch(baseUrl + '/api/iyzico/initialize', {
							method: 'POST',
							headers: {'Content-Type':'application/json'},
							body: JSON.stringify({ 
								title: title, 
								amount: price, 
								quantity: quantity, 
								name: buyerName, 
								email: buyerEmail, 
								phone: buyerPhone,
								productId: productId
							})
						});
						
						if(iyzicoResp.ok){
							var iyzicoData = await iyzicoResp.json();
							
							if(iyzicoData.checkoutFormContent && !iyzicoData.checkoutFormContent.includes('Mock Ödeme')){
								// Gerçek Iyzico kullan
								useIyzico = true;
								var w = window.open('', '_blank');
								w.document.open();
								w.document.write(iyzicoData.checkoutFormContent);
								w.document.close();
								paymentPay.disabled = false;
								paymentPay.innerText = 'Ödemeyi Tamamla';
								return;
							}
						}
					}catch(iyzicoErr){
						console.warn('Iyzico başlatılamadı, direkt satın alma yapılacak:', iyzicoErr);
					}

					// Mock ödeme veya Iyzico yoksa direkt satın alma yap
					console.log('Direkt satın alma yapılıyor...', {productId, quantity, buyer: {name: buyerName, email: buyerEmail, phone: buyerPhone}});
					
					var purchaseResp = await fetch(baseUrl + '/api/purchase', {
						method: 'POST',
						headers: {'Content-Type':'application/json'},
						body: JSON.stringify({
							productId: parseInt(productId),
							quantity: quantity,
							buyer: {
								name: buyerName,
								email: buyerEmail,
								phone: buyerPhone
							}
						})
					});
					
					if(!purchaseResp.ok){
						var errorText = await purchaseResp.text();
						try{
							var errorData = JSON.parse(errorText);
							throw new Error(errorData.error || 'Sunucu hatası');
						}catch(e){
							throw new Error('Sunucuya bağlanılamadı. Backend sunucusu çalışıyor mu? (node server.js)');
						}
					}
					
					var purchaseData = await purchaseResp.json();
					
					if(purchaseData.success){
						// Başarılı - modal'ları kapat ve başarı mesajı göster
						if(paymentModal) paymentModal.classList.remove('active');
						if(checkoutModal) checkoutModal.classList.remove('active');
						if(modal) modal.classList.remove('active');
						
						// Başarı mesajı göster
						var successMsg = `
							<div style="position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;padding:40px;border-radius:16px;box-shadow:0 20px 60px rgba(0,0,0,0.3);z-index:10000;max-width:500px;text-align:center">
								<div style="font-size:48px;margin-bottom:16px">✅</div>
								<h2 style="margin:0 0 16px;color:#2d5f2d">Satın Alma Başarılı!</h2>
								<div style="text-align:left;margin:20px 0;padding:20px;background:#f7f8fa;border-radius:8px">
									<p style="margin:8px 0"><strong>Müşteri:</strong> ${purchaseData.musteri.isim || purchaseData.musteri.name} ${purchaseData.musteri.soyisim || ''}</p>
									<p style="margin:8px 0"><strong>Ürün:</strong> ${purchaseData.urun.baslik}</p>
									<p style="margin:8px 0"><strong>Miktar:</strong> ${purchaseData.urun.miktar} adet</p>
									<p style="margin:8px 0"><strong>Toplam:</strong> ${purchaseData.urun.toplamFiyat.toFixed(2)} TL</p>
									<p style="margin:8px 0"><strong>Kalan Stok:</strong> ${purchaseData.urun.kalanStok} adet</p>
									<p style="margin:8px 0"><strong>Sipariş No:</strong> #${purchaseData.siparisId}</p>
								</div>
								<button onclick="this.parentElement.remove();window.location.href='events.html'" 
									style="background:var(--yellow, #f2b400);color:#000;border:none;padding:12px 32px;border-radius:8px;font-weight:700;cursor:pointer;margin-top:16px">
									Etkinliklere Dön
								</button>
							</div>
						`;
						document.body.insertAdjacentHTML('beforeend', successMsg);
					} else {
						alert('Satın alma başarısız: ' + (purchaseData.error || 'Bilinmeyen hata'));
						paymentPay.disabled = false;
						paymentPay.innerText = 'Ödemeyi Tamamla';
					}
				}catch(err){
					console.error('Payment flow error:', err);
					alert('Ödeme işlemi sırasında bir hata oluştu: ' + err.message);
					paymentPay.disabled = false;
					paymentPay.innerText = 'Ödemeyi Tamamla';
				}
			});
		}

		// Kart numarası otomatik formatlama: 4'lü gruplar (ör. 1234 5678 9012 3456)
		try{
			var cardNumberInputs = document.querySelectorAll('.payment-input[placeholder*="1234"]');
			if(cardNumberInputs && cardNumberInputs.length){
				cardNumberInputs.forEach(function(input){
					input.addEventListener('input', function(e){
						var start = this.selectionStart;
						var raw = this.value.replace(/\D/g,'').slice(0,16); // sadece rakam, max16
						var parts = raw.match(/.{1,4}/g);
						var formatted = parts ? parts.join(' ') : raw;
						this.value = formatted;
						// caret'ı sona taşı (basit ama etkili)
						this.selectionStart = this.selectionEnd = this.value.length;
					});
				});
			}
		}catch(err){console.warn('Card format attach error', err)}

		// Expiry (MM / YY) otomatik geçişi ve doğrulama
		try{
			var monthInput = document.querySelector('.payment-input.payment-input-small[placeholder="MM"]');
			var yearInput = document.querySelector('.payment-input.payment-input-small[placeholder="YY"]');
			if(monthInput){
				monthInput.addEventListener('input', function(e){
					var v = this.value.replace(/\D/g,'').slice(0,2);
					if(v.length === 1 && v > '1'){
						// tek haneli girildiğinde ve 2-9 arasıysa başına 0 ekle (ör 9 -> 09)
						v = '0' + v;
					}
					if(v.length === 2){
						var n = parseInt(v,10);
						if(n < 1) v = '01';
						if(n > 12) v = '12';
					}
					this.value = v;
					// update hidden cc-exp if present
					var hidden = document.querySelector('.cc-exp-hidden');
					if(hidden){
						var yy = yearInput ? (yearInput.value || '') : '';
						hidden.value = v + (yy ? ('/' + yy) : '');
					}
					if(v.length === 2 && yearInput) yearInput.focus();
				});
			}
			if(yearInput){
				yearInput.addEventListener('input', function(e){
					var v = this.value.replace(/\D/g,'').slice(0,2);
					this.value = v;
					// update hidden cc-exp if present
					var hidden = document.querySelector('.cc-exp-hidden');
					if(hidden){
						var mm = monthInput ? (monthInput.value || '') : '';
						hidden.value = (mm ? mm : '') + (v ? ('/' + v) : '');
					}
					if(v.length === 2) this.blur();
				});
			}
		}catch(err){console.warn('Expiry format attach error', err)}

		// CVV: sadece rakam, maxlength 3
		try{
			var cvvInput = document.querySelector('.payment-input-cvv');
			if(cvvInput){
				cvvInput.setAttribute('maxlength','3');
				cvvInput.addEventListener('input', function(){
					this.value = this.value.replace(/\D/g,'').slice(0,3);
				});
			}
		}catch(err){console.warn('CVV attach error', err)}
	}catch(err){console.warn('Modal error:', err)}
});

// Nav aktifliğini URL veya önceki seçime göre ayarla, tıklamada kaydet
document.addEventListener('DOMContentLoaded', function(){
	try{
		var navItems = document.querySelectorAll('.main-nav .nav-item, .side-panel-nav-list a');
		if(navItems && navItems.length){
			function setActiveFromHref(href){
				navItems.forEach(function(i){ i.classList.remove('active'); });
				var current = href || window.location.href;
				var matched = false;
				navItems.forEach(function(i){
					var link = i.getAttribute('href');
					if(!link) return;
					// normalize: if current contains the link filename
					if(current.indexOf(link) !== -1){
						i.classList.add('active'); matched = true;
					} else {
						// Eğer link sadece dosya ismi verildiyse, current'in son parçasıyla karşılaştır
						try{
							var currentFile = window.location.href.split('/').pop();
							if(currentFile && currentFile.indexOf(link) !== -1){
								i.classList.add('active'); matched = true;
							}
						}catch(e){}
					}
				});

				// Fallback: basit, sağlam toggle (eğer ana panel kodu bir nedenle çalışmadıysa)
				document.addEventListener('DOMContentLoaded', function(){
					try{
						var btn = document.getElementById('sideMenuBtn');
						var panel = document.getElementById('sidePanel');
						var backdrop = document.getElementById('sidePanelBackdrop');
						var closeBtn = document.getElementById('sidePanelClose');
						if(!btn) return;
						btn.addEventListener('click', function(e){
							e.preventDefault();
							if(!panel || !backdrop) return;
							var isOpen = panel.classList.contains('active');
							if(isOpen){
								panel.classList.remove('active'); backdrop.classList.remove('active'); btn.classList.remove('active'); document.body.style.overflow = '';
							} else {
								panel.classList.add('active'); backdrop.classList.add('active'); btn.classList.add('active'); document.body.style.overflow = 'hidden';
							}
						});
						if(backdrop) backdrop.addEventListener('click', function(){ panel.classList.remove('active'); backdrop.classList.remove('active'); if(btn) btn.classList.remove('active'); document.body.style.overflow = ''; });
						if(closeBtn) closeBtn.addEventListener('click', function(){ panel.classList.remove('active'); backdrop.classList.remove('active'); if(btn) btn.classList.remove('active'); document.body.style.overflow = ''; });
					}catch(err){console.warn('Side panel fallback init error', err)}
				});
				if(!matched){
					// fallback: mark first nav-item (ana sayfa) active
					var first = navItems[0]; if(first) first.classList.add('active');
				}
				return matched;
			}

			// öncelikle URL'e göre ayarla; eğer URL ile eşleşme yoksa son kaydı kullan
			try{
				var matchedNow = setActiveFromHref(window.location.href);
				if(!matchedNow){
					var saved = localStorage.getItem('kuantum_active_nav');
					if(saved){
						// eskiden '#apply' olarak kaydedilmiş olabilir -> basvuru.html olarak eşleyelim
						if(saved === '#apply') saved = 'basvuru.html';
						setActiveFromHref(saved);
					}
				}
			}catch(e){ setActiveFromHref(); }

			navItems.forEach(function(item){
				item.addEventListener('click', function(){
					var href = item.getAttribute('href') || window.location.href;
					try{ localStorage.setItem('kuantum_active_nav', href); }catch(e){}
					// set active immediately for SPA-like feel (page may navigate)
					navItems.forEach(function(i){ i.classList.remove('active'); });
					item.classList.add('active');
				});
			});
		}
	}catch(e){console.warn(e)}
});

// Aggressive poller: eğer önceki handler'lar bir şekilde bağlanmadıysa
// buton/panel öğeleri DOM'a eklenir eklenmez güvenli bir toggle bağlar.
(function(){
	var tries = 0;
	var maxTries = 240; // ~12s
	var iv = setInterval(function(){
		tries++;
		var btn = document.getElementById('sideMenuBtn');
		var panel = document.getElementById('sidePanel');
		var backdrop = document.getElementById('sidePanelBackdrop');
		if(btn && panel && backdrop){
			// birden fazla eklenmesin
			if(btn._kuantum_attached) { clearInterval(iv); return; }
			btn._kuantum_attached = true;
			function open(){ panel.classList.add('active'); backdrop.classList.add('active'); btn.classList.add('active'); document.body.style.overflow = 'hidden'; }
			function close(){ panel.classList.remove('active'); backdrop.classList.remove('active'); btn.classList.remove('active'); document.body.style.overflow = ''; }
			function toggle(e){ if(e && e.preventDefault) e.preventDefault(); if(panel.classList.contains('active')) close(); else open(); }

			btn.addEventListener('click', toggle);
			btn.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(e); } });
			backdrop.addEventListener('click', close);
			var closeBtn = document.getElementById('sidePanelClose');
			if(closeBtn) closeBtn.addEventListener('click', close);

			clearInterval(iv);
			return;
		}
		if(tries >= maxTries) clearInterval(iv);
	}, 50);
})();

// Etkinlikler sayfası: Filtreleme işlevselliği
document.addEventListener('DOMContentLoaded', function(){
  try{
    // Filtreleme düğmelerini bul
    var filterButtons = document.querySelectorAll('.filters .btn');
    var cards = document.querySelectorAll('.cards .card');
    
    if(!filterButtons.length || !cards.length) return; // Filtreleme öğeleri yoksa çık
    
    // Her filtreleme düğmesine tıkla dinleyicisi ekle
    filterButtons.forEach(function(btn){
      btn.addEventListener('click', function(){
        // İlk olarak tüm düğmelerden 'active-filter' sınıfını kaldır
        filterButtons.forEach(function(b){ b.classList.remove('active-filter'); });
        
        // Tıklanan düğmeye 'active-filter' sınıfını ekle
        btn.classList.add('active-filter');
        
        // Düğmenin metnini al (kategori adı)
        var filterText = btn.innerText.trim();
        
        // Kartları filtrele
        cards.forEach(function(card){
          var categoryEl = card.querySelector('.category');
          var categoryName = categoryEl ? categoryEl.innerText.trim() : '';
          
          // Eğer "Tümü" seçildiyse tüm kartları göster
          if(filterText === 'Tümü'){
            card.style.display = '';
          } else {
            // Kategori adı eşleşiyorsa kartı göster, yoksa gizle
            if(categoryName === filterText){
              card.style.display = '';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });

    // Sayfa yüklendiğinde URL'den filtre parametresi varsa ilgili filtreyi uygula
    function applyFilterFromURL() {
      const params = new URLSearchParams(window.location.search);
      const filter = params.get('filter');
      if (!filter) return;
      const filterButtons = document.querySelectorAll('.filters .btn');
      let found = false;
      
      filterButtons.forEach(btn => {
        // Önce data-key ile eşleştir
        if (btn.dataset.key === filter) {
          btn.click();
          found = true;
          // Filtre uygulandıktan sonra sayfa aşağıya kaydırılsın
          const eventsSection = document.querySelector('.events');
          if (eventsSection) {
            setTimeout(() => {
              eventsSection.scrollIntoView({behavior: 'smooth', block: 'start'});
            }, 200);
          }
        }
      });
      
      // Eğer data-key ile bulunamadıysa, kategori adına göre eşleştir
      if (!found) {
        const categoryMap = {
          'psikoloji': 'Psikoloji',
          'hukuk': 'Hukuk',
          'psikiyatri': 'Psikiyatri',
          'egitim': 'Eğitim'
        };
        
        const categoryName = categoryMap[filter];
        if (categoryName) {
          filterButtons.forEach(btn => {
            if (btn.innerText.trim() === categoryName) {
              btn.click();
              const eventsSection = document.querySelector('.events');
              if (eventsSection) {
                setTimeout(() => {
                  eventsSection.scrollIntoView({behavior: 'smooth', block: 'start'});
                }, 200);
              }
            }
          });
        }
      }
    }
    applyFilterFromURL();

  }catch(err){
    console.warn('Filter init error:', err);
  }
});

// Yan panelden kategoriye tıklanınca her sayfada etkinlikler sayfasına yönlendir ve filtre uygula
document.addEventListener('DOMContentLoaded', function() {
  const sideLinks = document.querySelectorAll('.side-panel-list a[data-key]');
  
  sideLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const key = link.dataset.key;
      
      // events.html'deysek filtre butonunu tetikle
      if (window.location.pathname.includes('events.html') || window.location.href.includes('events.html')) {
        const filterButtons = document.querySelectorAll('.filters .btn');
        let found = false;
        
        filterButtons.forEach(btn => {
          // data-key ile eşleştir
          if (btn.dataset.key === key) {
            btn.click();
            found = true;
          }
        });
        
        // Eğer bulunamadıysa, kategori adına göre eşleştir
        if (!found) {
          const categoryMap = {
            'psikoloji': 'Psikoloji',
            'hukuk': 'Hukuk',
            'psikiyatri': 'Psikiyatri',
            'egitim': 'Eğitim'
          };
          
          const categoryName = categoryMap[key];
          if (categoryName) {
            filterButtons.forEach(btn => {
              if (btn.innerText.trim() === categoryName) {
                btn.click();
              }
            });
          }
        }
        
        const sidePanel = document.getElementById('sidePanel');
        const sidePanelBackdrop = document.getElementById('sidePanelBackdrop');
        if (sidePanel) sidePanel.classList.remove('active');
        if (sidePanelBackdrop) sidePanelBackdrop.classList.remove('active');
        document.body.style.overflow = '';
      } else {
        // Değilse events.html'e yönlendir
        window.location.href = `events.html?filter=${key}`;
      }
    });
  });
});