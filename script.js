const RECIPES = [
  {id:1, name:"Lemon Garlic Chickpea Bowl", icon:"🥗", color:"#7FA36F", cuisine:"Mediterranean",
   tags:["lunch","vegan","quick"], time:18, difficulty:"Easy",
   ingredients:["chickpeas","garlic","lemon","olive oil","spinach","cumin","red onion"],
   steps:["Drain and rinse the chickpeas, then pat dry.","Warm olive oil in a pan and sauté garlic and red onion until fragrant.","Add chickpeas and cumin, tossing for 5 minutes until lightly crisped.","Stir in spinach until just wilted.","Finish with a generous squeeze of lemon and serve warm."],
   nutrition:{calories:410, protein:16, carbs:52, fat:15}},
 
  {id:2, name:"Weeknight Tomato Basil Pasta", icon:"🍝", color:"#E2542C", cuisine:"Italian",
   tags:["dinner","quick"], time:20, difficulty:"Easy",
   ingredients:["pasta","tomato","garlic","basil","olive oil","parmesan","chili flakes"],
   steps:["Boil pasta in salted water until al dente, reserving a cup of pasta water.","Sauté garlic in olive oil until golden, then add chopped tomato.","Simmer the tomato down into a light sauce, seasoning with chili flakes.","Toss in the pasta with a splash of pasta water to loosen the sauce.","Finish with torn basil and shaved parmesan."],
   nutrition:{calories:520, protein:17, carbs:78, fat:16}},
 
  {id:3, name:"Fluffy Banana Oat Pancakes", icon:"🥞", color:"#F4B942", cuisine:"American",
   tags:["breakfast","quick"], time:15, difficulty:"Easy",
   ingredients:["banana","oats","eggs","milk","cinnamon","baking powder","honey"],
   steps:["Blend banana, oats, eggs and milk until smooth.","Stir in cinnamon and baking powder.","Cook small ladles of batter on a warm greased pan, 2 minutes per side.","Stack and drizzle with honey."],
   nutrition:{calories:360, protein:14, carbs:58, fat:9}},
 
  {id:4, name:"Ginger Sesame Tofu Stir-Fry", icon:"🥡", color:"#FF7A30", cuisine:"Asian",
   tags:["dinner","vegan","quick"], time:22, difficulty:"Medium",
   ingredients:["tofu","ginger","soy sauce","garlic","broccoli","sesame oil","rice","carrot"],
   steps:["Press tofu and cube it, then pan-fry until golden on all sides.","Steam rice separately.","In the same pan, sauté ginger, garlic, carrot and broccoli.","Return tofu to the pan and toss with soy sauce and sesame oil.","Serve hot over rice."],
   nutrition:{calories:445, protein:22, carbs:49, fat:17}},
 
  {id:5, name:"Classic Shakshuka", icon:"🍳", color:"#E2542C", cuisine:"Middle Eastern",
   tags:["breakfast","lunch"], time:30, difficulty:"Medium",
   ingredients:["eggs","tomato","bell pepper","onion","garlic","cumin","paprika","feta"],
   steps:["Sauté onion and bell pepper until soft.","Add garlic, cumin and paprika, cooking until fragrant.","Pour in crushed tomato and simmer for 10 minutes.","Crack eggs directly into the sauce and cover until whites set.","Crumble feta over the top before serving."],
   nutrition:{calories:390, protein:19, carbs:22, fat:24}},
 
  {id:6, name:"Creamy Spinach & Chicken Orzo", icon:"🍲", color:"#7FA36F", cuisine:"Mediterranean",
   tags:["dinner"], time:35, difficulty:"Medium",
   ingredients:["chicken","orzo","spinach","garlic","cream","parmesan","lemon"],
   steps:["Sear chicken pieces until golden, then set aside.","Toast orzo in the same pan with garlic for 2 minutes.","Add broth and simmer until orzo is tender.","Stir in cream, spinach and parmesan.","Return chicken to the pan and finish with lemon zest."],
   nutrition:{calories:610, protein:38, carbs:55, fat:24}},
 
  {id:7, name:"Spiced Red Lentil Soup", icon:"🍜", color:"#F4B942", cuisine:"Indian",
   tags:["lunch","dinner","vegan"], time:28, difficulty:"Easy",
   ingredients:["red lentils","onion","garlic","ginger","cumin","turmeric","coconut milk","carrot"],
   steps:["Sauté onion, garlic and ginger until softened.","Stir in cumin and turmeric, toasting briefly.","Add lentils, carrot and broth, simmering 20 minutes.","Blend partially for a creamy texture.","Finish with a swirl of coconut milk."],
   nutrition:{calories:340, protein:18, carbs:47, fat:9}},
 
  {id:8, name:"Crispy Baked Falafel Wrap", icon:"🌯", color:"#7FA36F", cuisine:"Middle Eastern",
   tags:["lunch","vegan"], time:32, difficulty:"Medium",
   ingredients:["chickpeas","parsley","garlic","cumin","tahini","lemon","flatbread","red onion"],
   steps:["Pulse chickpeas, parsley, garlic and cumin into a coarse mix.","Shape into small patties and bake until crisp, about 20 minutes.","Whisk tahini with lemon juice and a splash of water.","Warm the flatbread and layer with falafel, red onion and tahini sauce."],
   nutrition:{calories:480, protein:17, carbs:62, fat:18}},
 
  {id:9, name:"Honey Garlic Salmon", icon:"🐟", color:"#FF7A30", cuisine:"American",
   tags:["dinner","quick"], time:20, difficulty:"Easy",
   ingredients:["salmon","honey","garlic","soy sauce","ginger","rice","scallion"],
   steps:["Whisk honey, garlic, soy sauce and ginger into a glaze.","Sear salmon skin-side down until crisp.","Flip and brush generously with the glaze, cooking until just done.","Serve over rice, topped with scallion."],
   nutrition:{calories:495, protein:34, carbs:38, fat:21}},
 
  {id:10, name:"Loaded Sweet Potato Black Bean Bowl", icon:"🍠", color:"#F4B942", cuisine:"Mexican",
   tags:["lunch","dinner","vegan"], time:35, difficulty:"Easy",
   ingredients:["sweet potato","black beans","corn","lime","avocado","cumin","red onion"],
   steps:["Roast cubed sweet potato with cumin until caramelized.","Warm black beans and corn together.","Layer the bowl with sweet potato, beans, corn and sliced avocado.","Top with red onion and a squeeze of lime."],
   nutrition:{calories:430, protein:13, carbs:66, fat:14}},
 
  {id:11, name:"Herbed Mushroom Risotto", icon:"🍄", color:"#7FA36F", cuisine:"Italian",
   tags:["dinner"], time:40, difficulty:"Hard",
   ingredients:["arborio rice","mushroom","garlic","onion","parmesan","white wine","thyme"],
   steps:["Sauté onion and garlic, then add mushrooms until golden.","Stir in rice, toasting for a minute.","Deglaze with white wine, letting it absorb.","Add warm broth gradually, stirring until creamy.","Finish with parmesan and fresh thyme."],
   nutrition:{calories:520, protein:14, carbs:74, fat:16}},
 
  {id:12, name:"No-Bake Peanut Butter Oat Bites", icon:"🍪", color:"#F4B942", cuisine:"American",
   tags:["dessert","vegan","quick"], time:12, difficulty:"Easy",
   ingredients:["oats","peanut butter","honey","chocolate chips","cinnamon"],
   steps:["Warm peanut butter and honey together until smooth.","Stir in oats, cinnamon and chocolate chips.","Roll into small bites and chill for 10 minutes."],
   nutrition:{calories:190, protein:6, carbs:22, fat:9}},
 
  {id:13, name:"Dark Chocolate Avocado Mousse", icon:"🍫", color:"#E2542C", cuisine:"Fusion",
   tags:["dessert","vegan","quick"], time:10, difficulty:"Easy",
   ingredients:["avocado","cocoa powder","honey","banana","vanilla"],
   steps:["Blend avocado, banana, cocoa powder, honey and vanilla until silky.","Chill for at least 15 minutes before serving."],
   nutrition:{calories:260, protein:4, carbs:34, fat:14}},
 
  {id:14, name:"Charred Corn & Black Bean Salad", icon:"🌽", color:"#F4B942", cuisine:"Mexican",
   tags:["lunch","vegan","quick"], time:16, difficulty:"Easy",
   ingredients:["corn","black beans","bell pepper","lime","cilantro","red onion","cumin"],
   steps:["Char corn in a hot dry pan until spotted.","Combine with black beans, bell pepper and red onion.","Dress with lime juice and cumin.","Fold in fresh cilantro before serving."],
   nutrition:{calories:310, protein:11, carbs:52, fat:6}},
 
  {id:15, name:"Garlic Butter Shrimp Skillet", icon:"🍤", color:"#E2542C", cuisine:"American",
   tags:["dinner","quick"], time:15, difficulty:"Easy",
   ingredients:["shrimp","garlic","butter","lemon","parsley","chili flakes"],
   steps:["Melt butter with garlic and chili flakes until fragrant.","Add shrimp and cook 2 minutes per side until pink.","Finish with a squeeze of lemon and chopped parsley."],
   nutrition:{calories:320, protein:29, carbs:5, fat:20}},
 
  {id:16, name:"Overnight Berry Chia Pudding", icon:"🫐", color:"#7FA36F", cuisine:"American",
   tags:["breakfast","vegan"], time:8, difficulty:"Easy",
   ingredients:["chia seeds","milk","honey","berries","vanilla"],
   steps:["Whisk chia seeds, milk, honey and vanilla together.","Refrigerate overnight until thickened.","Top with fresh berries before serving."],
   nutrition:{calories:250, protein:8, carbs:33, fat:9}},
 
  {id:17, name:"Thai Basil Chicken", icon:"🌶️", color:"#E2542C", cuisine:"Thai",
   tags:["dinner","quick"], time:20, difficulty:"Medium",
   ingredients:["chicken","basil","garlic","chili","soy sauce","fish sauce","rice","bell pepper"],
   steps:["Mince garlic and chili, then sear in a very hot wok.","Add ground chicken, breaking it up as it browns.","Stir in bell pepper, soy sauce and fish sauce.","Toss through a generous handful of basil until wilted.","Serve immediately over rice."],
   nutrition:{calories:430, protein:31, carbs:36, fat:16}},
 
  {id:18, name:"Roasted Beet & Goat Cheese Salad", icon:"🥬", color:"#7FA36F", cuisine:"Mediterranean",
   tags:["lunch"], time:45, difficulty:"Medium",
   ingredients:["beets","goat cheese","walnuts","arugula","honey","balsamic vinegar","olive oil"],
   steps:["Roast whole beets wrapped in foil until fork-tender, then peel and slice.","Toast walnuts in a dry pan until fragrant.","Whisk honey, balsamic vinegar and olive oil into a dressing.","Toss arugula with the dressing and arrange on a plate.","Top with beets, crumbled goat cheese and walnuts."],
   nutrition:{calories:380, protein:11, carbs:28, fat:26}},
 
  {id:19, name:"One-Pot Coconut Curry Vegetables", icon:"🍛", color:"#F4B942", cuisine:"Thai",
   tags:["dinner","vegan"], time:30, difficulty:"Easy",
   ingredients:["coconut milk","cauliflower","carrot","chickpeas","curry powder","garlic","ginger","rice"],
   steps:["Sauté garlic and ginger until fragrant.","Stir in curry powder and toast briefly.","Add cauliflower, carrot and chickpeas with coconut milk.","Simmer until vegetables are tender, about 18 minutes.","Serve over rice."],
   nutrition:{calories:460, protein:14, carbs:58, fat:20}},
 
  {id:20, name:"Turkey & White Bean Chili", icon:"🌶️", color:"#E2542C", cuisine:"American",
   tags:["dinner"], time:40, difficulty:"Medium",
   ingredients:["ground turkey","white beans","onion","garlic","tomato","cumin","chili powder","bell pepper"],
   steps:["Brown ground turkey with onion and garlic.","Stir in chili powder and cumin, cooking until fragrant.","Add tomato, white beans and bell pepper.","Simmer uncovered for 25 minutes, stirring occasionally.","Adjust seasoning and serve hot."],
   nutrition:{calories:390, protein:33, carbs:34, fat:12}},
 
  {id:21, name:"Miso Glazed Eggplant", icon:"🍆", color:"#7FA36F", cuisine:"Japanese",
   tags:["dinner","vegan","lunch"], time:25, difficulty:"Medium",
   ingredients:["eggplant","miso paste","honey","ginger","sesame oil","scallion","rice"],
   steps:["Score eggplant halves and brush with sesame oil.","Roast cut-side down until softened, about 15 minutes.","Whisk miso, honey and ginger into a glaze.","Brush the glaze over the eggplant and broil until caramelized.","Garnish with scallion and serve with rice."],
   nutrition:{calories:310, protein:7, carbs:44, fat:11}},
 
  {id:22, name:"Classic French Omelette", icon:"🍳", color:"#F4B942", cuisine:"French",
   tags:["breakfast","quick"], time:8, difficulty:"Medium",
   ingredients:["eggs","butter","chives","salt","cheese"],
   steps:["Whisk eggs thoroughly with a pinch of salt.","Melt butter in a nonstick pan over medium-low heat.","Pour in eggs, stirring gently with a spatula as they set.","Sprinkle cheese and chives over one half.","Fold and slide onto a plate."],
   nutrition:{calories:310, protein:19, carbs:2, fat:25}},
 
  {id:23, name:"Grilled Halloumi & Veggie Skewers", icon:"🧀", color:"#F4B942", cuisine:"Mediterranean",
   tags:["dinner","lunch","quick"], time:22, difficulty:"Easy",
   ingredients:["halloumi","zucchini","bell pepper","red onion","olive oil","lemon","oregano"],
   steps:["Cube halloumi, zucchini, bell pepper and red onion.","Thread onto skewers, alternating pieces.","Brush with olive oil and sprinkle with oregano.","Grill, turning occasionally, until charred and cheese is golden.","Finish with a squeeze of lemon."],
   nutrition:{calories:400, protein:20, carbs:14, fat:29}},
 
  {id:24, name:"Beef & Broccoli Stir-Fry", icon:"🥩", color:"#E2542C", cuisine:"Asian",
   tags:["dinner","quick"], time:20, difficulty:"Medium",
   ingredients:["beef","broccoli","garlic","ginger","soy sauce","rice","sesame oil"],
   steps:["Slice beef thinly against the grain and sear in a hot pan.","Remove beef, then stir-fry broccoli with garlic and ginger.","Return beef to the pan with soy sauce and sesame oil.","Toss everything together for 2 minutes.","Serve over rice."],
   nutrition:{calories:480, protein:34, carbs:32, fat:23}},
 
  {id:25, name:"Butternut Squash Soup", icon:"🎃", color:"#FF7A30", cuisine:"American",
   tags:["lunch","dinner","vegan"], time:35, difficulty:"Easy",
   ingredients:["butternut squash","onion","garlic","vegetable broth","coconut milk","nutmeg","olive oil"],
   steps:["Roast cubed squash with olive oil until caramelized.","Sauté onion and garlic in a large pot until soft.","Add roasted squash and broth, simmering 15 minutes.","Blend until smooth, then stir in coconut milk.","Season with nutmeg and serve warm."],
   nutrition:{calories:280, protein:5, carbs:38, fat:13}},
 
  {id:26, name:"Caprese Stuffed Avocado", icon:"🥑", color:"#7FA36F", cuisine:"Italian",
   tags:["lunch","quick"], time:10, difficulty:"Easy",
   ingredients:["avocado","tomato","mozzarella","basil","balsamic vinegar","olive oil"],
   steps:["Halve and pit the avocado.","Dice tomato and mozzarella, tossing with torn basil.","Spoon the mixture into the avocado halves.","Drizzle with olive oil and balsamic vinegar."],
   nutrition:{calories:340, protein:12, carbs:14, fat:27}},
 
  {id:27, name:"Sticky Korean Gochujang Cauliflower", icon:"🌸", color:"#E2542C", cuisine:"Korean",
   tags:["dinner","vegan"], time:35, difficulty:"Medium",
   ingredients:["cauliflower","gochujang","garlic","honey","soy sauce","sesame oil","scallion","rice"],
   steps:["Toss cauliflower florets in cornstarch and roast until crisp.","Whisk gochujang, garlic, honey, soy sauce and sesame oil into a glaze.","Toss the roasted cauliflower in the glaze.","Return to the oven for a final caramelizing bake.","Garnish with scallion and serve over rice."],
   nutrition:{calories:350, protein:8, carbs:56, fat:11}},
 
  {id:28, name:"Classic Margherita Flatbread", icon:"🍕", color:"#E2542C", cuisine:"Italian",
   tags:["dinner","lunch","quick"], time:18, difficulty:"Easy",
   ingredients:["flatbread","tomato","mozzarella","basil","olive oil","garlic"],
   steps:["Brush flatbread with olive oil and a scrape of garlic.","Top with sliced tomato and mozzarella.","Bake until the cheese is bubbling and edges are crisp.","Finish with fresh basil leaves."],
   nutrition:{calories:420, protein:18, carbs:46, fat:19}},
 
  {id:29, name:"Maple Cinnamon Baked Oats", icon:"🥣", color:"#F4B942", cuisine:"American",
   tags:["breakfast"], time:30, difficulty:"Easy",
   ingredients:["oats","milk","eggs","maple syrup","cinnamon","banana","walnuts"],
   steps:["Mash banana and whisk with milk, eggs, maple syrup and cinnamon.","Stir in oats until evenly combined.","Pour into a baking dish and top with walnuts.","Bake until set and golden on top, about 22 minutes."],
   nutrition:{calories:370, protein:13, carbs:52, fat:12}},
 
  {id:30, name:"Seared Scallops with Lemon Butter", icon:"🦪", color:"#F4B942", cuisine:"French",
   tags:["dinner"], time:15, difficulty:"Hard",
   ingredients:["scallops","butter","garlic","lemon","parsley","white wine"],
   steps:["Pat scallops very dry and season lightly.","Sear in a hot pan for 90 seconds per side until golden.","Remove scallops, then deglaze the pan with white wine.","Whisk in butter, garlic and lemon juice.","Spoon the sauce over the scallops and garnish with parsley."],
   nutrition:{calories:310, protein:24, carbs:6, fat:20}},
 
  {id:31, name:"Vegan Buddha Bowl", icon:"🥙", color:"#7FA36F", cuisine:"Fusion",
   tags:["lunch","vegan"], time:25, difficulty:"Easy",
   ingredients:["quinoa","chickpeas","kale","carrot","avocado","tahini","lemon"],
   steps:["Cook quinoa according to package instructions.","Roast chickpeas and carrot until golden and tender.","Massage kale with a little olive oil and lemon.","Arrange quinoa, chickpeas, carrot, kale and avocado in a bowl.","Drizzle with tahini thinned with lemon and water."],
   nutrition:{calories:470, protein:16, carbs:58, fat:20}},
 
  {id:32, name:"Blueberry Lemon Yogurt Parfait", icon:"🍧", color:"#7FA36F", cuisine:"American",
   tags:["breakfast","dessert","quick"], time:6, difficulty:"Easy",
   ingredients:["yogurt","blueberries","honey","granola","lemon"],
   steps:["Zest a little lemon into the yogurt and stir with honey.","Layer yogurt, blueberries and granola in a glass.","Repeat layers and top with a few extra berries."],
   nutrition:{calories:290, protein:14, carbs:41, fat:8}},
];
 
