// PatronMobil tanıtım sitesi - dört sayfanın ortak script dosyası.
// Her fonksiyon önce ilgili öğe sayfada var mı diye bakıyor, böylece tek dosyayı her sayfaya ekleyebiliyorum.

document.addEventListener("DOMContentLoaded", () => {
  mobilMenu();
  yiliGuncelle();
  tablolariSiralanabilirYap();
  uyariDenemesi();
  aramaDenemesi();
  sssAkordeon();
  iletisimFormu();
});

// Dar ekranlarda menüyü açıp kapatan düğme
function mobilMenu() {
  const dugme = document.querySelector(".menu-ac");
  const menu = document.getElementById("ana-menu");
  if (!dugme || !menu) return;

  const ayarla = (acik) => {
    dugme.setAttribute("aria-expanded", String(acik));
    menu.classList.toggle("acik", acik);
    dugme.querySelector(".gizli").textContent = acik ? "Menüyü kapat" : "Menüyü aç";
  };

  dugme.addEventListener("click", () => {
    ayarla(dugme.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("acik")) {
      ayarla(false);
      dugme.focus();
    }
  });

  // Ekran genişleyince menü açık kalmasın
  window.matchMedia("(min-width: 961px)").addEventListener("change", (e) => {
    if (e.matches) ayarla(false);
  });
}

