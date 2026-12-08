(function(){
  var root = document.documentElement, btn = document.getElementById('theme');
  function set(t){
    root.dataset.theme = t; btn.textContent = t === 'light' ? '\u2600' : '\u263E';
    try { localStorage.setItem('theme', t); } catch (e) {}
  }
  btn.onclick = function(){ set(root.dataset.theme === 'light' ? 'dark' : 'light'); };
  var saved = null; try { saved = localStorage.getItem('theme'); } catch (e) {}
  set(saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
})();
