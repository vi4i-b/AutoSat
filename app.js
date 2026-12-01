const masinlar = [
    {
        id: 1,
        ad: 'BMW 320i',
        marka: 'BMW',
        il: 2019,
        muherrik: '2.0L',
        yurus: '84 000 km',
        qutu: 'Avtomat',
        reng: 'Gümüşü',
        qiymet: 34500,
        sekil: 'sekiller/bmw.jpg'
    },
    {
        id: 2,
        ad: 'Mercedes C200',
        marka: 'Mercedes',
        il: 2018,
        muherrik: '2.0L',
        yurus: '96 000 km',
        qutu: 'Avtomat',
        reng: 'Qara',
        qiymet: 37800,
        sekil: 'sekiller/mercedes.jpg'
    },
    {
        id: 3,
        ad: 'Toyota Camry',
        marka: 'Toyota',
        il: 2020,
        muherrik: '2.5L',
        yurus: '62 000 km',
        qutu: 'Avtomat',
        reng: 'Ağ',
        qiymet: 41200,
        sekil: 'sekiller/toyota.jpg'
    },
    {
        id: 4,
        ad: 'Hyundai Elantra',
        marka: 'Hyundai',
        il: 2019,
        muherrik: '2.0L',
        yurus: '78 500 km',
        qutu: 'Avtomat',
        reng: 'Tünd göy',
        qiymet: 24900,
        sekil: 'sekiller/hyundai.jpg'
    },
    {
        id: 5,
        ad: 'Kia K5',
        marka: 'Kia',
        il: 2021,
        muherrik: '2.0L',
        yurus: '49 000 km',
        qutu: 'Avtomat',
        reng: 'Tünd boz',
        qiymet: 33400,
        sekil: 'sekiller/kia.jpg'
    },
    {
        id: 6,
        ad: 'Audi A4',
        marka: 'Audi',
        il: 2018,
        muherrik: '2.0L',
        yurus: '91 000 km',
        qutu: 'Avtomat',
        reng: 'Ağ',
        qiymet: 35600,
        sekil: 'sekiller/audi.jpg'
    }
];

const slaydlar = masinlar.slice(0, 3);
let slaydIndeks = 0;
let slaydVaxt = null;
let bildirisVaxt = null;
let secilenId = null;

let sebet = [];
try {
    const yaddas = localStorage.getItem('sebet');
    if (yaddas) {
        const oxunan = JSON.parse(yaddas);
        if (Array.isArray(oxunan)) {
            sebet = oxunan;
        }
    }
} catch (xeta) {
    sebet = [];
}

const sayqac = document.getElementById('sayqac');
const siyahi = document.getElementById('masinSiyahi');
const axtaris = document.getElementById('axtaris');
const markaSec = document.getElementById('markaSec');
const siralama = document.getElementById('siralama');

const slaydSekil = document.getElementById('slaydSekil');
const slaydBasliq = document.getElementById('slaydBasliq');
const slaydMelumat = document.getElementById('slaydMelumat');
const geriBtn = document.getElementById('geri');
const ireliBtn = document.getElementById('ireli');
const noqteler = document.getElementById('noqteler');

const sebetAc = document.getElementById('sebetAc');
const sebetModal = document.getElementById('sebetModal');
const sebetBagla = document.getElementById('sebetBagla');
const sebetSiyahi = document.getElementById('sebetSiyahi');
const cemiQiymet = document.getElementById('cemiQiymet');
const temizleBtn = document.getElementById('temizleBtn');
const sifarisForm = document.getElementById('sifarisForm');
const adInput = document.getElementById('adInput');
const telInput = document.getElementById('telInput');
const mesaj = document.getElementById('mesaj');

const baxModal = document.getElementById('baxModal');
const baxBagla = document.getElementById('baxBagla');
const baxSekil = document.getElementById('baxSekil');
const baxBasliq = document.getElementById('baxBasliq');
const baxSiyahi = document.getElementById('baxSiyahi');
const baxQiymet = document.getElementById('baxQiymet');
const baxSebetBtn = document.getElementById('baxSebetBtn');

const bildiris = document.getElementById('bildiris');

function qiymetYaz(eded) {
    return eded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' AZN';
}

function noqteleriYarat() {
    let html = '';
    for (let i = 0; i < slaydlar.length; i++) {
        html += '<button type="button" class="noqte" data-indeks="' + i + '"></button>';
    }
    noqteler.innerHTML = html;
}

function slaydGoster(n) {
    if (n < 0) {
        slaydIndeks = slaydlar.length - 1;
    } else if (n >= slaydlar.length) {
        slaydIndeks = 0;
    } else {
        slaydIndeks = n;
    }

    const masin = slaydlar[slaydIndeks];
    slaydSekil.src = masin.sekil;
    slaydSekil.alt = masin.ad;
    slaydBasliq.textContent = masin.ad;
    slaydMelumat.textContent = masin.il + ' | ' + masin.muherrik + ' | ' + qiymetYaz(masin.qiymet);

    const butunNoqteler = noqteler.querySelectorAll('.noqte');
    for (let i = 0; i < butunNoqteler.length; i++) {
        if (i === slaydIndeks) {
            butunNoqteler[i].classList.add('aktiv');
        } else {
            butunNoqteler[i].classList.remove('aktiv');
        }
    }
}

