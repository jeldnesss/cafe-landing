const menuBtnCoffee = document.getElementById('menuBtnCoffee');
const menuBtnDeserts = document.getElementById('menuBtnDeserts');
const menuBtnFood = document.getElementById('menuBtnFood');


const containerCoffee = document.querySelector('.menu__container-coffee');
const containerDeserts = document.querySelector('.menu__container-deserts');
const containerFood = document.querySelector('.menu__container-food');

const coffees = [
    {
        title: "Капучино на миндальном молоке с кокосовым сиропом",
        price: 240,
        volume: "350 мл",
        img: "./assets/coffee1.jpg"
    },
    {
        title: "Латте на кокосовом молоке с кленовым сиропом",
        price: 270,
        volume: "350 мл",
        img: "./assets/coffee2.jpg"
    },
    {
        title: "Раф с карамельным сиропом и шоколадом",
        price: 360,
        volume: "350 мл",
        img: "./assets/coffee3.jpg"
    },
    {
        title: "Классический американо с зарядом бодрости",
        price: 160,
        volume: "300 мл",
        img: "./assets/coffee4.jpg"
    },
    {
        title: "Флет уайт с насыщенным вкусом эфиопского эспрессо",
        price: 160,
        volume: "300 мл",
        img: "./assets/coffee5.jpg"
    },
    {
        title: "Латте на овсяном молоке с добавлением корицы",
        price: 270,
        volume: "300 мл",
        img: "./assets/coffee6.jpg"
    },
    {
        title: "Двойной эспрессо с высоким зарядом энергии",
        price: 180,
        volume: "350 мл",
        img: "./assets/coffee7.jpg"
    },
    {
        title: "Капучино на соевом молоке с ореховым сиропом",
        price: 240,
        volume: "300 мл",
        img: "./assets/coffee8.jpg"
    },
];

const deserts = [
    {
        title: "Синабон с ароматной корицей и глазурью",
        price: 240,
        volume: "250 гр",
        img: "./assets/desert1.jpg"
    },
    {
        title: "Воздушная датская слойка с нежным кремом",
        price: 270,
        volume: "250 гр",
        img: "./assets/desert2.jpg"
    },
    {
        title: "Нежный крем-брюле с ягодами и карамельной корочкой",
        price: 360,
        volume: "150 гр",
        img: "./assets/desert3.jpg"
    },
    {
        title: "Улитка с яблочно-лимонным джемом и изюмом",
        price: 270,
        volume: "250 гр",
        img: "./assets/desert4.jpg"
    },
    {
        title: "Шоколадно-кофейный торт с глубоким вкусом какао",
        price: 160,
        volume: "170 гр",
        img: "./assets/desert5.jpg"
    },
    {
        title: "Шоколадная тарталетка с кремом и  малиной",
        price: 180,
        volume: "150 гр",
        img: "./assets/desert6.jpg"
    },
    {
        title: "Классический медовик со сливочным кремом",
        price: 240,
        volume: "250 гр",
        img: "./assets/desert7.jpg"
    },
    {
        title: "Торт с нежным кремом, корицей и шоколадом",
        price: 160,
        volume: "300 гр",
        img: "./assets/desert8.jpg"
    }
];

const foods = [
    {
        title: "Миндаль — идеальная закуска для перекуса",
        price: 240,
        volume: "200 гр",
        img: "./assets/food1.jpg"
    },
    {
        title: "Классическое печенье с кусочками шоколада",
        price: 360,
        volume: "250 гр",
        img: "./assets/food2.jpg"
    },
    {
        title: "Баранки с легкой солью —  отличное дополнение к кофе",
        price: 270,
        volume: "300 гр",
        img: "./assets/food3.jpg"
    },
    {
        title: "Булочка с маком, покрытая нежной сахарной глазурью",
        price: 160,
        volume: "150 гр",
        img: "./assets/food4.jpg"
    },
    {
        title: "Свежий, хрустящий кешью — полезный перекус",
        price: 270,
        volume: "300 гр",
        img: "./assets/food5.jpg"
    },
    {
        title: "Мягкое печенье с начинкой из шоколада ",
        price: 160,
        volume: "150 гр",
        img: "./assets/food6.jpg"
    },
    {
        title: "Нежные панкейки с сладким медом и маслом",
        price: 180,
        volume: "300 гр",
        img: "./assets/food7.jpg"
    },
    {
        title: "Сытные треугольники с сырной начинкой",
        price: 240,
        volume: "250 гр",
        img: "./assets/food8.jpg"
    }
];

function renderContainer(items, container){
    container.innerHTML = '';
    items.forEach(item => {
    const menuCard = document.createElement('div');
    menuCard.classList.add('menu__card');

    menuCard.innerHTML = `
    <img class="menu__img" src="${item.img}" alt="${item.title}">
    <div class="menu__card-desc">
        <h3 class="menu__card-name">${item.price}₽</h3>
        <p class="menu__card-text">${item.title}</p>
        <p class="menu__card-volume">${item.volume}</p>
    </div>
    `;
    container.appendChild(menuCard);
});
}