function yiliGuncelle() {
  document.querySelectorAll("[data-yil]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// data-siralanabilir olan tablolarda, data-tur verilmiş başlıklara tıklayınca satırları sıralıyorum.
// Sayısal hücrelerde ekrandaki "₺54.680" yerine data-deger içindeki ham sayıyı kullanıyorum.
function tablolariSiralanabilirYap() {
  document.querySelectorAll("table[data-siralanabilir]").forEach((tablo) => {
    const basliklar = Array.from(tablo.querySelectorAll("thead th"));
    const govde = tablo.tBodies[0];

    basliklar.forEach((th, sutun) => {
      const tur = th.dataset.tur;
      if (!tur) return;

      const dugme = document.createElement("button");
      dugme.type = "button";
      dugme.textContent = th.textContent;
      th.textContent = "";
      th.appendChild(dugme);

      dugme.addEventListener("click", () => {
        // Sayılarda ilk tıklamada büyükten küçüğe, metinde A'dan Z'ye
        const ilkYon = tur === "sayi" ? "descending" : "ascending";
        const tersYon = ilkYon === "ascending" ? "descending" : "ascending";
        const yon = th.getAttribute("aria-sort") === ilkYon ? tersYon : ilkYon;

        basliklar.forEach((b) => b.removeAttribute("aria-sort"));
        th.setAttribute("aria-sort", yon);

        const satirlar = Array.from(govde.rows);
        satirlar.sort((a, b) => {
          const x = hucreDegeri(a.cells[sutun], tur);
          const y = hucreDegeri(b.cells[sutun], tur);
          const fark = tur === "sayi" ? x - y : x.localeCompare(y, "tr");
          return yon === "ascending" ? fark : -fark;
        });
        satirlar.forEach((satir) => govde.appendChild(satir));
      });
    });
  });
}

function hucreDegeri(hucre, tur) {
  const ham = hucre.dataset.deger ?? hucre.textContent.trim();
  return tur === "sayi" ? parseFloat(ham) : ham;
}

// Özellikler sayfasındaki "örnek uyarı": sesi çalıp sağ altta bir bildirim gösteriyor
function uyariDenemesi() {
  const dugme = document.getElementById("uyari-dene");
  const ses = document.getElementById("uyari-sesi");
  const kutu = document.getElementById("bildirim");
  if (!dugme || !ses || !kutu) return;

  const metin = document.getElementById("bildirim-metni");
  let zamanlayici;

  const kapat = () => {
    kutu.classList.remove("acik");
    metin.textContent = "";
  };

  dugme.addEventListener("click", () => {
    ses.currentTime = 0;
    // Tarayıcı sesi engellerse bildirim yine de görünsün
    ses.play().catch(() => {});

    metin.textContent = "Atlas Mimarlık Ofisi limitini aştı: ₺7.450 bakiye, ₺5.000 limit.";
    kutu.classList.add("acik");

    clearTimeout(zamanlayici);
    zamanlayici = setTimeout(kapat, 6000);
  });

  kutu.querySelector("button").addEventListener("click", kapat);
}

// Arama denemesi: yazdıkça listeyi süzüyor ve eşleşen kısmı <mark> ile işaretliyor.
// Türkçe büyük-küçük harf için toLocaleLowerCase("tr") kullanıyorum, yoksa "İ" ve "I" doğru eşleşmiyor.
function aramaDenemesi() {
  const kutu = document.getElementById("arama-kutusu");
  const liste = document.getElementById("arama-listesi");
  const sonuc = document.getElementById("arama-sonuc");
  if (!kutu || !liste || !sonuc) return;

  const ogeler = Array.from(liste.querySelectorAll("li"));
  const kucult = (s) => s.toLocaleLowerCase("tr");

  ogeler.forEach((li) => {
    li.dataset.ad = li.firstElementChild.textContent;
    li.dataset.tur = li.lastElementChild.textContent;
  });

  kutu.addEventListener("input", () => {
    const yazilan = kutu.value.trim();
    const aranan = kucult(yazilan);
    let bulunan = 0;

    ogeler.forEach((li) => {
      const ad = li.dataset.ad;
      const hedef = li.firstElementChild;
      const yer = kucult(ad).indexOf(aranan);
      // "gider" ya da "cari" yazınca o türdeki kayıtların hepsi gelsin
      const turEslesti = kucult(li.dataset.tur).includes(aranan);
      const eslesti = aranan === "" || yer !== -1 || turEslesti;

      li.hidden = !eslesti;
      if (eslesti) bulunan++;

      if (aranan && yer !== -1) {
        const isaret = document.createElement("mark");
        isaret.textContent = ad.slice(yer, yer + aranan.length);
        hedef.replaceChildren(ad.slice(0, yer), isaret, ad.slice(yer + aranan.length));
      } else {
        hedef.textContent = ad;
      }
    });

    if (aranan === "") {
      sonuc.textContent = `${ogeler.length} kayıt`;
    } else if (bulunan > 0) {
      sonuc.textContent = `${bulunan} kayıt bulundu`;
    } else {
      sonuc.textContent = `“${yazilan}” için kayıt bulunamadı. Farklı bir kelime deneyin.`;
    }
  });
}

// Sık sorulan sorularda aynı anda tek cevap açık kalsın
function sssAkordeon() {
  const sorular = document.querySelectorAll(".sss details");
  sorular.forEach((soru) => {
    soru.addEventListener("toggle", () => {
      if (!soru.open) return;
      sorular.forEach((diger) => {
        if (diger !== soru) diger.open = false;
      });
    });
  });
}

// İletişim formu: alan kontrolü, karakter sayacı ve gönderim sonrası özet
function iletisimFormu() {
  const form = document.getElementById("iletisim-formu");
  if (!form) return;

  const sonucKutusu = document.getElementById("form-sonuc");
  const mesaj = form.elements.mesaj;
  const sayac = document.getElementById("mesaj-sayac");
  const sinir = Number(mesaj.getAttribute("maxlength"));

  const sayaciGuncelle = () => {
    sayac.textContent = `${mesaj.value.length} / ${sinir}`;
  };
  mesaj.addEventListener("input", sayaciGuncelle);

  // Her alan için hata mesajını döndüren kurallar. Boş metin dönerse alan geçerli.
  const kurallar = {
    adSoyad: (alan) =>
      alan.value.trim().length < 3 ? "Adınızı ve soyadınızı yazın." : "",
    eposta: (alan) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(alan.value.trim())
        ? ""
        : "Geçerli bir e-posta adresi yazın, örneğin ad@ornek.com.",
    telefon: (alan) => {
      const rakamlar = alan.value.replace(/\D/g, "");
      if (alan.value.trim() === "") return "";
      return rakamlar.length >= 10 && rakamlar.length <= 12
        ? ""
        : "Telefonu alan koduyla yazın, örneğin 0532 000 00 00.";
    },
    isletmeTuru: (alan) => (alan.value ? "" : "İşletme türünü seçin."),
    mesaj: (alan) =>
      alan.value.trim().length < 10 ? "Mesajınız en az 10 karakter olmalı." : "",
    onay: (alan) =>
      alan.checked ? "" : "Göndermek için onay kutusunu işaretleyin.",
  };

  const alaniKontrolEt = (ad) => {
    const alan = form.elements[ad];
    const hata = kurallar[ad](alan);
    alan.closest(".alan").classList.toggle("hatali", hata !== "");
    alan.setAttribute("aria-invalid", hata ? "true" : "false");
    document.getElementById(`${ad}-hata`).textContent = hata;
    return hata === "";
  };

  const hatalariTemizle = () => {
    Object.keys(kurallar).forEach((ad) => {
      const alan = form.elements[ad];
      alan.closest(".alan").classList.remove("hatali");
      alan.removeAttribute("aria-invalid");
      document.getElementById(`${ad}-hata`).textContent = "";
    });
  };

  // Hata bir kez gösterildiyse kullanıcı düzelttikçe anında kalksın.
  // Metin alanlarını ayrıca alandan çıkınca da kontrol ediyorum.
  Object.keys(kurallar).forEach((ad) => {
    const alan = form.elements[ad];
    const olay = alan.type === "checkbox" || alan.tagName === "SELECT" ? "change" : "input";
    alan.addEventListener(olay, () => {
      if (alan.getAttribute("aria-invalid") === "true") alaniKontrolEt(ad);
    });
    if (alan.type !== "checkbox" && alan.tagName !== "SELECT") {
      alan.addEventListener("blur", () => {
        if (alan.value.trim() !== "") alaniKontrolEt(ad);
      });
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const hataliAlanlar = Object.keys(kurallar).filter((ad) => !alaniKontrolEt(ad));
    if (hataliAlanlar.length > 0) {
      form.elements[hataliAlanlar[0]].focus();
      return;
    }

    const veri = new FormData(form);
    const turSecimi = form.elements.isletmeTuru;
    const secilenTur = turSecimi.options[turSecimi.selectedIndex].text;
    const ozellikler = veri.getAll("ozellik");

    document.getElementById("sonuc-metni").textContent =
      `Teşekkürler ${veri.get("adSoyad").trim()}. Dönüşü ${veri.get("eposta").trim()} adresine yapacağız.`;

    const ozet = document.getElementById("sonuc-ozet");
    ozet.replaceChildren();
    const satirlar = [
      ["İşletme", veri.get("isletmeAdi").trim() || "Belirtilmedi"],
      ["İşletme türü", secilenTur],
      ["Şube sayısı", form.querySelector("input[name=sube]:checked").parentElement.textContent.trim()],
      ["İlgilendiği özellikler", ozellikler.length ? ozellikler.join(", ") : "Belirtilmedi"],
    ];
    satirlar.forEach(([baslik, deger]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = baslik;
      dd.textContent = deger;
      ozet.append(dt, dd);
    });

    form.hidden = true;
    sonucKutusu.hidden = false;
    sonucKutusu.focus();
  });

  form.addEventListener("reset", () => {
    hatalariTemizle();
    // reset olayı alanlar temizlenmeden önce çalışıyor, sayacı bir sonraki adımda güncelliyorum
    setTimeout(sayaciGuncelle, 0);
  });

  document.getElementById("yeni-mesaj").addEventListener("click", () => {
    form.reset();
    sonucKutusu.hidden = true;
    form.hidden = false;
    form.elements.adSoyad.focus();
  });
}