function slaydBaslat() {
    clearInterval(slaydVaxt);
    slaydVaxt = setInterval(function () {
        slaydGoster(slaydIndeks + 1);
    }, 4500);
}

function kartlariGoster(list) {
    if (list.length === 0) {
        siyahi.innerHTML = '<p class="bos-yazi">Nəticə tapılmadı.</p>';
        return;
    }

    let html = '';
    for (let i = 0; i < list.length; i++) {
        const masin = list[i];
        html += '<div class="kart">' +
            '<img src="' + masin.sekil + '" alt="' + masin.ad + '">' +
            '<div class="kart-ic">' +
                '<h3>' + masin.ad + '</h3>' +
                '<p class="kart-melumat">' + masin.il + ' | ' + masin.muherrik + ' | ' + masin.yurus + '</p>' +
                '<p class="qiymet">' + qiymetYaz(masin.qiymet) + '</p>' +
                '<div class="kart-duymeler">' +
                    '<button type="button" class="elave-et" data-id="' + masin.id + '">Səbətə at</button>' +
                    '<button type="button" class="etrafli-duyme" data-id="' + masin.id + '">Ətraflı</button>' +
                '</div>' +
            '</div>' +
        '</div>';
    }
    siyahi.innerHTML = html;
}

function filtrle() {
    const soz = axtaris.value.trim().toLowerCase();
    const marka = markaSec.value;
    const sira = siralama.value;

    const netice = masinlar.filter(function (masin) {
        const adUygun = masin.ad.toLowerCase().includes(soz) || masin.marka.toLowerCase().includes(soz);
        const markaUygun = marka === 'hamisi' || masin.marka === marka;
        return adUygun && markaUygun;
    });

    if (sira === 'ucuz') {
        netice.sort(function (a, b) {
            return a.qiymet - b.qiymet;
        });
    } else if (sira === 'baha') {
        netice.sort(function (a, b) {
            return b.qiymet - a.qiymet;
        });
    }

    kartlariGoster(netice);
}

function sebetiYaddaSaxla() {
    try {
        localStorage.setItem('sebet', JSON.stringify(sebet));
    } catch (xeta) {
        // yaddas dolu ola biler
    }
}

function sayqaciYenile() {
    let cem = 0;
    for (let i = 0; i < sebet.length; i++) {
        cem += sebet[i].say;
    }
    sayqac.textContent = cem;
}

function bildirisGoster(metn) {
    clearTimeout(bildirisVaxt);
    bildiris.textContent = metn;
    bildiris.classList.add('goster');
    bildirisVaxt = setTimeout(function () {
        bildiris.classList.remove('goster');
    }, 2000);
}

function sebeteAt(id) {
    const masin = masinlar.find(function (item) {
        return item.id === id;
    });
    if (!masin) {
        return;
    }

    const movcud = sebet.find(function (item) {
        return item.id === id;
    });
    if (movcud) {
        movcud.say += 1;
    } else {
        sebet.push({
            id: masin.id,
            ad: masin.ad,
            qiymet: masin.qiymet,
            say: 1
        });
    }

    sebetiYaddaSaxla();
    sayqaciYenile();
    bildirisGoster('Səbətə əlavə olundu');
}

function sayDeyis(id, ferq) {
    for (let i = 0; i < sebet.length; i++) {
        if (sebet[i].id === id) {
            sebet[i].say += ferq;
            if (sebet[i].say <= 0) {
                sebet.splice(i, 1);
            }
            break;
        }
    }
    sebetiYaddaSaxla();
    sayqaciYenile();
    sebetiGoster();
}

function sebetdenSil(id) {
    sebet = sebet.filter(function (item) {
        return item.id !== id;
    });
    sebetiYaddaSaxla();
    sayqaciYenile();
    sebetiGoster();
}

function sebetiGoster() {
    if (sebet.length === 0) {
        sebetSiyahi.innerHTML = '<p class="bos-yazi">Səbət boşdur.</p>';
        cemiQiymet.textContent = '0 AZN';
        return;
    }

    let html = '';
    let cemi = 0;

    for (let i = 0; i < sebet.length; i++) {
        const mehsul = sebet[i];
        cemi += mehsul.qiymet * mehsul.say;
        html += '<div class="sebet-setir">' +
            '<div>' +
                '<div class="sebet-ad">' + mehsul.ad + '</div>' +
                '<div class="sebet-qiymet">' + qiymetYaz(mehsul.qiymet) + '</div>' +
            '</div>' +
            '<div class="say-qutu">' +
                '<button type="button" class="say-btn" data-id="' + mehsul.id + '" data-emel="azalt">-</button>' +
                '<span>' + mehsul.say + '</span>' +
                '<button type="button" class="say-btn" data-id="' + mehsul.id + '" data-emel="artir">+</button>' +
                '<button type="button" class="sil-btn" data-id="' + mehsul.id + '" data-emel="sil">Sil</button>' +
            '</div>' +
        '</div>';
    }

    sebetSiyahi.innerHTML = html;
    cemiQiymet.textContent = qiymetYaz(cemi);
}

