document.addEventListener('DOMContentLoaded', function () {
  // === 1. MOBILNI MENU ===
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // === 2. MODAL FUNKCIJE ===
  const zakaziModal = document.getElementById('zakaziModal');
  const closeBtn = document.querySelector('.close');

  window.openZakaziModal = function () {
    if (zakaziModal) zakaziModal.style.display = 'block';
  };

  window.closeZakaziModal = function () {
    if (zakaziModal) zakaziModal.style.display = 'none';
  };

  if (closeBtn) {
    closeBtn.addEventListener('click', window.closeZakaziModal);
  }

  window.addEventListener('click', (e) => {
    if (e.target === zakaziModal) {
      window.closeZakaziModal();
    }
  });

  // === 3. FIREBASE INICIJALIZACIJA ===
  if (typeof firebase !== 'undefined') {
    const firebaseConfig = {
      apiKey: "AIzaSyAu-d1PpRYd_GcdGV0fwf2XZkSa12ZRCng",
      authDomain: "guberac-servis.firebaseapp.com",
      projectId: "guberac-servis",
      storageBucket: "guberac-servis.firebasestorage.app",
      messagingSenderId: "955407798604",
      appId: "1:955407798604:web:74034a6860b3b236c7bfe9",
      measurementId: "G-7PSK3KGT72"
    };

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    const db = firebase.firestore();
    const auth = firebase.auth();

    // === 4. TICKET FORMULAR - SPREMANJE U FIREBASE ===
    const zakaziForm = document.getElementById('zakaziForm');

    if (zakaziForm) {
      const submitBtn = zakaziForm.querySelector('.submit-btn');

      zakaziForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (submitBtn) submitBtn.disabled = true;

        const formData = {
          ime: document.getElementById('ime').value,
          tel: document.getElementById('tel').value,
          adresa: document.getElementById('adresa').value,
          usluga: document.getElementById('usluga').value,
          marka: document.getElementById('marka').value,
          opis: document.getElementById('opis').value,
          status: 'Otvoren',
          datum: new Date().toLocaleString('hr-HR')
        };

        try {
          await db.collection('tickets').add(formData);
          alert('✅ TICKET SPREMLJEN U FIREBASE! Pozvat ćemo Vas u najkraćem roku.');
          console.log('✅ NOVI TICKET:', formData);
          zakaziForm.reset();
          window.closeZakaziModal();
        } catch (error) {
          alert('❌ GREŠKA: ' + error.message);
          console.error('Firebase error:', error);
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
      });
    }

    // === 5. ADMIN LINK (otvara admin.html) ===
    const adminLink = document.querySelector('a[href="admin.html"]');
    if (adminLink) {
      // Nije potreban poseban JS – link otvara admin.html u novom tabu
      // ali ostavljamo hook ako bi nešto dodavali kasnije
    }
  } else {
    console.warn('Firebase nije učitan. Provjeri <script> tagove u index.html.');
  }

  // === 7. O NAMA - fullscreen overlay na klik iz navigacije ===
  console.log('DOMContentLoaded – handler za O nama overlay uključen');

  const onamaLink = document.querySelector('a.nav-onama');
  const onamaOverlay = document.getElementById('onamaOverlay');
  const onamaCloseBtn = document.querySelector('.onama-close-btn');

  console.log('onamaLink =', onamaLink);
  console.log('onamaOverlay =', onamaOverlay);

  if (onamaLink && onamaOverlay) {
    // Otvaranje overlay-a
    onamaLink.addEventListener('click', function (e) {
      e.preventDefault();
      console.log('Klik na O nama (overlay)');
      onamaOverlay.classList.add('visible');
      // sprječavanje scroll-a pozadine
      document.body.style.overflow = 'hidden';
    });
  }

  // Zatvaranje overlay-a na X
  if (onamaCloseBtn && onamaOverlay) {
    onamaCloseBtn.addEventListener('click', function () {
      onamaOverlay.classList.remove('visible');
      document.body.style.overflow = '';
      const pocetna = document.getElementById('pocetna');
      if (pocetna) {
        pocetna.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  // Zatvaranje overlay-a na klik izvan sadržaja
  if (onamaOverlay) {
    onamaOverlay.addEventListener('click', function (e) {
      if (e.target === onamaOverlay) {
        onamaOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        const pocetna = document.getElementById('pocetna');
        if (pocetna) {
          pocetna.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  }
});