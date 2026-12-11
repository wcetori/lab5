"use strict";
const ports = ["Клієнт", "Маршрутизатор", "Сервер"];
const icons = [
  "M3 4h26v18H3z M16 22v5 M9 27h14",
  "M3 14h26v11H3z M6 14V5 M26 14V5 M8 19h1 M14 19h1",
  "M4 4h24v10H4z M4 18h24v10H4z M9 9h1 M9 23h1"
];
const tasks = [
  ["Відобразити форму у вікні браузера", 0],
  ["Змінити колір кнопки під курсором", 0],
  ["Вибрати наступний вузол за таблицею маршрутизації", 1],
  ["Переслати пакет з домашньої мережі до мережі провайдера", 1],
  ["Зберегти анкету в базі даних сайту", 2],
  ["Знайти статтю у сховищі вебсайту", 2],
  ["Відтворити анімацію на екрані браузера", 0],
  ["Перевірити пароль за збереженим на сайті хешем", 2]
];
const el = id => document.getElementById(id);
let round, points, order;
function next() {
  el("packet").textContent = order[round][0];
  el("score").textContent = "Раунд " + (round+1) + " із 8 · Балів " + points;
}
function answer(port) {
  const expected = order[round][1];
  const correct = port === expected;
  if (correct) points++;
  const mark = el("progress").children[round];
  mark.className = correct ? "yes" : "no";
  mark.title = correct ? "Правильно" : "Помилка";
  el("result").textContent = correct ? "Правильно! +1 бал" :
    "Правильна відповідь на попереднє запитання — " + ports[expected].toLowerCase() + ".";
  round++;
  if (round < order.length) return next();
  el("ports").hidden = true;
  el("score").textContent = "Підсумок гри";
  el("packet").textContent = "Правильних відповідей — " + points + " із 8";
  el("result").textContent = "Кількість помилок — " + (8 - points);
  el("play").hidden = false;
  el("play").textContent = "Зіграти ще раз";
}
ports.forEach((name, i) => {
  const button = document.createElement("button");
  button.className = "alt";
  button.innerHTML = '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
  button.append(name);
  button.addEventListener("click", () => answer(i));
  el("ports").append(button);
});
el("play").addEventListener("click", () => {
  round = points = 0;
  order = [...tasks];
  for (let i = order.length-1; i > 0; i--) {
    const j = Math.floor(Math.random()*(i+1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  el("progress").replaceChildren(...order.map(() => document.createElement("li")));
  el("result").textContent = "";
  el("play").hidden = true;
  el("ports").hidden = false;
  next();
});
