const frases = [
  "La estética se fue, pero los macros se quedaron.",
  "No cocina bonito quien quiere, sino quien puede.",
  "Esto no entra por los ojos. Entra por objetivos.",
  "Parece una mala idea, pero nutricionalmente aguanta el juicio.",
  "La dignidad visual del plato era opcional.",
  "Un chef lloraría, una persona con hambre lo agradece."
];

const funButton = document.getElementById("funButton");
const funMessage = document.getElementById("funMessage");

funButton.addEventListener("click", () => {
  const indiceAleatorio = Math.floor(Math.random() * frases.length);
  funMessage.textContent = frases[indiceAleatorio];
});