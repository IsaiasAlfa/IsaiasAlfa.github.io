// ---------- Idioma ----------
const raiz = document.documentElement;
const TITULOS = {
  es: 'Isaías Alfaro, estudiante de Ciencias de la Computación',
  en: 'Isaías Alfaro, Computer Science student',
};
function ponerIdioma(l) {
  raiz.lang = l;
  document.title = TITULOS[l];
  const b = document.getElementById('idioma');
  b.textContent = l === 'es' ? 'EN' : 'ES';
  b.setAttribute('aria-label', l === 'es' ? 'View in English' : 'Ver en español');
}
ponerIdioma(raiz.lang);
document.getElementById('idioma').addEventListener('click', () => {
  const l = raiz.lang === 'es' ? 'en' : 'es';
  ponerIdioma(l);
  try { localStorage.setItem('idioma', l); } catch (e) { /* sin almacenamiento */ }
});

// ---------- Cursos ----------
function bilingue(destino, textos) {
  for (const l of ['es', 'en']) {
    const s = document.createElement('span');
    s.lang = l;
    s.textContent = textos[l];
    destino.append(s);
  }
}
function listar(id, cursos) {
  const ul = document.getElementById(id);
  for (const c of cursos) {
    const li = document.createElement('li');
    let destino = li;
    if (c.enlace) {
      destino = document.createElement('a');
      destino.href = c.enlace;
      li.append(destino);
    }
    bilingue(destino, c);
    ul.append(li);
  }
}
listar('cursos-universidad', CURSOS.universidad);
listar('cursos-propios', CURSOS.propios);
if (!CURSOS.propios.length) {
  // Sin cursos propios: el bloque se oculta en el sitio y se avisa solo en local.
  if (['localhost', '127.0.0.1'].includes(location.hostname)) {
    const li = document.createElement('li');
    li.className = 'borrador';
    bilingue(li, {
      es: 'Aquí van tus cursos propios. Agrégalos en cursos.js. Este aviso solo se ve en tu computadora.',
      en: 'Your own courses go here. Add them in cursos.js. This note only shows on your computer.',
    });
    document.getElementById('cursos-propios').append(li);
  } else {
    document.getElementById('bloque-propios').hidden = true;
  }
}
