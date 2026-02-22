const btn = document.getElementById("btn");
const photo = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const mail = document.getElementById("email");
const country = document.getElementById("country");
const loader = document.getElementById("loader");
const user = document.getElementById("user");
const city = document.getElementById("city");

btn.addEventListener("click", loadUser);

async function loadUser() {
  user.classList.add("hidden");
  loader.classList.remove("hidden");

  try {
    const res = await fetch("https://randomuser.me/api/");
    const data = await res.json();

    const u = data.results[0];

    photo.src = u.picture.large;
    nameEl.textContent = `${u.name.first} ${u.name.last}`;
    email.textContent = u.email;
    country.textContent = u.location.country;
    city.textContent = u.location.city;
    user.classList.remove("hidden");
    console.log(data);
  } catch (error) {
    alert("Помилка завантаження 😢");
    console.error(error);
  } finally {
    loader.classList.add("hidden");
  }
}
