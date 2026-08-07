document.addEventListener("DOMContentLoaded", () => {
  const lists = document.querySelectorAll(
    "#skills-list, #languages-list, #projects-list, #certifications-list, #interests-list"
  );

  lists.forEach((list) => {
    list.innerHTML = "";
  });
});
