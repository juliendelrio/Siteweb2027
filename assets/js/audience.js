// Lets visitors refuse the audience measurement. Umami reads this same key.
(() => {
  const KEY = 'umami.disabled';
  const choice = document.getElementById('audience-choice');
  const status = choice.querySelector('p');
  const button = choice.querySelector('button');

  const show = () => {
    const refused = localStorage.getItem(KEY) !== null;
    status.textContent = refused
      ? 'Vos visites ne sont pas mesurées sur ce navigateur.'
      : 'Vos visites peuvent être mesurées.';
    button.textContent = refused ? 'Accepter la mesure' : 'Refuser la mesure';
  };

  try {
    if (navigator.doNotTrack === '1') {
      status.textContent = 'Votre navigateur demande de ne pas être suivi. Vos visites ne sont pas mesurées.';
      button.hidden = true;
    } else {
      show();
      button.addEventListener('click', () => {
        if (localStorage.getItem(KEY) === null) localStorage.setItem(KEY, '1');
        else localStorage.removeItem(KEY);
        show();
      });
    }
  } catch {
    status.textContent = 'Votre navigateur bloque l’enregistrement de ce choix. Pour refuser la mesure, activez son réglage « Ne pas me pister ».';
    button.hidden = true;
  }
  choice.hidden = false;
})();