let pantry = [];
let favorites = new Set();
let activeFilter = 'all';
let view = 'search';
 
function norm(s){ return s.trim().toLowerCase(); }
 
function addIngredient(){
  const input = document.getElementById('ingInput');
  const val = norm(input.value);
  if(val && !pantry.includes(val)){
    pantry.push(val);
    render();
  }
  input.value='';
  input.focus();
}
function quickAdd(name){
  if(!pantry.includes(name)){ pantry.push(name); render(); }
}
function removeIngredient(name){
  pantry = pantry.filter(i => i!==name);
  render();
}
function toggleFilter(tag){
  activeFilter = tag;
  render();
}
function setView(v){
  view = v;
  document.getElementById('tab-search').classList.toggle('active', v==='search');
  document.getElementById('tab-favs').classList.toggle('active', v==='favs');
  document.getElementById('heroSection').style.display = v==='search' ? '' : 'none';
  document.querySelector('.filters').style.display = v==='search' ? '' : 'none';
  render();
}
function toggleFavorite(id, evt){
  if(evt) evt.stopPropagation();
  if(favorites.has(id)) favorites.delete(id); else favorites.add(id);
  render();
  if(document.getElementById('modalOverlay').classList.contains('open')) openModal(id);
}
 
function scoreRecipe(r){
  if(pantry.length===0) return {match:0, count:0};
  const total = r.ingredients.length;
  const have = r.ingredients.filter(ing => pantry.some(p => ing.includes(p) || p.includes(ing))).length;
  return {match: Math.round((have/total)*100), count: have};
}
 
