type ProfileData = {
  name: string;
  title: string;
  phone: string;
  email: string;
  location: string;
  summary: string;
  experience: string;
  education: string;
  skills: string;
  interests: string;
};

const askUser = (question: string, fallback: string = ""): string => {
  const answer = window.prompt(question, fallback);
  return answer ? answer.trim() : fallback;
};

const getProfileData = (): ProfileData => ({
  name: askUser("Ingresa tu nombre completo", "Tu nombre"),
  title: askUser("Ingresa tu profesión o puesto", "Profesión o puesto"),
  phone: askUser("Ingresa tu teléfono", "Tu teléfono"),
  email: askUser("Ingresa tu correo electrónico", "tu@email.com"),
  location: askUser("Ingresa tu ubicación", "Tu ubicación"),
  summary: askUser("Escribe un resumen profesional", "Añade un resumen breve sobre ti."),
  experience: askUser("Describe tu experiencia profesional", "Describe tu experiencia relevante."),
  education: askUser("Describe tus estudios", "Describe tu formación académica."),
  skills: askUser("Ingresa tus habilidades separadas por comas", "HTML, CSS, TypeScript"),
  interests: askUser("Ingresa tus intereses separadas por comas", "Tecnología, aprendizaje, diseño")
});

const setText = (id: string, value: string): void => {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
};

const renderList = (listId: string, values: string): void => {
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

const renderProfile = (): void => {
  const data = getProfileData();

  setText("name", data.name);
  setText("title", data.title);
  setText("summary", data.summary);
  setText("phone", data.phone);
  setText("email", data.email);
  setText("location", data.location);
  setText("experience", data.experience);
  setText("education", data.education);

  renderList("skills-list", data.skills);
  renderList("interests-list", data.interests);
};

document.addEventListener("DOMContentLoaded", renderProfile);
