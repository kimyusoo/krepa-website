function doSearch() {
  var q = document.getElementById('searchInput').value.trim();
  if (q) window.location.href = 'search.html?q=' + encodeURIComponent(q);
}
document.addEventListener('DOMContentLoaded', function () {
  var inp = document.getElementById('searchInput');
  if (inp) inp.addEventListener('keydown', function(e){ if(e.key==='Enter') doSearch(); });
});
