const cats = [
    {
        image: "https://i.pinimg.com/736x/00/63/e1/0063e1a0ac71da67bf6403ee5f6a3f09.jpg",
        name: "Mr.Meowkheeja"
    },
    {
        image: "https://i.pinimg.com/736x/c2/2f/dd/c22fddb5fc540b0d525af870e00c39f9.jpg",
        name: "Certified Bevda"
    },
    {
        image: "https://i.pinimg.com/736x/f4/f9/64/f4f964886782ebd49ec4ec4e4dbd4907.jpg",
        name: "Dudh ka Deewana"
    },
    {
        image: "https://i.pinimg.com/736x/66/86/ae/6686ae04340f0125502a1fc08bf482da.jpg",
        name: "Naughty Billa"
    },
    {
        image: "https://i.pinimg.com/736x/b3/6e/73/b36e7327ea67b5ae06a9549b7dcdefdc.jpg",
        name: "Banana Lover"
    },
    {
        image: "https://i.pinimg.com/736x/a1/78/2b/a1782b0e7ac7eed41d90c51a4c5dd194.jpg",
        name: "Harry Motor"
    },
    {
        image: "https://i.pinimg.com/736x/13/83/94/138394b384421d7f5faef877921a07c4.jpg",
        name: "GentleMeown"
    },
    {
        image: "https://i.pinimg.com/736x/b4/b5/17/b4b517413f2e2f7a54648fa7be37d898.jpg",
        name: "Santa Ka Billa"
    },
    {
        image: "https://i.pinimg.com/736x/ee/c3/2e/eec32e738bae95ff6cb98af74354161b.jpg",
        name: "Lob guru"
    }
];

const img = document.querySelector("#cat-image");
const button = document.querySelector("#start");
const loading = document.querySelector("#loading");
const result = document.querySelector("#result");
const catName = document.querySelector("#cat-name");
    

let interval;

function randomCat() {


const randomIndex = Math.floor(Math.random() * cats.length);
       img.src = cats[randomIndex].image;
    catName.innerText = cats[randomIndex].name;
    
}

button.addEventListener("click", () => {

    if (interval) return;

    button.disabled = true;

    img.style.display = "block";
    loading.style.display = "none";

    result.innerText = "Shuffling cats... 🐈";

    interval = setInterval(randomCat, 40);

    setTimeout(() => {

        clearInterval(interval);
        interval = null;

        randomCat();

        result.innerText = "Congratulations! You found your cat! ❤️";

        button.disabled = false;
   

    }, 5000);

});