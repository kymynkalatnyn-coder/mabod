let total = 0;
let cart = [];

// دالة لإضافة عنصر إلى السلة
function addToCart(item, price) {
  cart.push({ name: item, price });
  total += price;
  renderCart();
}

// دالة لعرض السلة على الصفحة
function renderCart() {
  const list = document.getElementById('cart-items');
  list.innerHTML = '';

  cart.forEach(c => {
    let li = document.createElement('li');
    li.textContent = `${c.name} - ${c.price} دينار`;
    list.appendChild(li);
  });

  document.getElementById('total').textContent = `المجموع: ${total} دينار`;
}

// دالة إرسال الطلب (ممكن تربطها مع سيرفر C++)
function checkout() {
  if (cart.length === 0) {
    alert("السلة فارغة!");
    return;
  }

  // في حالة لم يكن لديك سيرفر، سنكتفي بعرض الفاتورة
  let orderSummary = "فاتورتك:\n";
  cart.forEach(c => {
    orderSummary += `- ${c.name}: ${c.price} دينار\n`;
  });
  orderSummary += `\nالمجموع الكلي: ${total} دينار`;

  alert(orderSummary);

  // تصفير السلة بعد الإرسال
  cart = [];
  total = 0;
  renderCart();
}
