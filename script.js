
const siteName = document.getElementById('site-name');
const adminPanel = document.getElementById('admin-panel');
const adminSiteName = document.getElementById('admin-site-name');
const saveBtn = document.getElementById('save-changes');
const addBoxBtn = document.getElementById('add-box');
const container = document.getElementById('container');

let pressTimer;
siteName.addEventListener('mousedown', () => {
  pressTimer = setTimeout(() => {
    adminPanel.style.display = 'block';
    adminSiteName.value = siteName.textContent;
  }, 5000);
});
siteName.addEventListener('mouseup', () => clearTimeout(pressTimer));

saveBtn.addEventListener('click', () => {
  siteName.textContent = adminSiteName.value;
  adminPanel.style.display = 'none';
});

addBoxBtn.addEventListener('click', () => createBox());

function createBox(imgSrc = '', textVal = '') {
  const box = document.createElement('div');
  box.classList.add('box');
  box.innerHTML = `
    <div class="plus">+</div>
    <img src="${imgSrc}" alt="صورة" class="box-img" style="${imgSrc ? 'display:block' : 'display:none'}">
    <textarea placeholder="اكتب الموضوع هنا">${textVal}</textarea>
  `;
  container.appendChild(box);
  attachBoxEvents(box);
}

function attachBoxEvents(box) {
  const plus = box.querySelector('.plus');
  const img = box.querySelector('.box-img');
  const textarea = box.querySelector('textarea');

  plus.addEventListener('click', () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.onchange = e => {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        img.src = reader.result;
        img.style.display = 'block';
      };
      reader.readAsDataURL(file);
    };
    fileInput.click();
  });
}
