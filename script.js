const textos = {
  es: { t: "Hola, soy Andrés CORDERO", 
        surmoi: "Estudiante en segundo año de informática en  BUT Montpellier, focalizado en ciberseguridad, actualmente buscando un contrato de alternancia. Apasionado por explorar y aprender nuevos lenguajes de programación.", 
        tExperiences: "Experiencia profesional" },
  fr: { t: "Bonjour, je suis Andrés CORDERO", 
        surmoi: "Étudiant en deuxième année d’informatique à BUT Montpellier, spécialisé dans la cybersécurité, actuellement en recherche d’un contrat d’alternance. Passionné par l’exploration et l’apprentissage de nouveaux langages de programmation.", 
        tExperiences: "Expériences et Projets Pratiques",
        tEProjets: "Projets Académiques et Personnels (GitHub disponible)",
        tEP1: "Développement d'une application du jeu Dominion Seaside à l’ IUT de Montpellier-Sète",
        },
  en: { t: "Hello, I'm Andrés CORDERO", 
        surmoi: "CS student at BUT Montpellier focusing on cybersecurity, currently seeking an apprenticeship.Passionate about exploring new programming languages.", 
        tExperiences: "Professional experiences" }
};

document.querySelectorAll("[data-lang]").forEach(btn => {
  btn.addEventListener("click", () => {
    const l = btn.dataset.lang;
    document.documentElement.lang = l;
    document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b === btn));
    document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = textos[l][el.dataset.i18n]);
  });
});

// Para los botones :
const boton = document.getElementById('botonCV');
const lista = document.getElementById('opcionesCV');

function alternar(abrir) {
  lista.classList.toggle('abierto', abrir);
  boton.setAttribute('aria-expanded', abrir);
}

boton.addEventListener('click', (e) => {
  e.stopPropagation();
  alternar(!lista.classList.contains('abierto'));
});

document.addEventListener('click', () => alternar(false));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') alternar(false);
});