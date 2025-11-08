var title = document.getElementById('title')
var description = document.getElementById('description')




function addbtn() {
    list.innerHTML += `<div id="cards" class="card w-75 mb-3"><div class="card-body"><h5 class="card-title"> ${title.value} </h5>  <p class="card-text">With supporting text below as a natural lead-in to additional content.</p> <a href="#" class="btn btn-primary">Button</a></div>  </div><button onclick="delbtn()" class="delete">delete</i></button>` ;

    title.value = ""
}
 
var card = document.getElementById("cards")
function img1(image) {

    if (image === 'first') {
        card.style.backgroundImage = "url('https://png.pngtree.com/thumb_back/fh260/background/20250205/pngtree-soft-pastel-floral-design-light-blue-background-image_16896113.jpg')";
    } else if (image === 'second') {
        card.style.backgroundImage = "url('https://png.pngtree.com/thumb_back/fh260/background/20240919/pngtree-a-background-of-orange-blue-and-yellow-gradients-with-gritty-appearance-image_16233934.jpg')";
    } else if (image === 'third') {
        card.style.backgroundImage = "url('https://img.freepik.com/free-vector/abstract-bright-geometric-line-modern-wallpaper-design_1017-60099.jpg?semt=ais_hybrid&w=740&q=80')";
    } else {
        card.style.backgroundImage = '';
    }
}
