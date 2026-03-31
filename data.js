// Shared faculty data and rating utilities

const FACULTY = [
  { id: 'Aragon_Natalia',          firstName: 'Natalia',      lastName: 'Aragon' },
  { id: 'Boyd_Patrick',            firstName: 'Patrick',      lastName: 'Boyd' },
  { id: 'Browne_Ellen',            firstName: 'Ellen',        lastName: 'Browne' },
  { id: 'Browne_Ted',              firstName: 'Ted',          lastName: 'Browne' },
  { id: 'Burns_Ryan',              firstName: 'Ryan',         lastName: 'Burns' },
  { id: 'Christensen_Mackenzie',   firstName: 'Mackenzie',    lastName: 'Christensen' },
  { id: 'Connell_Gwyneth',         firstName: 'Gwyneth',      lastName: 'Connell' },
  { id: 'Daly_Brendan',            firstName: 'Brendan',      lastName: 'Daly' },
  { id: 'Daly_Heather',            firstName: 'Heather',      lastName: 'Daly' },
  { id: 'Deary_Fannie',            firstName: 'Fannie',       lastName: 'Deary' },
  { id: 'Deary_Timothy',           firstName: 'Timothy',      lastName: 'Deary' },
  { id: 'Dobbin_Victoria',         firstName: 'Victoria',     lastName: 'Dobbin' },
  { id: 'Dunn_Daniel',             firstName: 'Daniel',       lastName: 'Dunn' },
  { id: 'Fischer_Greg',            firstName: 'Greg',         lastName: 'Fischer' },
  { id: 'Fisher_Erin',             firstName: 'Erin',         lastName: 'Fisher' },
  { id: 'Fisher_Robert',           firstName: 'Robert',       lastName: 'Fisher' },
  { id: 'Flood_Gavin',             firstName: 'Gavin',        lastName: 'Flood' },
  { id: 'Fontaine_Katie',          firstName: 'Katie',        lastName: 'Fontaine' },
  { id: 'Forrestal_Kathleen',      firstName: 'Kathleen',     lastName: 'Forrestal' },
  { id: 'Frejie_Dan',              firstName: 'Dan',          lastName: 'Frejie' },
  { id: 'Gawronski_Sarah',         firstName: 'Sarah',        lastName: 'Gawronski' },
  { id: 'Georgis_Mary',            firstName: 'Mary',         lastName: 'Georgis' },
  { id: 'Geyer_Brian',             firstName: 'Brian',        lastName: 'Geyer' },
  { id: 'Gibbs_Don',               firstName: 'Don',          lastName: 'Gibbs' },
  { id: 'Goethals_Matthew',        firstName: 'Matthew',      lastName: 'Goethals' },
  { id: 'Harrington_William',      firstName: 'William',      lastName: 'Harrington' },
  { id: 'Hatfield_Jeremy',         firstName: 'Jeremy',       lastName: 'Hatfield' },
  { id: 'Hemphill_Cooper',         firstName: 'Cooper',       lastName: 'Hemphill' },
  { id: 'Horst_Arthur',            firstName: 'Arthur',       lastName: 'Horst' },
  { id: 'Horst_Martha',            firstName: 'Martha',       lastName: 'Horst' },
  { id: 'Jacquet_Elizabeth',       firstName: 'Elizabeth',    lastName: 'Jacquet' },
  { id: 'Jacquet_JeanPaul',        firstName: 'Jean-Paul',    lastName: 'Jacquet' },
  { id: 'Joly_Nina',               firstName: 'Nina',         lastName: 'Joly' },
  { id: 'Jones_Louisa',            firstName: 'Louisa',       lastName: 'Jones' },
  { id: 'Kendig_Leslie',           firstName: 'Leslie',       lastName: 'Kendig' },
  { id: 'Lake_Joshua',             firstName: 'Joshua',       lastName: 'Lake' },
  { id: 'Lehmann_Lindsay',         firstName: 'Lindsay',      lastName: 'Lehmann' },
  { id: 'Litowitz_Douglas',        firstName: 'Douglas',      lastName: 'Litowitz' },
  { id: 'Lyon_Jackson',            firstName: 'Jackson',      lastName: 'Lyon' },
  { id: 'Mantilla-Goin_Susan',     firstName: 'Susan',        lastName: 'Mantilla-Goin' },
  { id: 'Marshall_Karen',          firstName: 'Karen',        lastName: 'Marshall' },
  { id: 'Matthew_Todd',            firstName: 'Todd',         lastName: 'Matthew' },
  { id: 'McCarter_Coretta',        firstName: 'Coretta',      lastName: 'McCarter' },
  { id: 'McMahon_Charlotte',       firstName: 'Charlotte',    lastName: 'McMahon' },
  { id: 'Montoro Alonso_Pablo',    firstName: 'Pablo',        lastName: 'Montoro Alonso' },
  { id: 'Murphy_Sean',             firstName: 'Sean',         lastName: 'Murphy' },
  { id: 'Nongera-Nickerson_Tanya', firstName: 'Tanya',        lastName: 'Nongera-Nickerson' },
  { id: 'OSullivan_Annie',         firstName: 'Annie',        lastName: "O'Sullivan" },
  { id: 'Pina_Sandra',             firstName: 'Sandra',       lastName: 'Pina' },
  { id: 'Qua_Gabriel',             firstName: 'Gabriel',      lastName: 'Qua' },
  { id: 'Rice_Brian',              firstName: 'Brian',        lastName: 'Rice' },
  { id: 'Ring_David',              firstName: 'David',        lastName: 'Ring' },
  { id: 'Rosenberg_Benjamin',      firstName: 'Benjamin',     lastName: 'Rosenberg' },
  { id: 'Schafer_Dylan Ernst',     firstName: 'Dylan Ernst',  lastName: 'Schafer' },
  { id: 'Shapiro_Collin',          firstName: 'Collin',       lastName: 'Shapiro' },
  { id: 'Stith_Sydney',            firstName: 'Sydney',       lastName: 'Stith' },
  { id: 'VanHoesen_Amy',           firstName: 'Amy',          lastName: 'VanHoesen' },
  { id: 'VanHoesen_Stephen',       firstName: 'Stephen',      lastName: 'VanHoesen' },
  { id: 'Vitagliano_Michaela',     firstName: 'Michaela',     lastName: 'Vitagliano' },
  { id: 'Vlasseman_Kevin',         firstName: 'Kevin',        lastName: 'Vlasseman' },
  { id: 'Walker_Alyssa',           firstName: 'Alyssa',       lastName: 'Walker' },
  { id: 'Waller_Michael',          firstName: 'Michael',      lastName: 'Waller' },
  { id: 'Wardlow_Caroline',        firstName: 'Caroline',     lastName: 'Wardlow' },
  { id: 'Wildes_Amber',            firstName: 'Amber',        lastName: 'Wildes' },
  { id: 'Wildes_Joshua',           firstName: 'Joshua',       lastName: 'Wildes' },
  { id: 'Wilson_Nicole',           firstName: 'Nicole',       lastName: 'Wilson' },
  { id: 'Windus_Maegan',           firstName: 'Maegan',       lastName: 'Windus' },
];

