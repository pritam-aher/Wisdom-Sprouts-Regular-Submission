// Seed catalog. Changes made in the dashboard are stored in this browser.
const seedProducts = [
 ['Studio Headphones','Electronics',89,'🎧','Wireless over-ear headphones with soft cushions.'],
 ['Pocket Speaker','Electronics',49,'🔊','Portable speaker with warm, room-filling sound.'],
 ['Everyday Watch','Accessories',75,'⌚','A minimalist watch with an adjustable strap.'],
 ['Canvas Tote','Fashion',29,'👜','A durable canvas tote for daily essentials.'],
 ['Ceramic Mug','Home & Living',18,'☕','A glazed ceramic mug for slow mornings.'],
 ['Desk Lamp','Home & Living',45,'💡','Adjustable desk lighting with a warm glow.'],
 ['Classic Sneakers','Fashion',69,'👟','Comfortable everyday lace-up sneakers.'],
 ['Sunglasses','Accessories',32,'🕶️','Lightweight frames with tinted lenses.'],
 ['Travel Backpack','Accessories',59,'🎒','A roomy backpack with a padded laptop sleeve.'],
 ['Wireless Mouse','Electronics',25,'🖱️','A compact wireless mouse for your workspace.'],
 ['Cotton Shirt','Fashion',39,'👕','A soft cotton shirt with a relaxed fit.'],
 ['Table Clock','Home & Living',35,'🕰️','A simple decorative clock for any shelf.'],
 ['Notebook','Accessories',15,'📓','A ruled notebook with a sturdy cover.'],
 ['Desk Planter','Home & Living',24,'🪴','A ceramic planter for indoor greenery.'],
 ['Portable Charger','Electronics',38,'🔋','A convenient rechargeable power bank.'],
 ['Knit Beanie','Fashion',22,'🧢','A comfortable everyday knit cap.'],
 ['Camera','Electronics',129,'📷','A compact digital camera for everyday moments.'],
 ['Throw Cushion','Home & Living',27,'🛋️','A soft accent cushion for your living space.']
].map(([name,category,price,icon,description],i)=>({id:String(i+1),name,category,price,icon,description,rating:(4.2+(i%8)/10).toFixed(1),stock:12,featured:i<4,best:i>=4&&i<8,latest:i>=14}));
const categories=['Electronics','Fashion','Accessories','Home & Living'];
function getProducts(){return readStore('products',seedProducts)}
function saveProducts(items){writeStore('products',items)}

