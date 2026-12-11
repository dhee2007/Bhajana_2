const songs = [
{"no":1,"kn":"ಗಣೇಶ ಶರಣಂ","en":"Ganesha Sharanam","image":"pdf1-01.jpg","pdf":1,"page":1},
{"no":2,"kn":"ಮಾನಸ ಭಜರೇ","en":"Manasa Bhajare","image":"pdf1-01.jpg","pdf":1,"page":1},
{"no":3,"kn":"ಹಂಸವಾಹಿನಿ","en":"Hamsavahini","image":"pdf1-01.jpg","pdf":1,"page":1},
{"no":4,"kn":"ತಿರುಮಲ ವಾಸ","en":"Tirumala Vasa","image":"pdf1-02.jpg","pdf":1,"page":2},
{"no":5,"kn":"ಹಚ್ಚೆವು ರಾಮನಿಗೆ ದೀಪ","en":"Hacchevu Ramanige Deepa","image":"pdf1-02.jpg","pdf":1,"page":2},
{"no":6,"kn":"ರಂಗ ಬಾರೋ","en":"Ranga Baro","image":"pdf1-03.jpg","pdf":1,"page":3},
{"no":7,"kn":"ನಾರಾಯಣ ಹರಿ ನಾರಾಯಣ","en":"Narayana Hari Narayana","image":"pdf1-03.jpg","pdf":1,"page":3},
{"no":8,"kn":"ದೇವ ದೇವ ದೀನಪಾಲ","en":"Deva Deva Deenapala","image":"pdf1-04.jpg","pdf":1,"page":4},
{"no":9,"kn":"ಓಂ ನಮೋ ನಾರಾಯಣ ಕೃಷ್ಣ","en":"Om Namo Narayana Krishna","image":"pdf1-04.jpg","pdf":1,"page":4},
{"no":10,"kn":"ಗೋವಿಂದ ರಾಮ ಜೈ","en":"Govinda Rama Jai","image":"pdf1-05.jpg","pdf":1,"page":5},
{"no":11,"kn":"ಪಾಲೆಯ ಗೋವಿಂದ","en":"Palaya Govinda","image":"pdf1-05.jpg","pdf":1,"page":5},
{"no":12,"kn":"ನಾರಾಯಣಂ ಭಜೇ ನಾರಾಯಣಂ","en":"Narayanam Bhaje Narayanam","image":"pdf1-06.jpg","pdf":1,"page":6},
{"no":13,"kn":"ಶ್ರೀ ಹರಿ ಜಯ ಹರಿ","en":"Shri Hari Jaya Hari","image":"pdf1-07.jpg","pdf":1,"page":7},
{"no":14,"kn":"ಜಯ ಜಯ ಜಯ ರಾಧಾರಮಣ","en":"Jaya Jaya Jaya Radharamana","image":"pdf2-45.jpg","pdf":2,"page":45},
{"no":15,"kn":"ನಾರಾಯಣ ನಾರಾಯಣ ಹರಿ ನಾರಾಯಣ","en":"Narayana Narayana Hari Narayana","image":"pdf1-08.jpg","pdf":1,"page":8},
{"no":16,"kn":"ಕೃಷ್ಣ ನೀ ಬೇಗನೆ ಬಾರೋ","en":"Krishna Nee Begane Baro","image":"pdf1-09.jpg","pdf":1,"page":9},
{"no":17,"kn":"ಯಾರೇ ರಂಗನ ಯಾರೇ","en":"Yare Rangana Yare","image":null,"pdf":null,"page":null,"imageNote":"Image page still needs exact confirmation; no unverified page assigned."},
{"no":18,"kn":"ಶಿವನಿ ಚೇತುಲೋನಾ","en":"Shivani Chetulona","image":"pdf1-10.jpg","pdf":1,"page":10},
{"no":19,"kn":"ಇಂದಿರೇಶ ಗೋವಿಂದ","en":"Indiresha Govinda","image":"pdf1-11.jpg","pdf":1,"page":11},
{"no":20,"kn":"ವೆಂಕಟೇಶ ದಯಮಾಡೋ","en":"Venkatesha Dayamado","image":"pdf1-11.jpg","pdf":1,"page":11},
{"no":21,"kn":"ಮುತ್ತ್ಯಾಲೋ ಮೊಟ್ಟಲಕಣ್ಣ","en":"Muthyalo Mottalakanna","image":"pdf1-12.jpg","pdf":1,"page":12},
{"no":22,"kn":"ತಂಬೂರಿ ಮೀಟಿದವ","en":"Tamburi Meetidava","image":"pdf1-13.jpg","pdf":1,"page":13},
{"no":23,"kn":"ದೇವ ದೇವ ಭಜೇ","en":"Deva Deva Bhaje","image":"pdf1-13.jpg","pdf":1,"page":13},
{"no":24,"kn":"ಆದಿ ಮೂಲಮೇ ಮಾಕು","en":"Aadi Mulame Maku","image":"pdf1-14.jpg","pdf":1,"page":14},
{"no":25,"kn":"ಶ್ರೀರಾಮ ಜಯರಾಮ ಶೃಂಗಾರ ರಾಮ","en":"Srirama Jayarama Shrungara Rama","image":"pdf1-15.jpg","pdf":1,"page":15},
{"no":26,"kn":"ಶ್ರೀಮನ್ ನಾರಾಯಣ","en":"Sriman Narayana","image":"pdf1-15.jpg","pdf":1,"page":15},
{"no":27,"kn":"ಗೋವಿಂದ ಗೋಪಾಲ","en":"Govinda Gopala","image":"pdf1-16.jpg","pdf":1,"page":16},
{"no":28,"kn":"ಶರಣು ಶರಣು ನೀಕು","en":"Sharanu Sharanu Neeku","image":"pdf1-16.jpg","pdf":1,"page":16},
{"no":29,"kn":"ಜಯ ದೇವ ಜಯ ದೇವ","en":"Jaya Deva Jaya Deva","image":"pdf1-17.jpg","pdf":1,"page":17},
{"no":30,"kn":"ವರಲಕ್ಷ್ಮೀ ಮಾಯಮ್ಮ","en":"Varalakshmi Mayamma","image":"pdf1-18.jpg","pdf":1,"page":18},
{"no":31,"kn":"ಶ್ರೀ ರಾಮ ಬಂಟ ಹನುಮಂತ","en":"Sri Rama Banta Hanumantha","image":"pdf1-19.jpg","pdf":1,"page":19},
{"no":32,"kn":"ಮಂಗಳಂ ಜಯ ಮಂಗಳಂ","en":"Mangalam Jaya Mangalam","image":"pdf1-20.jpg","pdf":1,"page":20},
{"no":33,"kn":"ಜಯ ಲಕ್ಷ್ಮೀ ಜಯ ನಾರಾಯಣ","en":"Jaya Lakshmi Jaya Narayana","image":"pdf1-20.jpg","pdf":1,"page":20},
{"no":34,"kn":"ಶ್ರೀ ಪತಿಯು ನಿಮಗೆ","en":"Sri Pathiyu Nimage","image":"pdf1-21.jpg","pdf":1,"page":21},
{"no":35,"kn":"ನಗುಮೋಮು","en":"Nagumoomu","image":"pdf1-22.jpg","pdf":1,"page":22},
{"no":36,"kn":"ವೇದಮೂಲವೇ ನೀ ನಿವಾಸಮಟ","en":"Vedamoolave Nee Nivasamata","image":"pdf1-23.jpg","pdf":1,"page":23},
{"no":37,"kn":"ತಪ್ಪುಗಳನ್ನೆಲ್ಲ ನೀ ಮನ್ನಿಸಯ್ಯ","en":"Tappugalannella Nee Mannisayya","image":"pdf1-24.jpg","pdf":1,"page":24},
{"no":38,"kn":"ಜಯದೇವಿ ಜಯದೇವಿ ಶ್ರೀ ದುರ್ಗಾಮಾತಾ","en":"Jayadevi Jayadevi Sri Durgamata","image":"pdf1-25.jpg","pdf":1,"page":25},
{"no":39,"kn":"ಅಂಬಾ ಪರಮೇಶ್ವರಿ ಅಖಿಲಾಂಡೇಶ್ವರಿ","en":"Amba Parameshwari Akilandeshwari","image":"pdf2-02.jpg","pdf":2,"page":2},
{"no":40,"kn":"ಜಯ ಭವಾನಿ","en":"Jaya Bhavani","image":"pdf2-03.jpg","pdf":2,"page":3},
{"no":41,"kn":"ಘನಿರಾಜ ಮಣಿಧಾರಿ","en":"Ghaniraja Manidhaare","image":"pdf2-04.jpg","pdf":2,"page":4},
{"no":42,"kn":"ಹರಿ ಎನ್ನಿರೋ","en":"Hari Enniro","image":"pdf2-04.jpg","pdf":2,"page":4},
{"no":43,"kn":"ವಾಸವಿ ದೇವಿಕಿ ಪುಷ್ಪಾಲು ಮಾಲ","en":"Vasavi Deviki Pushpaalu Mala","image":"pdf2-05.jpg","pdf":2,"page":5},
{"no":44,"kn":"ರಾಮ ರಘುವರ","en":"Rama Raghuvara","image":"pdf2-06.jpg","pdf":2,"page":6},
{"no":45,"kn":"ಶ್ರೀ ಸುಬ್ರಹ್ಮಣ್ಯಂ ಸುಬ್ರಹ್ಮಣ್ಯಂ","en":"Sri Subramanyam Subramanyam","image":"pdf2-07.jpg","pdf":2,"page":7},
{"no":46,"kn":"ಆರತಿ ಬೆಳಗೋಣ ಶ್ರೀ ಗಣೇಶ","en":"Aarathi Belagoona Sri Ganesha","image":"pdf2-08.jpg","pdf":2,"page":8},
{"no":47,"kn":"ನೀನು ಎನ್ನನು ಕಾಯಬೇಕಯ್ಯ ಶ್ರೀ ಆಂಜನೇಯ","en":"Nenu Yennanu Kayabekayya Sri Anjaneya","image":"pdf2-09.jpg","pdf":2,"page":9},
{"no":48,"kn":"ಸರ್ವತ್ರ ಗೋವಿಂದ","en":"Sarvarthra Govinda","image":"pdf2-10.jpg","pdf":2,"page":10},
{"no":49,"kn":"ನೀ ರೂಪು ತೆಲಪು ನೀ ಹಂಸ ತೆಲಪು","en":"Neeroopu Telapu Nee Hamsa Telapu","image":"pdf2-10.jpg","pdf":2,"page":10},
{"no":50,"kn":"ಮಂಗಳಂ ಮಣಿ ಮಂಗಳಂ ಮಣಿ","en":"Mangalam Mani Mangalam Mani","image":"pdf2-11.jpg","pdf":2,"page":11},
{"no":51,"kn":"ಶ್ರೀ ಕನ್ನಿಕಾಂಬ","en":"Sri Kannikamba","image":"pdf2-12.jpg","pdf":2,"page":12},
{"no":52,"kn":"ಶೂಲಧಾರಿ ಶಂಕರ","en":"Shooladhari Shankara","image":"pdf2-12.jpg","pdf":2,"page":12},
{"no":53,"kn":"ಇಕ್ಕೋ ನೋಡೇ ರಂಗನಾಥನ ಚಿಕ್ಕಪಾದ","en":"Ikko Node Ranganathana Chikkapaadha","image":"pdf2-13.jpg","pdf":2,"page":13},
{"no":54,"kn":"ಸ್ವಾಗತಮು ವಾಚಿಂದಿ","en":"Swagatamu Vachindi","image":"pdf2-14.jpg","pdf":2,"page":14},
{"no":55,"kn":"ಎಷ್ಟೊಂದು ಅಲಂಕಾರ","en":"Yestondu Alankara","image":"pdf2-15.jpg","pdf":2,"page":15},
{"no":56,"kn":"ಲಕ್ಷ್ಮೀ ದೇವಿ ಆರತಿ ಹಾಡು","en":"Lakshmi Devi Aarathi Haadu","image":"pdf2-16.jpg","pdf":2,"page":16},
{"no":57,"kn":"ಸಿಂಹರೂಪಣದ ಶ್ರೀಹರಿ","en":"Simharoopanada Srihari","image":"pdf2-16.jpg","pdf":2,"page":16},
{"no":58,"kn":"ಅಖಿಲಾಂಡೇಶ್ವರಿ ಆರತಿ ಹಾಡು","en":"Akhilandeshwari Aarathi Haadu","image":"pdf2-17.jpg","pdf":2,"page":17},
{"no":59,"kn":"ಶ್ರೀ ವಾಸವಿ ಮಂಗಳ ಆರತಿ","en":"Sri Vasavi Mangala Aarathi","image":"pdf2-18.jpg","pdf":2,"page":18},
{"no":60,"kn":"ದುರ್ಗಾಮಾತೆ ವಚಿಂದೆ","en":"Durgamathe Vachinde","image":"pdf2-19.jpg","pdf":2,"page":19},
{"no":61,"kn":"ಶ್ರೀ ದೇವಿ ಗಂಗಮ್ಮ","en":"Sri Devi Gangamma","image":"pdf2-20.jpg","pdf":2,"page":20},
{"no":62,"kn":"ಜಯ ಜನಾರ್ದನ ಸ್ವಾಮಿ ನರಸಿಂಹನೇ","en":"Jaya Janardhana Swami Narasimhane","image":"pdf2-21.jpg","pdf":2,"page":21},
{"no":63,"kn":"ಶ್ರೀ ಸುಂದರಾರಣ","en":"Sri Sundaraarana","image":"pdf2-22.jpg","pdf":2,"page":22},
{"no":64,"kn":"ಸದಾ ಎನ್ನ ನಾಲಿಗೆಯಲ್ಲಿ","en":"Sadayenna Naaligeyalli","image":"pdf2-22.jpg","pdf":2,"page":22},
{"no":65,"kn":"ಶ್ರೀ ಸತ್ಯನಾರಾಯಣ","en":"Sri Satyanarayana","image":"pdf2-23.jpg","pdf":2,"page":23},
{"no":66,"kn":"ಜಯ ಜಯ ಶ್ರೀ ಚೆನ್ನಕೇಶವ","en":"Jaya Jaya Sri Chennakesava","image":"pdf2-23.jpg","pdf":2,"page":23},
{"no":67,"kn":"ಶ್ರೀ ಅಂಬಾ ಭಜನೆ","en":"Sri Ambha Bhajane","image":"pdf2-23.jpg","pdf":2,"page":23},
{"no":68,"kn":"ಓಂ ನಮೋ ನಮೋ ನಟರಾಜ","en":"Om Namo Namo Nataraja","image":"pdf2-24.jpg","pdf":2,"page":24},
{"no":69,"kn":"ಶ್ರೀ ನಾರಾಯಣ ಸತ್ಯನಾರಾಯಣ","en":"Sri Narayana Satyanarayana","image":"pdf2-25.jpg","pdf":2,"page":25},
{"no":70,"kn":"ವಂದನಮು ಈ ವಿನಾಯಕ","en":"Vandanamu Ee Vinayaka","image":"pdf2-25.jpg","pdf":2,"page":25},
{"no":71,"kn":"ಹರಿ ನಾರಾಯಣ ಹರಿ ನಾರಾಯಣ","en":"Hari Narayana Hari Narayana","image":"pdf2-26.jpg","pdf":2,"page":26},
{"no":72,"kn":"ಸೌಭಾಗ್ಯ ಲಕ್ಷ್ಮೀ ರಾವಮ್ಮ","en":"Sowbhagya Lakshmi Ravamma","image":"pdf2-27.jpg","pdf":2,"page":27},
{"no":73,"kn":"ಗಂಧಮು ಪುಯ್ಯರುಗಾ","en":"Gandhamu Puyaruga","image":"pdf2-28.jpg","pdf":2,"page":28},
{"no":74,"kn":"ದೇವಿ ಕಾತ್ಯಾಯನಿ ತ್ರಿಭುವನ ಜನನಿ","en":"Devi Katyayani Tribhuvana Janani","image":"pdf2-29.jpg","pdf":2,"page":29},
{"no":75,"kn":"ಬಾರೋ ಬ್ರಹ್ಮಾದಿ ವಂದ್ಯ","en":"Baro Brahmadi Vandya","image":"pdf2-29.jpg","pdf":2,"page":29},
{"no":76,"kn":"ಘಟಿಕಾಚಲದಿ ನಿಂತ","en":"Ghatikachaladi Nintha","image":"pdf2-30.jpg","pdf":2,"page":30},
{"no":77,"kn":"ವೆಂಕಟೇಶ ಕಲ್ಯಾಣ ವಿಶ್ವದ ಕಲ್ಯಾಣ","en":"Venkatesha Kalyana Vishwada Kalyana","image":"pdf2-31.jpg","pdf":2,"page":31},
{"no":78,"kn":"ಶಂಭೋ ಹರ ಹರ","en":"Shambo Hara Hara","image":"pdf2-32.jpg","pdf":2,"page":32},
{"no":79,"kn":"ಗಣೇಶ್ವರ ಸ್ತೋತ್ರಂ","en":"Ganeshwara Stotram","image":"pdf2-33.jpg","pdf":2,"page":33},
{"no":80,"kn":"ಶ್ರೀ ಲಕ್ಷ್ಮೀ ಮಹಾಲಕ್ಷ್ಮೀ","en":"Sri Lakshmi Mahalakshmi","image":"pdf2-34.jpg","pdf":2,"page":34},
{"no":81,"kn":"ದುರ್ಗಾ ದೇವಿ ದುರಿತ ವಿಹಾರಿ","en":"Durga Devi Duritha Vihari","image":"pdf2-34.jpg","pdf":2,"page":34},
{"no":82,"kn":"ಸಾಯಿ ಸ್ತೋತ್ರಂ","en":"Sai Stotram","image":"pdf2-35.jpg","pdf":2,"page":35},
{"no":83,"kn":"ಬಾಲ ತ್ರಿಪುರ ಸುಂದರಿ","en":"Bala Tripula Sundari","image":"pdf2-36.jpg","pdf":2,"page":36},
{"no":84,"kn":"ದೀಪಲಕ್ಷ್ಮೀ ನಮೋಸ್ತುತೇ","en":"Deepalakshmi Namostute","image":"pdf2-37.jpg","pdf":2,"page":37},
{"no":85,"kn":"ನಡೆದು ಬಾಮ್ಮ ಲಕ್ಷ್ಮೀ ದೇವಿ","en":"Nadedu Bamma Lakshmi Devi","image":"pdf2-38.jpg","pdf":2,"page":38},
{"no":86,"kn":"ಲಲಿತಾ ತ್ರಿನಯನಿ","en":"Lalitha Trinayani","image":"pdf2-39.jpg","pdf":2,"page":39},
{"no":87,"kn":"ಶ್ರೀಕರಿ ಶುಭಕರಿ","en":"Srikari Shubakari","image":"pdf2-39.jpg","pdf":2,"page":39},
{"no":88,"kn":"ಸರಸ್ವತಿ ಮಾತಾ","en":"Saraswathi Matha","image":"pdf2-39.jpg","pdf":2,"page":39},
{"no":89,"kn":"ರಾಜರಾಜೇಶ್ವರಿ ದೇವಿ ಕನ್ಯಾಕುಮಾರಿ","en":"Rajarajeshwari Devi Kanyakumari","image":"pdf2-40.jpg","pdf":2,"page":40},
{"no":90,"kn":"ಅಂಬಾ ಭವಾನಿ","en":"Ambabhavani","image":"pdf2-40.jpg","pdf":2,"page":40},
{"no":91,"kn":"ವಂದನಮು ವಂದನಮು ವಾಸವಾಂಬಿಕ","en":"Vandanamu Vandanamu Vasavambika","image":"pdf2-41.jpg","pdf":2,"page":41},
{"no":92,"kn":"ಶಿವ ಶಿವ ಶಂಕರ","en":"Shiva Shiva Shankara","image":"pdf2-41.jpg","pdf":2,"page":41},
{"no":93,"kn":"ಭವಾನಿ ಶಂಕರ ಪಾರ್ವತಿ","en":"Bhavani Shankara Parvathi","image":"pdf2-42.jpg","pdf":2,"page":42},
{"no":94,"kn":"ಸೌಂದರ್ಯ ಲಲಿತೇ","en":"Soundarya Lalithe","image":"pdf2-42.jpg","pdf":2,"page":42},
{"no":95,"kn":"ದೇವಿ ನವರಾತ್ರಿ ಮಂಗಳ ಹಾಡು","en":"Devi Navarathri Mangala Haadu","image":"pdf2-43.jpg","pdf":2,"page":43},
{"no":96,"kn":"ನಾರಾಯಣಂ ಭಜೇ ನಾರಾಯಣಂ","en":"Narayanam Bhaje Narayanam","image":"pdf2-44.jpg","pdf":2,"page":44},
{"no":97,"kn":"ಜಯ ಜಯ ಜಯ ರಾಧಾರಮಣ","en":"Jaya Jaya Jaya Radharamana","image":"pdf2-45.jpg","pdf":2,"page":45},
{"no":98,"kn":"ಗಣೇಶ ಶ್ಲೋಕ","en":"Ganesh Shloka","image":"pdf2-46.jpg","pdf":2,"page":46},
{"no":99,"kn":"ಈಶ್ವರ ನೆಲ್ಲಿಯಾನೋ","en":"Eshwara Nelliyano","image":"pdf2-47.jpg","pdf":2,"page":47},
{"no":100,"kn":"ಚಿಂತ್ಯಕೆ ಮಾಡುತ್ತಿದ್ದಿ","en":"Chintyake Madutiddi","image":"pdf2-47.jpg","pdf":2,"page":47}
];

