
const majorData = {
  "Art": {
    interestArea: "Creative Expression",
    introCourses: ["ART 101", "ART 140"],
    careers: ["Graphic Designer", "Illustrator", "Museum Curator"]
  },
  "Biology": {
    interestArea: "Scientific Discovery",
    introCourses: ["BIOL 180", "CHEM 142"],
    careers: ["Lab Technician", "Environmental Consultant", "Healthcare Professional"]
  },
  "Sociology": {
    interestArea: "Social Impact",
    introCourses: ["SOC 110", "SOC 201"],
    careers: ["Policy Analyst", "Social Worker", "Community Organizer"]
  },
  "History": {
    interestArea: "Cultural Exploration",
    introCourses: ["HIST 111", "HIST 136"],
    careers: ["Historian", "Archivist", "Teacher"]
  }
};

document.getElementById('interestSelect').addEventListener('change', function() {
  const selected = this.value;
  const resultsDiv = document.getElementById('results');
  resultsDiv.innerHTML = '';

  const filtered = Object.entries(majorData).filter(([major, data]) => data.interestArea === selected);

  if (filtered.length === 0) {
    resultsDiv.innerHTML = '<p>No majors found for this interest area.</p>';
    return;
  }

  filtered.forEach(([major, data]) => {
    const card = document.createElement('div');
    card.className = 'card mb-3';
    card.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">${major}</h5>
        <p><strong>Intro Courses:</strong> ${data.introCourses.join(', ')}</p>
        <p><strong>Career Paths:</strong> ${data.careers.join(', ')}</p>
      </div>
    `;
    resultsDiv.appendChild(card);
  });
});
