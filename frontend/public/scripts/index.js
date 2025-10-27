

    function toggleSidebar() {
      document.getElementById('sidebar').classList.toggle('active');
    }
    function toggleNotifications() {
      document.getElementById('notifications').classList.toggle('active');
    }
    function toggleNotificacoesGrandes() {
      const sec = document.getElementById('noticiasSection');
      sec.classList.toggle('active');
      if (sec.classList.contains('active')) {
        sec.scrollIntoView({ behavior: 'smooth' });
      }
    }