function etrafliAc(id) {
    const masin = masinlar.find(function (item) {
        return item.id === id;
    });
    if (!masin) {
        return;
    }

    secilenId = masin.id;
    baxSekil.src = masin.sekil;
    baxSekil.alt = masin.ad;
    baxBasliq.textContent = masin.ad;
    baxQiymet.textContent = qiymetYaz(masin.qiymet);
    baxSiyahi.innerHTML =
        '<li><span>Marka</span><strong>' + masin.marka + '</strong></li>' +
        '<li><span>İl</span><strong>' + masin.il + '</strong></li>' +
        '<li><span>Mühərrik</span><strong>' + masin.muherrik + '</strong></li>' +
        '<li><span>Yürüş</span><strong>' + masin.yurus + '</strong></li>' +
        '<li><span>Sürətlər qutusu</span><strong>' + masin.qutu + '</strong></li>' +
        '<li><span>Rəng</span><strong>' + masin.reng + '</strong></li>';

    baxModal.classList.add('ac');
}

geriBtn.addEventListener('click', function () {
    slaydGoster(slaydIndeks - 1);
    slaydBaslat();
});

ireliBtn.addEventListener('click', function () {
    slaydGoster(slaydIndeks + 1);
    slaydBaslat();
});

noqteler.addEventListener('click', function (e) {
    const noqte = e.target.closest('.noqte');
    if (!noqte) {
        return;
    }
    slaydGoster(Number(noqte.dataset.indeks));
    slaydBaslat();
});

axtaris.addEventListener('input', filtrle);
markaSec.addEventListener('change', filtrle);
siralama.addEventListener('change', filtrle);

siyahi.addEventListener('click', function (e) {
    const elaveBtn = e.target.closest('.elave-et');
    if (elaveBtn) {
        sebeteAt(Number(elaveBtn.dataset.id));
        return;
    }
    const baxBtn = e.target.closest('.etrafli-duyme');
    if (baxBtn) {
        etrafliAc(Number(baxBtn.dataset.id));
    }
});

sebetSiyahi.addEventListener('click', function (e) {
    const btn = e.target.closest('button[data-emel]');
    if (!btn) {
        return;
    }
    const id = Number(btn.dataset.id);
    const emel = btn.dataset.emel;
    if (emel === 'artir') {
        sayDeyis(id, 1);
    } else if (emel === 'azalt') {
        sayDeyis(id, -1);
    } else if (emel === 'sil') {
        sebetdenSil(id);
    }
});

sebetAc.addEventListener('click', function () {
    mesaj.textContent = '';
    mesaj.className = 'mesaj';
    sebetiGoster();
    sebetModal.classList.add('ac');
});

sebetBagla.addEventListener('click', function () {
    sebetModal.classList.remove('ac');
});

baxBagla.addEventListener('click', function () {
    baxModal.classList.remove('ac');
});

baxSebetBtn.addEventListener('click', function () {
    if (secilenId !== null) {
        sebeteAt(secilenId);
        baxModal.classList.remove('ac');
    }
});

sebetModal.addEventListener('click', function (e) {
    if (e.target === sebetModal) {
        sebetModal.classList.remove('ac');
    }
});

baxModal.addEventListener('click', function (e) {
    if (e.target === baxModal) {
        baxModal.classList.remove('ac');
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        sebetModal.classList.remove('ac');
        baxModal.classList.remove('ac');
    }
});

temizleBtn.addEventListener('click', function () {
    sebet = [];
    sebetiYaddaSaxla();
    sayqaciYenile();
    sebetiGoster();
    mesaj.textContent = '';
    mesaj.className = 'mesaj';
});

sifarisForm.addEventListener('submit', function (e) {
    e.preventDefault();

    if (sebet.length === 0) {
        mesaj.textContent = 'Səbət boşdur.';
        mesaj.className = 'mesaj xeta';
        return;
    }

    const ad = adInput.value.trim();
    const tel = telInput.value.trim();

    if (ad === '' || tel === '') {
        mesaj.textContent = 'Ad və telefon nömrəsini daxil edin.';
        mesaj.className = 'mesaj xeta';
        return;
    }

    sebet = [];
    sebetiYaddaSaxla();
    sayqaciYenile();
    sebetiGoster();
    sifarisForm.reset();

    mesaj.textContent = 'Sifarişiniz qəbul olundu.';
    mesaj.className = 'mesaj ugur';
});

noqteleriYarat();
slaydGoster(0);
slaydBaslat();
kartlariGoster(masinlar);
sayqaciYenile();
