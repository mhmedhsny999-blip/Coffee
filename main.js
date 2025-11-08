
    // مصفوفة المنتجات
    var products = [
      {name:"قهوة تركي", id:"C001", price:50, img:"https://www.almowaten.net/wp-content/uploads/2020/09/%D9%82%D9%87%D9%88%D8%A9-%D8%AA%D8%B1%D9%83%D9%8A%D8%A9-%D9%85%D8%AD%D9%85%D8%AF-%D8%A7%D9%81%D9%86%D8%AF%D9%8A.jpg"},
      {name:"قهوة عربية", id:"C002", price:60, img:"https://cdn.arabsstock.com/uploads/images/65007/arabic-coffee-pot-with-two-preview-65007.jpg"},
      {name:"إسبريسو", id:"C003", price:70, img:"https://upload.wikimedia.org/wikipedia/commons/4/45/A_small_cup_of_coffee.JPG"},
      {name:"كابتشينو", id:"C004", price:65, img:"https://icona.almasryalyoum.com/wp-content/uploads/2022/05/%D8%A7%D9%84%D9%83%D8%A7%D8%A8%D8%AA%D8%B4%D9%8A%D9%86%D9%88-%D9%81%D9%8A-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA.jpg"},
      {name:"لاتيه", id:"C005", price:55, img:"https://mayarcoffee.com/wp-content/uploads/2021/02/IMG-20230106-WA0036.jpg"}
    ];

    // عرض المنتجات
    function showProducts() {
      var output = "";
      for (var p of products) {
        output += `
          <div class='card'>
            <img src='${p.img}' width='150'><br>
            <b>${p.name}</b><br>
            ID: ${p.id}<br>
            السعر: ${p.price} جنيه
          </div>`;
      }
      document.getElementById("products").innerHTML = output;
    }

    // توليد ID جديد تلقائي
    function generateNextID() {
      if (products.length === 0) return "C001";
      var lastID = products[products.length - 1].id;
      var num = parseInt(lastID.slice(1));
      return "C" + String(num + 1).padStart(3, "0");
    }

    // إضافة منتج جديد
    function addProduct() {
      var name = prompt("أدخل اسم المنتج:");
      if (!name) return alert("الاسم مطلوب!");
      var price = prompt("أدخل السعر:");
      if (isNaN(price) || price === "") return alert("يجب إدخال رقم صحيح!");
      var img = prompt("أدخل رابط صورة المنتج:");
      var id = generateNextID();

      products.push({name, id, price, img});
      showProducts();
      alert("تمت إضافة المنتج برقم: " + id);
    }

    // حذف منتج مع التحقق من وجوده
    function deleteProduct() {
      var id = prompt("أدخل رقم المنتج (ID) لحذفه:");
      var index = products.findIndex(p => p.id === id);

      if (index === -1) {
        alert("❌ المنتج غير موجود!");
      } else {
        products.splice(index, 1);
        showProducts();
        alert("✅ تم حذف المنتج بنجاح!");
      }
    }

    // عرض أولي
    showProducts();