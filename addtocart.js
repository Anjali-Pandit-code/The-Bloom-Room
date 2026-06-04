const product = [
    {
        id: 0,
        image: 'https://m.media-amazon.com/images/I/61kvYlxk9fL._AC_UF1000,1000_QL80_FMwebp_.jpg',
        title: 'White rose bouquet- birthday special',
        price: 749,
    },
    {
        id: 1,
        image: 'https://m.media-amazon.com/images/I/611zRpjg81L._AC_UF1000,1000_QL80_FMwebp_.jpg',
        title: 'Bouquet of pink roses- miss you message',
        price: 799,
    },
    {
        id: 2,
        image: 'https://m.media-amazon.com/images/I/51o+jSZ4qnL._AC_UF1000,1000_QL80_FMwebp_.jpg',
        title: 'Birthday special yellow',
        price:800,
    },
    {
        id: 3,
        image: 'https://m.media-amazon.com/images/I/711kv1RtFqL._AC_UF1000,1000_QL80_FMwebp_.jpg',
        title: 'Bouquet of red roses- birthday special',
        price: 855,
    },
    {
        id: 4,
        image: 'https://m.media-amazon.com/images/I/81V+yXtxcIL._AC_UF1000,1000_QL80_FMwebp_.jpg',
        title: 'Bouquet of purple orchids',
        price: 659,
    },
    {
        id: 5,
        image: 'https://m.media-amazon.com/images/I/51+4XDE+7qL._AC_UF894,1000_QL80_FMwebp_.jpg',
        title: 'Single flower bouquet bags',
        price: 3250,
    },
    {
        id: 6,
        image: 'https://m.media-amazon.com/images/I/81xtn5oEEPL._AC_UF894,1000_QL80_FMwebp_.jpg',
        title: 'Set of 5 bonsai plants',
        price: 299,
    },
    {
        id: 7,
        image: 'https://m.media-amazon.com/images/I/81Bvat2ycHL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Multiflora flowers',
        price: 287,
    },
    {
        id: 8,
        image: 'https://m.media-amazon.com/images/I/81z+F7jkQeL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Flower bouquet',
        price: 399,
    },
    {
        id: 9,
        image: 'https://m.media-amazon.com/images/I/81omf7-5w4L._AC_SX444_SY639_QL65_.jpg',
        title: 'Flower pots for home-decor',
        price: 999,
    },
    {
        id: 10,
        image: 'https://m.media-amazon.com/images/I/61n6N-jZTPL._AC_SX444_SY639_QL65_.jpg',
        title: 'Pink rose bouquet- bridal bouquet',
        price:450,
    },
    {
        id: 11,
        image: 'https://m.media-amazon.com/images/I/713SSYYwsIL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Cherry blossom flower bunch',
        price: 1739,
    },
    {
        id: 12,
        image: 'https://m.media-amazon.com/images/I/61hWCrNyufL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Red roses in cellophane wrapping',
        price: 810,
    },
    {
        id: 13,
        image: 'https://m.media-amazon.com/images/I/61UWWJulvCL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Orange peony',
        price: 1316,
    },
    {
        id: 14,
        image: 'https://m.media-amazon.com/images/I/61XKmVwVgzL._AC_SX444_SY639_FMwebp_QL65_.jpg',
        title: 'Chrysanthemum ball flowers',
        price: 1299,
    },
    {
        id: 15,
        image: 'https://m.media-amazon.com/images/I/61MEXxPyMnL._AC_SX444_SY639_QL65_.jpg',
        title: 'Purple tulips flower vase',
        price: 757,
    }
];
const categories = [...new Set(product.map((item)=>
    {return item}))]
    let i=0;
document.getElementById('root').innerHTML = categories.map((item)=>
{
    var {image, title, price} = item;
    return(
        `<div class='box'>
            <div class='img-box'>
                <img class='images' src=${image}></img>
            </div>
        <div class='bottom'>
        <p>${title}</p>
        <h2>Rs ${price}</h2>`+
        "<button onclick='addtocart("+(i++)+")'>Add to cart</button>"+
        `</div>
        </div>`
    )
}).join('')


var cart =[];


function addtocart(a){
    cart.push({...categories[a]});
    displaycart();
}
function delElement(a){
    cart.splice(a, 1);
    displaycart();
}


function displaycart(){
    let j = 0, total=0;
    document.getElementById("count").innerHTML=cart.length;
    if(cart.length==0){
        document.getElementById('cartItem').innerHTML = "Your cart is empty";
        document.getElementById("total").innerHTML = "Rs "+0;
    }
    else{
        document.getElementById("cartItem").innerHTML = cart.map((items)=>
        {
            var {image, title, price} = items;
            total=total+price;
            document.getElementById("total").innerHTML = "Rs "+total;
            return(
                `<div class='cart-item'>
                <div class='row-img'>
                    <img class='rowimg' src=${image}>
                </div>
                <p style='font-size:12px;'>${title}</p>
                <h2 style='font-size: 15px;'>Rs ${price}</h2>`+
                "<i class='fas fa-trash' onclick='delElement("+ (j++) +")'></i></div>"
            );
        }).join('');
    }


    
}