let visibleSongs = [];
let currentIndex = -1;

const list = document.getElementById('list');
const search = document.getElementById('search');
const count = document.getElementById('count');
const viewer = document.getElementById('viewer');
const pageimg = document.getElementById('pageimg');
const vtitle = document.getElementById('vtitle');
const vsub = document.getElementById('vsub');

render(songs);

function render(items) {
  visibleSongs = items;
  count.textContent = `${items.length} songs`;
  list.innerHTML = '';

  if (!items.length) {
    list.innerHTML = '<p class="empty">No songs found / ಹಾಡುಗಳು ಕಂಡುಬಂದಿಲ್ಲ.</p>';
    return;
  }

  items.forEach(song => {
    const b = document.createElement('button');
    b.className = 'song';
    b.type = 'button';
    b.innerHTML = `<span class="num">${song.no}.</span><span class="names"><span class="kn"></span><span class="en"></span></span><span class="open">Open ↗</span>`;

    b.querySelector('.kn').textContent = song.kn;
    b.querySelector('.en').textContent = song.en;
    b.addEventListener('click', () => openSong(song));

    list.appendChild(b);
  });
}

function openSong(song) {
  currentIndex = songs.findIndex(s => s.no === song.no);

  vtitle.textContent = `${song.no}. ${song.kn}`;
  vsub.textContent = song.page
    ? `${song.en} · Original PDF page ${song.page}`
    : song.en;

  if (song.image) {
    pageimg.src = song.image;
    pageimg.alt = `${song.kn} — original scanned page`;
    pageimg.hidden = false;
  } else {
    pageimg.removeAttribute('src');
    pageimg.hidden = true;
  }

  let note = document.getElementById('imageNote');

  if (!note) {
    note = document.createElement('p');
    note.id = 'imageNote';
    note.className = 'empty';
    pageimg.parentElement.appendChild(note);
  }

  note.textContent = song.imageNote || '';
  note.hidden = !!song.image;

  viewer.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeViewer() {
  viewer.hidden = true;
  document.body.style.overflow = '';
}

function move(step) {
  const next = currentIndex + step;

  if (next < 0 || next >= songs.length) return;

  openSong(songs[next]);
}

search.addEventListener('input', () => {
  const q = search.value.trim().toLocaleLowerCase();
  render(
    songs.filter(s =>
      `${s.kn} ${s.en} ${s.no}`.toLocaleLowerCase().includes(q)
    )
  );
});

document.getElementById('close').addEventListener('click', closeViewer);
document.getElementById('prev').addEventListener('click', () => move(-1));
document.getElementById('next').addEventListener('click', () => move(1));

viewer.addEventListener('click', e => {
  if (e.target === viewer) closeViewer();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeViewer();
});
