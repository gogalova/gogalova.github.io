(function () {
  if (!Object.hasOwn) {
    Object.hasOwn = function (object, key) {
      return Object.prototype.hasOwnProperty.call(object, key);
    };
  }

  var motion = 'auto';
  try { motion = localStorage.getItem('sword.motion') || 'auto'; } catch (error) { /* Use device settings. */ }
  document.documentElement.toggleAttribute('data-reduced-motion',
    motion === '0' || (motion !== '1' && matchMedia('(prefers-reduced-motion: reduce)').matches));

  var screen = document.getElementById('boot-screen');
  var retry = document.getElementById('boot-retry');
  try {
    if (window.sessionStorage.getItem('sword.opened')) screen.setAttribute('data-state', 'returning');
  } catch (error) { /* Opening stays available without session storage. */ }
  retry.search = window.location.search;
  retry.hash = window.location.hash;
  function fail() {
    var state = screen.getAttribute('data-state');
    if (state !== 'ready' && state !== 'striking') screen.setAttribute('data-state', 'failed');
  }

  window.setTimeout(fail, 12000);
  window.addEventListener('error', function (event) {
    var script = event.target;
    var source = script instanceof HTMLScriptElement ? script.src : event.filename;
    if (source && /\/assets\/index-[^/]+\.js$/.test(source)) fail();
  }, true);
}());
