const champ = document.getElementById('recherche');
const compteur = document.getElementById('compteur');
const corps = document.getElementById('veilleTableBody');
const lignes = Array.from(corps.rows);

// Affiche les actualités les plus récentes en premier
const cle = l => l.cells[0].textContent.trim().split('-').reverse().join('');
lignes.sort((a, b) => cle(b).localeCompare(cle(a))).forEach(l => corps.appendChild(l));

// Ignore les majuscules et les accents
const normaliser = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

function filtrer() {
    const mots = normaliser(champ.value).split(/\s+/).filter(Boolean);
    let n = 0;
    lignes.forEach(l => {
        const texte = normaliser(l.textContent);
        const visible = mots.every(m => texte.includes(m));
        l.hidden = !visible;
        if (visible) n++;
    });
    compteur.textContent = n ? n + ' actualité(s)' : 'Aucun résultat. Essayez un autre mot-clé.';
}
champ.addEventListener('input', filtrer);
filtrer();
