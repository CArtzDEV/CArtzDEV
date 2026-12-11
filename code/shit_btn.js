const button = document.getElementById('chatr-ui');
const sound = new Audio('https://www.myinstants.com/media/sounds/nieee1.mp3');

button.addEventListener('click', () => {
  sound.currentTime = 0;
  sound.play();
});
