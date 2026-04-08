
const projelistesi = [
  {isim: "Portfolyo Sitesi", kategori: "Web", aciklama: "Kendi portfolyo sitemi oluşturdum."},
  {isim: "Hava Durumu Uygulaması", kategori: "Web", aciklama: "Şehre göre hava durumu gösteriyor."},
  {isim: "Yapılacaklar Listesi", kategori: "Web", aciklama: "Görev ekleme ve silme uygulaması."},
  {isim: "Mobil Blog Uygulaması", kategori: "Mobil", aciklama: "Blog paylaşım uygulaması."},
  {isim: "JavaScript Oyunu", kategori: "Web", aciklama: "Basit tarayıcı oyunu geliştirdim."}
];


const projeDiv = document.querySelector("#projeler .proje-listesi");

function projeEkle(kategori = "Hepsi") {
  projeDiv.innerHTML = "";
  projelistesi
    .filter(proje => kategori === "Hepsi" || proje.kategori === kategori)
    .forEach(proje => {
      const kart = document.createElement("div");
      kart.className = "proje-karti";
      kart.innerHTML = `
        <h3>${proje.isim}</h3>
        <p>${proje.aciklama}</p>
        <p>Kategori: ${proje.kategori}</p>
      `;
      projeDiv.appendChild(kart);
    });
}


projeEkle();


const filtreButonlari = document.querySelectorAll("#kategori-filtre button");
filtreButonlari.forEach(buton => {
  buton.addEventListener("click", () => {
    const kategori = buton.getAttribute("data-kategori");
    projeEkle(kategori);
  });
});


const temaButon = document.getElementById("temaDegistir");
temaButon.addEventListener("click", () => {
  document.body.classList.toggle("karanlik");
});


const biyografiP = document.querySelector("#biyografi p");
const biyografiMetni = biyografiP.textContent;
biyografiP.textContent = "";
let index = 0;
function daktiloEfekti() {
  if(index < biyografiMetni.length){
    biyografiP.textContent += biyografiMetni.charAt(index);
    index++;
    setTimeout(daktiloEfekti, 50);
  }
}
daktiloEfekti();