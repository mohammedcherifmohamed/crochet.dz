const P=[
 {id:'bow',name:'Ribbon shoulder bag',cat:'Bags',price:3500,img:['bow','bow3','bow2'],text:'An airy open-stitch bag with a cocoa bow. Fits your phone, wallet and keys.'},
 {id:'tote',name:'Cocoa everyday tote',cat:'Bags',price:4200,img:['tote','tote2'],text:'A firm, roomy tote for class or work, with two woven handles.'},
 {id:'plum',name:'Plum mini bag',cat:'Bags',price:2800,img:['plum'],text:'A small chunky-stitch bag you carry by hand.'},
 {id:'puff',name:'Puff flower bag',cat:'Bags',price:3200,img:['puff'],text:'Covered in soft puff-stitch flowers.'},
 {id:'black',name:'Black beaded evening bag',cat:'Bags',price:4800,img:['black'],text:'Crochet and glossy beads for weddings and evenings out.'},
 {id:'tulip',name:'Slouchy shopper',cat:'Bags',price:2900,img:['tulip'],text:'A light fine-stitch shoulder bag that folds flat.'},
 {id:'straw',name:'Strawberry car set',cat:'Gifts & decor',price:4500,img:['straw','straw2'],text:'Steering wheel cover, seat belt pads and a strawberry charm.'},
 {id:'pumpkin',name:'Autumn table set',cat:'Gifts & decor',price:3800,img:['pumpkin'],text:'Crochet pumpkins and leaf mats for a warm table.'}
];
const $=s=>document.querySelector(s), da=n=>n.toLocaleString('en-US')+' DA';
let bag=[];try{bag=JSON.parse(localStorage.getItem('bag'))||[]}catch(e){}
function save(){try{localStorage.setItem('bag',JSON.stringify(bag))}catch(e){}draw()}
function add(id,color,qty){const x=bag.find(i=>i.id===id&&i.color===color);x?x.qty+=qty:bag.push({id,color,qty});save();$('#bag').showModal()}
function card(p){return `<a href="product.html?id=${p.id}" class="group block"><img src="images/${p.img[0]}.jpg" alt="${p.name}" class="aspect-[4/5] w-full object-cover rounded-t-[999px] rounded-b-2xl"><h3 class="mt-3 font-bold group-hover:text-berry">${p.name}</h3><p>${da(p.price)}</p></a>`}
document.body.insertAdjacentHTML('afterbegin',`<header class="sticky top-0 z-10 bg-milk border-b border-blush"><nav class="max-w-6xl mx-auto flex items-center justify-between px-5 py-4"><a href="index.html" class="font-yarn text-2xl text-berry">Ghazl</a><div class="flex gap-5 items-center font-bold"><a href="index.html#shop">Shop</a><a href="index.html#how" class="hidden sm:block">How to order</a><button onclick="$('#bag').showModal()" class="bg-cocoa text-milk rounded-full px-4 py-2">Bag <span id="count"></span></button></div></nav></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer class="bg-cocoa text-milk px-5 py-10 text-center"><p class="font-yarn text-2xl">Ghazl</p><p>Handmade crochet, made to order in Algeria.</p></footer>
<dialog id="bag" class="w-[min(92vw,26rem)] rounded-3xl p-6 bg-milk text-cocoa backdrop:bg-cocoa/50"><div class="flex justify-between items-center"><h2 class="font-yarn text-2xl">Your bag</h2><button onclick="$('#bag').close()" class="underline">Close</button></div><div id="items" class="my-4 space-y-3"></div>
<form id="order" class="space-y-2"><input required name="n" placeholder="Your name" aria-label="Your name" class="field"><input required name="t" type="tel" placeholder="Phone number" aria-label="Phone number" class="field"><input required name="w" placeholder="Wilaya and town" aria-label="Wilaya and town" class="field"><button class="btn w-full">Copy my order</button></form><textarea id="msg" readonly rows="6" class="field mt-3 hidden" aria-label="Order message"></textarea><p id="done" class="mt-2 text-sm" role="status"></p></dialog>`);
function draw(){bag=bag.filter(i=>P.some(p=>p.id===i.id));$('#count').textContent=bag.reduce((a,i)=>a+i.qty,0);$('#order').hidden=!bag.length;
 $('#items').innerHTML=bag.map((i,k)=>{const p=P.find(p=>p.id===i.id);return `<div class="flex gap-3"><img src="images/${p.img[0]}.jpg" alt="" class="w-14 h-16 object-cover rounded-lg"><div class="flex-1"><b>${p.name}</b><p class="text-sm">${i.color}, quantity ${i.qty}: ${da(p.price*i.qty)}</p></div><button class="underline text-sm" onclick="bag.splice(${k},1);save()">Remove</button></div>`}).join('')||'<p>Your bag is empty. <a class="underline" href="index.html#shop" onclick="$(\'#bag\').close()">Browse the shop</a></p>';
 $('#msg').classList.add('hidden');$('#done').textContent=''}
$('#order').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);let total=0;
 const lines=bag.map(i=>{const p=P.find(p=>p.id===i.id);total+=p.price*i.qty;return `${i.qty} x ${p.name} (${i.color})`});
 const m=`Hello! I would like to order:\n${lines.join('\n')}\nTotal before delivery: ${da(total)}\nName: ${f.get('n')}\nPhone: ${f.get('t')}\nDelivery to: ${f.get('w')}`;
 $('#msg').value=m;$('#msg').classList.remove('hidden');
 try{await navigator.clipboard.writeText(m);$('#done').textContent='Order copied. Paste it in our Instagram messages to send it.'}catch(x){$('#msg').select();$('#done').textContent='Copy the text above and send it in our Instagram messages.'}};
draw();
