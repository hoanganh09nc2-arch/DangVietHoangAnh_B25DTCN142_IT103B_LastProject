const el = {
  name: document.getElementById("iName"),
  price: document.getElementById("iPrice"),
  stock: document.getElementById("iStock"),
  tbody: document.getElementById("tbody"),
  empty: document.getElementById("emptyState"),
  total: document.getElementById("totalBadge"),
  formTitle: document.getElementById("formTitle"),
  btnSubmit: document.getElementById("btnSubmit"),
  search: document.getElementById("searchInput")
};

let products = [];


let isEdit = false;

let editId = null;

window.onload = () => {
  let data = localStorage.getItem("products");
  products = data ? JSON.parse(data) : getDefaultProducts();
  renderTable();
};

function getDefaultProducts() {
  return [
    { id: 1, name: "Laptop Dell XPS 13", price: 28500000, stock: 12 },
    { id: 2, name: "Chuột Logitech MX Master", price: 1850000, stock: 34 },
    { id: 3, name: "Bàn phím Keychron K2", price: 2200000, stock: 7 },
    { id: 4, name: "Áo thun Basic Uniqlo", price: 390000, stock: 0 },
    { id: 5, name: "Cà phê rang xay 500g", price: 185000, stock: 58 },
  ];
};

const formatPrice = (num) => {
  return num.toLocaleString("vi-VN") + " đ";
};

const saveData = () => {
  localStorage.setItem("products", JSON.stringify(products));
};



function validate(name, price, stock) {
  if (name.trim() === "") {
    alert("Nhập tên!");
    return false;
  };

  let isDuplicate = products.some((p) => 
    p.name.toLowerCase() === name.toLowerCase() && p.id !== editId
  );

  if (isDuplicate) {
    alert("Tên bị trùng!");
    return false;
  };

  if (price <= 0 || isNaN(price)) {
    alert("Giá > 0!");
    return false;
  };

  if (!Number.isInteger(stock) || stock < 0) {
    alert("Tồn kho phải >= 0!");
    return false;
  };

    return true;
}

function addProduct(name, price, stock) {
  let newId = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;

  let newProduct = {
      id: newId,
      name, 
      price, 
      stock,
  };

    products.push(newProduct);
    alert("Thêm thành công");
  }

function updateProduct(name, price, stock) {
  products.forEach((p) => {
    if (p.id === editId) {
      p.name = name;
      p.price = price;
      p.stock = stock;
    }
  });

  alert("Cập nhật thành công");
}

function deleteProduct(id) {
  let check = confirm("Bạn có chắc muốn xóa không?");

  if (check) {
    products = products.filter((p) => p.id !== id);

    alert("Xóa thành công");

    saveData();
    renderTable();
  }
}

function renderTable() {
  let html = "";
  let keyword = el.search.value.toLowerCase();

  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(keyword)
  );

  filtered.forEach((p) => {
    html += `
      <tr>
        <td>${p.id}</td>
        <td>${p.name}</td>
        <td>${formatPrice(p.price)}</td>
        <td>${p.stock}</td>
        <td>
          <button onclick="editProduct(${p.id})">Sửa</button>
          <button onclick="deleteProduct(${p.id})">Xóa</button>
        </td>
      </tr>
    `;
  });

  el.tbody.innerHTML = html;
  el.total.innerText = filtered.length;

  el.empty.style.display = filtered.length === 0 ? "block" : "none";
};

function editProduct(id) {
  let product = products.find((p) => p.id === id);

  if (product) {
    el.name.value = product.name;
    el.price.value = product.price;
    el.stock.value = product.stock;

    isEdit = true;
    editId = id;

    el.formTitle.innerText = "Sửa sản phẩm";
    el.btnSubmit.innerText = "Cập nhật";

  };
};

el.btnSubmit.onclick = () => {
  let name = el.name.value;
  let price = Number(el.price.value);
  let stock = Number(el.stock.value);

  if (!validate(name, price, stock)) return;

  if (isEdit) {
    updateProduct(name, price, stock);
  } else {
    addProduct(name, price, stock);
  }

  saveData();
  renderTable();

  el.name.value = "";
  el.price.value = "";
  el.stock.value = "";

  isEdit = false;
  editId = null;

  el.formTitle.innerText = "Thêm sản phẩm";
  el.btnSubmit.innerText = "Thêm";
};

el.search.oninput = () => {
  renderTable();
};