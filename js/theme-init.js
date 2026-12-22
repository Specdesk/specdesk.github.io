try { var t = JSON.parse(localStorage.getItem('sd_cfg')).theme; if (t) document.documentElement.dataset.theme = t; } catch (e) {}
