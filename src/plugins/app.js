// 设置is_uni
const isUni = window.location.search.split('isUni=')[1]?.split?.('&')[0];
if (isUni) {
  localStorage.setItem('is-uni', 'true');
} else {
  localStorage.removeItem('is-uni');
}