function matchColor(pct){
  if(pct>=70) return 'var(--sage)';
  if(pct>=40) return 'var(--gold)';
  return 'var(--tomato)';
}
 
function renderChips(){
  const row = document.getElementById('chipRow');
  row.innerHTML = pantry.map(p => `
    <div class="ing-chip">${p}<button onclick="removeIngredient('${p.replace(/'/g,"\\'")}')">✕</button></div>
  `).join('');
}
 
function getFilteredRecipes(){
  let list = view==='favs' ? RECIPES.filter(r => favorites.has(r.id)) : RECIPES.slice();
  if(activeFilter !== 'all'){
    if(activeFilter === 'quick') list = list.filter(r => r.time <= 20);
    else list = list.filter(r => r.tags.includes(activeFilter));
  }
  if(view==='search' && pantry.length>0){
    list = list.map(r => ({...r, ...scoreRecipe(r)}));
    list.sort((a,b) => (b.match - a.match) || (b.count - a.count));
  }
  return list;
}
 
function cardHTML(r){
  const scored = pantry.length>0 && view==='search';
  const {match=0, count=0} = scored ? scoreRecipe(r) : {};
  const isFav = favorites.has(r.id);
  const missing = r.ingredients.length - count;
  const ingPreview = r.ingredients.slice(0,4).map(ing => {
    const has = pantry.some(p => ing.includes(p) || p.includes(ing));
    return has ? `<b>${ing}</b>` : ing;
  }).join(', ') + (r.ingredients.length>4 ? '…' : '');
 
  return `
  <div class="rcard" onclick="openModal(${r.id})">
    ${scored && match>=80 ? `<div class="pick-tag">✨ CHEF'S PICK</div>` : ''}
    <div class="rcard-inner">
      <div class="pin"></div>
      <div class="rcard-top">
        <div class="rcard-icon" style="background:${r.color}22;">${r.icon}</div>
        ${scored ? `<div class="match-badge" style="background:${matchColor(match)};">${match}%</div>` : ''}
      </div>
      <div class="rcard-title">${r.name}</div>
      <div class="rcard-meta"><span>⏱ ${r.time} min</span><span>${r.difficulty}</span></div>
      <div class="rcard-tags">${r.tags.map(t=>`<span>${t}</span>`).join('')}</div>
      <div class="rcard-ingline">${ingPreview}</div>
      <div class="rcard-bottom">
        <div class="nutri-mini"><span>${r.nutrition.calories} kcal</span><span>${r.nutrition.protein}g protein</span></div>
        <button class="heart-btn ${isFav?'active':''}" onclick="toggleFavorite(${r.id}, event)">${isFav?'❤️':'🤍'}</button>
      </div>
    </div>
  </div>`;
}
 
function render(){
  renderChips();
  document.getElementById('favCount').textContent = favorites.size;
  const list = getFilteredRecipes();
  const grid = document.getElementById('grid');
  const empty = document.getElementById('emptyState');
  const title = document.getElementById('resultsTitle');
  const count = document.getElementById('resultsCount');
 
  if(view==='favs'){
    title.textContent = 'Your favorites';
  } else {
    title.textContent = pantry.length>0 ? 'Best matches for your pantry' : 'Suggestions for you';
  }
  count.textContent = list.length ? `${list.length} recipe${list.length===1?'':'s'}` : '';
 
  if(list.length===0){
    grid.style.display='none';
    empty.style.display='block';
    document.getElementById('emptyMsg').textContent = view==='favs'
      ? "You haven't saved any recipes yet. Tap the heart on a card to keep it here."
      : "No recipes match that filter yet. Try a different tag or add more ingredients.";
  } else {
    grid.style.display='grid';
    empty.style.display='none';
    grid.innerHTML = list.map(cardHTML).join('');
  }
}
 
function openModal(id){
  const r = RECIPES.find(x=>x.id===id);
  const isFav = favorites.has(id);
  const n = r.nutrition;
  const maxCal = 700;
  const bars = [
    {label:'Calories', val:n.calories, max:maxCal, unit:'kcal', color:'var(--tomato)'},
    {label:'Protein', val:n.protein, max:45, unit:'g', color:'var(--sage)'},
    {label:'Carbs', val:n.carbs, max:85, unit:'g', color:'var(--gold)'},
    {label:'Fat', val:n.fat, max:30, unit:'g', color:'var(--orange)'},
  ];
  const modal = document.getElementById('modal');
  modal.innerHTML = `
    <button class="modal-close" onclick="closeModal()">✕</button>
    <div class="modal-head">
      <div class="modal-icon" style="background:${r.color}22;">${r.icon}</div>
      <div>
        <h2>${r.name}</h2>
        <div class="meta"><span>⏱ ${r.time} min</span><span>${r.difficulty}</span><span>${r.cuisine}</span></div>
      </div>
    </div>
    <div class="modal-body">
      <div>
        <div class="modal-section">
          <h4>Ingredients</h4>
          <ul class="ing-list">
            ${r.ingredients.map(ing=>{
              const has = pantry.some(p => ing.includes(p) || p.includes(ing));
              return `<li class="${has?'have':'missing'}">${ing}</li>`;
            }).join('')}
          </ul>
        </div>
        <button class="modal-fav ${isFav?'active':''}" onclick="toggleFavorite(${r.id})">${isFav ? '❤️ Saved to favorites' : '🤍 Save to favorites'}</button>
      </div>
      <div>
        <div class="modal-section">
          <h4>Method</h4>
          <ol class="steps">${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol>
        </div>
        <div class="modal-section" style="margin-top:20px;">
          <h4>Nutrition (per serving)</h4>
          <div class="nutri-bars">
            ${bars.map(b=>`
              <div class="nutri-bar-row">
                <div class="nutri-bar-label"><span>${b.label}</span><span>${b.val}${b.unit}</span></div>
                <div class="nutri-bar-track"><div class="nutri-bar-fill" style="width:${Math.min(100,(b.val/b.max)*100)}%; background:${b.color};"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  document.getElementById('modalOverlay').classList.add('open');
}
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
}
document.addEventListener('keydown', e => { if(e.key==='Escape') closeModal(); });
 
render();