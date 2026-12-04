const translations = {
fr: {
eyebrow:"LE COMPAGNON DES AVENTURIERS",heroTitle:'Préparez votre prochaine <em>aventure.</em>',heroText:"Des outils communautaires pour planifier votre progression, organiser votre équipement et partager vos connaissances sur WoW Forever.",explore:"Explorer les outils",status:"Prototype communautaire — première version",dataNote:"Données de jeu à vérifier avant publication",toolbox:"LA BOÎTE À OUTILS",toolsTitle:"Que voulez-vous préparer ?",toolsSub:"Une première sélection d'outils. D'autres modules arriveront au fil des contributions.",available:"DISPONIBLE",planned:"BIENTÔT",progressTitle:"Suivi de progression",progressDesc:"Gardez une trace de votre personnage, de votre niveau et de vos objectifs.",openTool:"Ouvrir l'outil →",talentsTitle:"Builds & talents",talentsDesc:"Préparez vos spécialisations et partagez vos configurations.",bisTitle:"Équipement BiS",bisDesc:"Comparez les pièces et construisez vos listes par classe et niveau.",xpTitle:"Routes de progression",xpDesc:"Trouvez des zones et objectifs adaptés à votre niveau.",profTitle:"Métiers & recettes",profDesc:"Organisez vos recettes, composants et découvertes utiles.",dbTitle:"Base de connaissances",dbDesc:"Une ressource collaborative avec sources et historique des corrections.",inPreparation:"En préparation",character:"VOTRE PERSONNAGE",trackerTitle:"Suivi de progression",close:"Fermer ×",charName:"Nom du personnage",class:"Classe",faction:"Faction",level:"Niveau",save:"Enregistrer le personnage",localNote:"Vos informations restent dans ce navigateur. Aucun compte n'est nécessaire pour cette version de démonstration.",builtTogether:"CONSTRUIT ENSEMBLE",communityTitle:"Un projet fait par les joueurs, pour les joueurs.",communityText:"Les informations doivent être vérifiables, les contributions ouvertes et les améliorations transparentes.",fanProject:"Projet communautaire non officiel. Non affilié à Blizzard Entertainment.",saved:"Personnage enregistré"
},
en: {
eyebrow:"THE ADVENTURER'S COMPANION",heroTitle:'Prepare for your next <em>adventure.</em>',heroText:"Community tools to plan your progress, organize your gear, and share knowledge about WoW Forever.",explore:"Explore the tools",status:"Community prototype — first release",dataNote:"Game data must be verified before publication",toolbox:"THE TOOLBOX",toolsTitle:"What are you planning today?",toolsSub:"A first set of tools. More modules will arrive through community contributions.",available:"AVAILABLE",planned:"COMING SOON",progressTitle:"Progress tracker",progressDesc:"Keep track of your character, level, and goals.",openTool:"Open tool →",talentsTitle:"Builds & talents",talentsDesc:"Plan your specializations and share your setups.",bisTitle:"Best-in-slot gear",bisDesc:"Compare items and build lists by class and level.",xpTitle:"Leveling routes",xpDesc:"Find zones and objectives suited to your level.",profTitle:"Professions & recipes",profDesc:"Organize recipes, materials, and useful discoveries.",dbTitle:"Knowledge base",dbDesc:"A collaborative resource with sources and a correction history.",inPreparation:"In preparation",character:"YOUR CHARACTER",trackerTitle:"Progress tracker",close:"Close ×",charName:"Character name",class:"Class",faction:"Faction",level:"Level",save:"Save character",localNote:"Your information stays in this browser. No account is needed for this demo version.",builtTogether:"BUILT TOGETHER",communityTitle:"Made by players, for players.",communityText:"Information should be verifiable, contributions open, and improvements transparent.",fanProject:"Unofficial community project. Not affiliated with Blizzard Entertainment.",saved:"Character saved"
}
};
let lang = "fr";
const langToggle = document.getElementById("langToggle");
function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[lang][key]) el.innerHTML = translations[lang][key];
  });
  langToggle.textContent = lang === "fr" ? "EN" : "FR";
}
langToggle.addEventListener("click", () => setLanguage(lang === "fr" ? "en" : "fr"));

const progressSection = document.getElementById("progress");
document.querySelectorAll("[data-open='progress']").forEach(btn => btn.addEventListener("click", () => {
  progressSection.classList.remove("hidden");
  progressSection.scrollIntoView({behavior:"smooth", block:"start"});
}));
document.getElementById("closeProgress").addEventListener("click", () => progressSection.classList.add("hidden"));

const form = document.getElementById("characterForm");
const saved = document.getElementById("savedCharacter");
const savedData = localStorage.getItem("wft-character");
if (savedData) renderCharacter(JSON.parse(savedData));
form.addEventListener("submit", event => {
  event.preventDefault();
  const character = {
    name: document.getElementById("charName").value.trim(),
    characterClass: document.getElementById("charClass").value,
    faction: document.getElementById("faction").value,
    level: Math.max(1, Math.min(60, Number(document.getElementById("level").value)))
  };
  localStorage.setItem("wft-character", JSON.stringify(character));
  renderCharacter(character);
});
function renderCharacter(c) {
  const label = lang === "fr" ? "Personnage enregistré" : "Saved character";
  saved.innerHTML = `<div class="character-chip"><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(c.characterClass)} · ${escapeHtml(c.faction)} · ${c.level}/60</span><small>${label}</small></div>`;
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]));
}
