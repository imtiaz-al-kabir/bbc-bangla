const loadCategories = async () => {
  const res = await fetch(
    (url = "https://news-api-fs.vercel.app/api/categories")
  );

  const data = await res.json();
  displayLoadCat(data.categories);
};


const navContainer = document.getElementById("navContainer");
const displayLoadCat = (cat) => {
  cat.forEach((element) => {
    navContainer.innerHTML += `
    <li id="${element.id}" class="hover:border-b-3 border-red-600 text-xl cursor-pointer">${element.title}</li>
    `;
  });
  navContainer.addEventListener("click", (e) => {
    console.log(e.target);
    const allLi = document.querySelectorAll("li");
    allLi.forEach((li) => li.classList.remove("border-b-3"));
    if (e.target.localName === "li") {
      e.target.classList.add("border-b-3");
      loadCatById(e.target.id);
    }
  });
};

const loadCatById = async (categoryId) => {
  console.log(categoryId);
  const url = `https://news-api-fs.vercel.app/api/categories/${categoryId}`;
  const res = await fetch(url);
  const data = await res.json();
  displayLoadCatById(data.articles);
};

const mainCotainer = document.getElementById("mainCotainer");
// mainCotainer.innerHTML = "";
const displayLoadCatById = (data) => {
  console.log(data);
  mainCotainer.innerHTML = "";
  data.forEach((el) => {
    mainCotainer.innerHTML += `
  <div class="h-full">
  <div >
  
          <img src="${el.image.srcset[8].url}" alt="" />
          
        </div>
        
          <div>${el.title}</div>
          <p>${el.time}</p>
        </div>

`;
  });
};
loadCategories();
loadCatById("main");