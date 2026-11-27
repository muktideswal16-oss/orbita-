(function () {
  // Create crisp five-point stars in both login background layers.
  document.querySelectorAll('.star-layer').forEach(function (layer, layerIndex) {
    for (var i = 0; i < 46; i++) {
      var star = document.createElement('span');
      star.className = 'twinkle-star';
      star.setAttribute('aria-hidden', 'true');
      var size = 5 + ((i * 7 + layerIndex * 3) % 13);
      star.style.left = ((i * 37 + layerIndex * 19) % 100) + '%';
      star.style.top = ((i * 61 + layerIndex * 31) % 100) + '%';
      star.style.setProperty('--star-size', size + 'px');
      star.style.setProperty('--star-speed', (1.5 + (i % 5) * .55) + 's');
      star.style.setProperty('--star-delay', (-((i * 13) % 40) / 10) + 's');
      layer.appendChild(star);
    }
  });

  // Planet selection gives a clear tactile response and a small information label.
  var system = document.querySelector('.planet-system');
  if (system) {
    var hint = system.querySelector('.planet-hint');
    system.querySelectorAll('.orbit-planet').forEach(function (planet) {
      planet.addEventListener('click', function () {
        system.querySelectorAll('.orbit-planet').forEach(function (item) {
          item.classList.remove('selected');
          item.setAttribute('aria-pressed', 'false');
        });
        planet.classList.add('selected');
        planet.setAttribute('aria-pressed', 'true');
        system.closest('.home-hero').classList.add('orbit-engaged');
        hint.textContent = planet.dataset.planet.toUpperCase() + ' · ORBIT SELECTED';
      });
    });
  }
})();
