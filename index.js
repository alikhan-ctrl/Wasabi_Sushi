const dishes = [
  {
    id: 1,
    name: "Запеченный хосомаки",
    description:
      "Ролл лосось, Ролл краб, Ролл креветка, Ролл сыр, Ролл курица. 900 гр (30шт)",
    price: 650,
    image: "https://wasabi.kg/wp-content/uploads/2021/09/zapechennye-hosomaki.png",
    category: "Японская кухня",
    rating: 4.8,
  },
  {
    id: 2,
    name: "Сет 10",
    description:
      "Мексиканский, Филадельфия, Мини Фила, БИГ РОЛЛ, Калифорния. 1490 гр (40шт).",
    price: 1100,
    image: "https://wasabi.kg/wp-content/uploads/2021/09/10set-bez-fona.png",
    category: "Японская кухня",
    rating: 4.9,
  },
  {
    id: 3,
    name: "Клаб-сендвич с курицей",
    description:
      "Тостерный хлеб, куриная грудка, творожный сыр, соус спайси, листья салата, томаты.",
    price: 590,
    image: "https://wasabi.kg/wp-content/uploads/2021/07/klab-kurica.jpg",
    category: "Закуски",
    rating: 4.7,
  },
  {
    id: 4,
    name: "Цезарь с курицей",
    description:
      "Куриная грудка, салатные листья айсберг, соус цезарь, томаты черри, сухари, сыр пармезан.",
    price: 470,
    image: "https://wasabi.kg/wp-content/uploads/2024/12/cezar-s-kuricej-1h1-photoroom.png",
    category: "Салаты",
    rating: 4.6,
  },
  {
    id: 5,
    name: "Чесночная 40см",
    description:
      "Сыры: моцарелла, сулугуни, чесночное масло.",
    price: 580,
    image: "https://wasabi.kg/wp-content/uploads/2024/12/chesnochnaja-1h1-photoroom.png",
    category: "Итальянская кухня",
    rating: 4.9,
  },
  {
    id: 6,
    name: "Соба с курицей",
    description:
      "Куриная грудка, гречневая лапша, цукини, морковь, болгарский перец, чеснок, соус терияки, зеленый лук, кунжут.",
    price: 350,
    image: "https://wasabi.kg/wp-content/uploads/2021/07/soba-kurica.jpg",
    category: "Азиатская кухня",
    rating: 4.8,
  },
  {
    id: 7,
    name: "Куриные крылышки Барбекю",
    description:
      "Горячие закуски Куриные крылышки Барбекю Куриные крылышки, картофель фри, соус барбекю, шрирача, терияки соус, спайси соус, кетчуп.",
    price: 290,
    image: "https://wasabi.kg/wp-content/uploads/2023/12/bbq3.webp",
    category: "Закуски",
    rating: 4.7,
  },
  {
    id: 8,
    name: "Суп Том Ям с курицей",
    description:
      "Куриная грудка, перец чили, лимонная трава, шампиньоны, кокосовое молоко, томаты черри, рис.",
    price: 490,
    image: "https://wasabi.kg/wp-content/uploads/2021/07/tom-jam-kurica.jpg",
    category: "Азиатская кухня",
    rating: 4.8,
  },
  {
    id: 9,
    name: "Суши Лосось",
    description:
      "",
    price: 110,
    image: "https://wasabi.kg/wp-content/uploads/2023/06/sushi-losos.png",
    category: "Японская кухня",
    rating: 4.9,
  },
  {
    id: 10,
    name: "Компот 1л",
    description:
      "",
    price: 100,
    image: "https://wasabi.kg/wp-content/uploads/2022/03/de34116f03f5526499389897e850fe0c.jpg",
    category: "Десерты",
    rating: 4.9,
  },
];

let box = document.querySelector('.box')
let input = document.getElementById('search')

function displayProducts(list){
      box.innerHTML = list.map((dishes) => `
      <div class="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img
      src="${dishes.image}"
      alt="Shoes" />
  </figure>
  <div class="card-body">
    <h2 class="card-title">${dishes.name}</h2>
    <p>${dishes.description}</p>
    
    <div class="card-actions justify-end">
       <h3 class="card-title">${dishes.price} Сом</h3>
    <button class="btn btn-primary"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg> ${dishes.rating}</button>
      <button class="btn btn-primary">Купить!</button>
    </div>
  </div>
</div>
      `
      

).join('')}

displayProducts(dishes)

input.oninput = function(e){
      displayProducts(dishes.filter((p) =>    
      p.name.toLocaleLowerCase().includes(e.target.value.toLocaleLowerCase())))
}