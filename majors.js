
const majors = {
  "Arts": ["Art", "Dance", "Drama", "Music", "Design"],
  "Humanities": ["English", "History", "Philosophy", "Linguistics", "Classics"],
  "Natural Sciences": ["Biology", "Chemistry", "Physics", "Astronomy", "Mathematics"],
  "Social Sciences": ["Anthropology", "Sociology", "Political Science", "Economics", "Geography"]
};

const container = document.getElementById('majors-list');
for (const [category, list] of Object.entries(majors)) {
  const section = document.createElement('div');
  section.innerHTML = `<h4>${category}</h4><ul>${list.map(m => `<li>${m}</li>`).join('')}</ul>`;
  container.appendChild(section);
}