renderContainer(coffees, containerCoffee);
renderContainer(deserts, containerDeserts);
renderContainer(foods, containerFood);


menuBtnCoffee.addEventListener('click', () => {
    containerCoffee.style.display = 'grid';
    containerDeserts.style.display = 'none';
    containerFood.style.display = 'none';
    menuBtnCoffee.classList.add('menu__btn-hover');
    menuBtnDeserts.classList.remove('menu__btn-hover');
    menuBtnFood.classList.remove('menu__btn-hover');
});
menuBtnDeserts.addEventListener('click', () => {
    containerCoffee.style.display = 'none';
    containerDeserts.style.display = 'grid';
    containerFood.style.display = 'none';
    menuBtnDeserts.classList.add('menu__btn-hover');
    menuBtnCoffee.classList.remove('menu__btn-hover');
    menuBtnFood.classList.remove('menu__btn-hover');
});

menuBtnFood.addEventListener('click', () => {
    containerCoffee.style.display = 'none';
    containerDeserts.style.display = 'none';
    containerFood.style.display = 'grid';
    menuBtnFood.classList.add('menu__btn-hover');
    menuBtnDeserts.classList.remove('menu__btn-hover');
    menuBtnCoffee.classList.remove('menu__btn-hover');
});

const rewiewsContainer = document.querySelector('.rewiews__container');

const rewiews = [
    {
        name: "Ирина",
        rating: 5,
        text: "Очень уютное место! Всегда чувствуешь себя желанным гостем, а ваши бариста не только готовят отличный и вкусный кофе, но и могут подсказать что-то новенькое попробовать. ",
        avatar: "./assets/ava1.png"
    },
    {
        name: "Игорь",
        rating: 5,
        text: "Я настоящий кофеман, и «Зернышко» удивило меня качеством! Здесь всегда свежие зерна и интересные рецепты — каждый раз нахожу новый вкус для себя. Рекомендую всем своим друзьям.",
        avatar: "./assets/ava2.png"
    },
    {
        name: "Александр",
        rating: 5,
        text: "Приятно видеть, что кофейня заботится о природе. Экологичная упаковка, скидка за свою чашку — такие мелочи, а настро-ение поднимают! Приятно, что здесь думают  о планете.",
        avatar: "./assets/ava3.png"
    },
    {
        name: "Эльза",
        rating: 5,
        text: "В «Зернышке» особенная атмосфера: уютно, стильно и спокойно. Идеальное место, чтобы сбежать от городской суеты, почитать книгу или просто расслабиться за чашкой кофе.",
        avatar: "./assets/ava4.png"
    },
    {
        name: "Андрей",
        rating: 5,
        text: "Бариста всегда приветливые и открытые к общению. Люблю, когда заходишь, и тебя встречают с улыбкой и вниманием к деталям. Кажется, что здесь всех знают по имени и каждому рады.",
        avatar: "./assets/ava5.png"
    },
    {
        name: "Кристина",
        rating: 5,
        text: "Каждая чашка кофе в «Зернышке» словно маленький шедевр. Ощущается внимание к мелочам — от аромата до оформления напитка. Это то место, куда хочется возвращаться снова и снова.",
        avatar: "./assets/ava6.png"
    }
];

function renderStars(rating) {
    let starsHTML = "";
    for(let i = 0; i < 5; i++){
        if(i < rating){
            starsHTML += `<img src="./assets/Star 1.svg" class="star" alt="">`
        } else{
            starsHTML += `<img src="./assets/Star 1.svg" class="star-empty" alt="">`
        }
    }
    return starsHTML;
}
document.getElementById('scrollBtn').addEventListener('click', function() {
  document.getElementById('menu').scrollIntoView({ behavior: "smooth" });
});



rewiews.forEach(rewiew => {
    const rewiewCard = document.createElement('div');
    rewiewCard.classList.add('rewiew__card');

    rewiewCard.innerHTML = `
    <div class="rewiew__card-head">
        <img class="rewiew__img" src="${rewiew.avatar}" alt="">
        <div class="rewiew__rating-name">
            <h3 class="rewiew__name">${rewiew.name}</h3>
            <div class="rewiew__rating-stars">${renderStars(rewiew.rating)}</div>
        </div>
    </div>
    <p class="rewiew__text">${rewiew.text}</p>
    `;
    rewiewsContainer.appendChild(rewiewCard);
});

ymaps.ready(function () {
    var map = new ymaps.Map("map", {
      center: [53.9, 27.56], 
      zoom: 12
    });

    var placemark = new ymaps.Placemark([53.9, 27.56], {
      balloonContent: 'Наш кофе!'
    });

    map.geoObjects.add(placemark);
  });

document.querySelector('.find-us__brone-form').addEventListener('submit', async function(e) {
    e.preventDefault();
    const formData = new FormData(this);

    let response = await fetch("/booking", {
        method: "POST",
        body: formData
    });
})