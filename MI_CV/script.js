const askUser = (question, fallback = "") => {
  const answer = window.prompt(question, fallback);
  return answer ? answer.trim() : fallback;
};

const getProfileData = () => ({
  name: askUser("Ingresa tu nombre completo", "Samuel David Rojas Oliveros"),
  title: askUser("Ingresa tu profesión o puesto", "Estudiante de 8vo semestre"),
  phone: askUser("Ingresa tu teléfono", "0412-4866913"),
  email: askUser("Ingresa tu correo electrónico", "samuelrojas.oliveros.2003@gmail.com"),
  location: askUser("Ingresa tu ubicación", "San Joaquin, estado Carabobo"),
  summary: askUser("Escribe un resumen profesional", "Estudiante con interés en tecnología, desarrollo web y aprendizaje continuo."),
  objective: askUser("Escribe tu objetivo profesional", "Desarrollarme profesionalmente en tecnología y aportar soluciones creativas."),
  experience: askUser("Describe tu experiencia profesional", "He trabajado en proyectos académicos y he fortalecido mis habilidades con práctica constante."),
  education: askUser("Describe tus estudios", "Estudiante de 8vo semestre con enfoque en formación académica y desarrollo personal."),
  skills: askUser("Ingresa tus habilidades separadas por comas", "HTML, CSS, JavaScript, TypeScript, Git"),
  languages: askUser("Ingresa tus idiomas separados por comas", "Español, Inglés básico"),
  projects: askUser("Ingresa tus proyectos separados por comas", "CV profesional, páginas web estáticas, proyectos universitarios"),
  certifications: askUser("Ingresa tus certificaciones separadas por comas", "Curso de desarrollo web, certificaciones académicas"),
  interests: askUser("Ingresa tus intereses separados por comas", "Tecnología, programación, diseño, aprendizaje continuo")
});

const setText = (id, value) => {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
};

const renderList = (listId, values) => {
  const container = document.getElementById(listId);
  if (!container) {
    return;
  }

  container.innerHTML = "";
  values
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      container.appendChild(listItem);
    });
};

const renderProfile = () => {
  const data = getProfileData();

  setText("name", data.name);
  setText("title", data.title);
  setText("summary", data.summary);
  setText("objective", data.objective);
  setText("phone", `Teléfono: ${data.phone}`);
  setText("email", `Correo: ${data.email}`);
  setText("location", `Ubicación: ${data.location}`);
  setText("experience", data.experience);
  setText("education", data.education);

  renderList("skills-list", data.skills);
  renderList("languages-list", data.languages);
  renderList("projects-list", data.projects);
  renderList("certifications-list", data.certifications);
  renderList("interests-list", data.interests);
};

document.addEventListener("DOMContentLoaded", renderProfile);
