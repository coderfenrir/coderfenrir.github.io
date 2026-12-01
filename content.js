// Sitedeki yazıları buradan değiştirebilirsin.
window.CONTENT = {
  links: [
    { name: 'GitHub', url: 'https://github.com/coderfenrir' },
    { name: 'Instagram', url: 'https://www.instagram.com/coderfenrir' }
  ],
  // Yeni proje eklemek için aşağıdaki bloklardan birini kopyalayıp değiştir.
  // image ve demo isteğe bağlıdır; görseli bu dosyalarla aynı yere yükle.
  projects: [
    {
      name: 'Sistem İzleme Paneli',
      tr: 'Terminalde çalışan canlı panel: işlemci, bellek, disk ve ağ kullanımı, geçmiş grafikleri, işlem listesi ve rapor kaydetme.',
      tags: ['C#', '.NET', 'Windows', 'Linux'],
      image: 'proje-panel.jpg',
      url: 'https://github.com/coderfenrir/sistem-izleme-paneli'
    },
    {
      name: 'Taş Kağıt Makas',
      tr: 'Bota karşı oynanan, skor tutan mini konsol oyunu.',
      tags: ['C#', '.NET', 'Oyun'],
      image: 'proje-tkm.jpg',
      url: 'https://github.com/coderfenrir/tas-kagit-makas'
    },
    {
      name: 'Birthday Galaxy',
      tr: 'Mektup, anı çizgisi, üflenebilen mumlar ve çiçek yağmuruyla animasyonlu doğum günü sürprizi.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      image: 'proje-birthday.jpg',
      url: 'https://github.com/coderfenrir/birthday-galaxy',
      demo: 'https://coderfenrir.github.io/birthday-galaxy/'
    }
  ],
  tr: {
    navAbout: 'Hakkımda', navSkills: 'Yetkinlikler', navProjects: 'Projeler', navTerm: 'Terminal', navContact: 'İletişim',
    role: 'Yazılım geliştirici ve siber güvenlik meraklısı',
    bio: 'C# ve Python ile geliştiriyor, Linux ve etik hacking alanında kendimi ilerletiyorum.',
    ctaTerm: 'Terminali aç', ctaContact: 'Bana ulaş',
    aboutTitle: 'Hakkımda',
    about1: 'Türkiye’den, öğrenmeyi ve üretmeyi seven bir yazılım geliştiricisiyim.',
    about2: 'Temelde C# ve Python üzerine odaklanıyorum. Linux ekosistemini ve açık kaynak dünyasını seviyorum. Kali Linux ile siber güvenliği keşfediyor, dijital dünyayı daha güvenli hale getirmeye ilgi duyuyorum.',
    skillsTitle: 'Yetkinlikler',
    skillGroups: [
      { title: 'Programlama', text: 'Uygulama ve araç geliştirme.', tags: ['C#', 'Python'] },
      { title: 'Sistem', text: 'Günlük çalışma ve deneme ortamım.', tags: ['Linux', 'Kali Linux'] },
      { title: 'Siber güvenlik', text: 'İzinli ortamlarda zafiyet araştırma ve öğrenme.', tags: ['Etik hacking', 'Sızma testi'] }
    ],
    toTop: 'Yukarı çık',
    projectsTitle: 'Projeler', code: 'Kodu gör', demo: 'Canlı demo', allRepos: 'GitHub’da daha fazlası', termTitle: 'Terminal',
    termHint: 'Bir komut yaz ya da aşağıdakilerden birine dokun.',
    contactTitle: 'İletişim', visit: 'Profili aç',
    help: 'Komutlar: help, whoami, skills, projects, links, open <ad>, clear',
    whoami: 'coderfenrir: yazılım geliştirici ve siber güvenlik meraklısı',
    skills: 'C#, Python, Linux, Kali Linux, etik hacking, sızma testi',
    unknown: 'Komut bulunamadı. Liste için "help" yaz.',
    opening: 'Açılıyor: ', usage: 'Kullanım: open github | instagram'
  }
};
