document.getElementById('year').textContent = new Date().getFullYear();
function showPlayer(){document.getElementById('player').hidden=false;document.getElementById('player').scrollIntoView({behavior:'smooth',block:'center'});}
function hidePlayer(){document.getElementById('player').hidden=true;}
