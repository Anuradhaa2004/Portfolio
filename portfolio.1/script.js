function showSkillLevel(skill, percent) {
  document.getElementById('skillModalLabel').innerText = skill;
  document.getElementById('skillDescription').innerText = `Proficiency in ${skill}: ${percent}%`;
  const progressBar = document.getElementById('skillProgress');
  progressBar.style.width = percent + '%';
  progressBar.setAttribute('aria-valuenow', percent);
  const skillModal = new bootstrap.Modal(document.getElementById('skillModal'));
  skillModal.show();
}