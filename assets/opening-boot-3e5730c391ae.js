(function () {
  if (!Object.hasOwn) {
    Object.hasOwn = function (object, key) {
      return Object.prototype.hasOwnProperty.call(object, key);
    };
  }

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
    if (source && (source === entryBlob || /\/assets\/index-[^/]+\.js$/.test(source))) fail();
  }, true);

  var settings = document.currentScript.dataset;
  var entryBlob;
  if (!settings.mirror) return;

  var origin = new AbortController();
  var mirror = new AbortController();
  var failures = 0;

  // GitHub Pages and GitHub's raw files serve the same versioned build.
  // Only execute the first complete, integrity-checked response.
  function loadEntry(url, controller, alternate) {
    fetch(url, { integrity: settings.integrity, signal: controller.signal }).then(function (response) {
      if (!response.ok) throw new Error('Could not load the game script.');
      return response.blob();
    }).then(function (body) {
      if (entryBlob) return;
      alternate.abort();
      entryBlob = URL.createObjectURL(new Blob([body], { type: 'text/javascript' }));
      var entry = document.createElement('script');
      entry.src = entryBlob;
      entry.onload = function () { URL.revokeObjectURL(entryBlob); };
      entry.onerror = function () {
        URL.revokeObjectURL(entryBlob);
        fail();
      };
      document.head.appendChild(entry);
    }).catch(function () {
      failures += 1;
      if (failures === 2) fail();
    });
  }

  loadEntry(settings.entry, origin, mirror);
  loadEntry(settings.mirror, mirror, origin);
}());