const TAGS = [
  'Amazing Lectures',
  'Accessible Outside Class',
  'Clear Grading Criteria',
  'Get Ready to Read',
  'Gives Good Feedback',
  'Group Projects',
  'Hilarious',
  'Inspirational',
  'Lots of Homework',
  'Participation Matters',
  'Respected',
  'Skip Class? You Won\'t Pass',
  'Test Heavy',
  'Tough Grader',
  'Extra Credit',
  'Caring',
  'Beware of Pop Quizzes',
  'Graded by Few Things',
  'Lecture Heavy',
  'Discussion-Based',
];

// ─── Helpers ────────────────────────────────────────────────────────────────

function getProfessorById(id) {
  return FACULTY.find(f => f.id === id) || null;
}

function getFullName(prof) {
  return `${prof.firstName} ${prof.lastName}`;
}

function getImagePath(id) {
  return 'faculty/' + encodeURIComponent(id) + '.jpg';
}

// ─── LocalStorage ────────────────────────────────────────────────────────────

function getAllRatings() {
  try {
    return JSON.parse(localStorage.getItem('rmp_ratings') || '[]');
  } catch {
    return [];
  }
}

function getRatings(professorId) {
  return getAllRatings().filter(r => r.professorId === professorId);
}

function saveRating(rating) {
  const all = getAllRatings();
  rating.date = new Date().toISOString();
  rating.id = Date.now().toString();
  all.push(rating);
  localStorage.setItem('rmp_ratings', JSON.stringify(all));
}

// ─── Stats ────────────────────────────────────────────────────────────────────

function computeStats(ratings) {
  if (!ratings.length) return null;

  const avg = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
  const qualities   = ratings.map(r => r.quality);
  const difficulties = ratings.map(r => r.difficulty);
  const takenAgain  = ratings.filter(r => r.wouldTakeAgain).length;

  const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  qualities.forEach(q => { distribution[Math.round(q)]++; });

  const tagCounts = {};
  ratings.forEach(r => {
    (r.tags || []).forEach(tag => {
      tagCounts[tag] = (tagCounts[tag] || 0) + 1;
    });
  });
  const topTags = Object.entries(tagCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag]) => tag);

  return {
    avgQuality:       Math.round(avg(qualities) * 10) / 10,
    avgDifficulty:    Math.round(avg(difficulties) * 10) / 10,
    wouldTakeAgainPct: Math.round((takenAgain / ratings.length) * 100),
    distribution,
    topTags,
    count: ratings.length,
  };
}

// ─── Color helpers ────────────────────────────────────────────────────────────

function getRatingColor(rating) {
  if (rating >= 4.0) return '#16a34a';
  if (rating >= 3.0) return '#ca8a04';
  return '#dc2626';
}

function getDifficultyColor(diff) {
  if (diff <= 2.5) return '#16a34a';
  if (diff <= 3.5) return '#ca8a04';
  return '#dc2626';
}

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
