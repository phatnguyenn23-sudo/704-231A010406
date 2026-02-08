
console.log("Website loaded");

/***********************
 * BÀI 1 – CAROUSEL
 ***********************/
(function carouselModule() {
  const slides = document.getElementById("slides");
  if (!slides) return; // tránh lỗi khi file khác load JS

  let index = 0;
  const total = slides.children.length;
  let timer = null;

  function updateSlide() {
    slides.style.transform = `translateX(-${index * 100}%)`;
  }

  function next() {
    index = (index + 1) % total;
    updateSlide();
  }

  function prev() {
    index = (index - 1 + total) % total;
    updateSlide();
  }

  function startAuto() {
    timer = setInterval(next, 3000);
  }

  function stopAuto() {
    clearInterval(timer);
  }

  // Expose cho HTML
  window.next = next;
  window.prev = prev;

  // Tối ưu UX: hover thì dừng auto
  slides.addEventListener("mouseenter", stopAuto);
  slides.addEventListener("mouseleave", startAuto);

  startAuto();
})();


/***********************
 * BÀI 2 – TODO LIST
 ***********************/
(function todoModule() {
  const input = document.getElementById("taskInput");
  const list = document.getElementById("list");
  if (!input || !list) return;

  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function render() {
    list.innerHTML = "";
    tasks.forEach((task, i) => {
      const div = document.createElement("div");
      div.className = "task";

      div.innerHTML = `
        <span>${task}</span>
        <button data-edit="${i}">Sửa</button>
        <button data-delete="${i}">Xóa</button>
      `;
      list.appendChild(div);
    });
    save();
  }

  function addTask() {
    const value = input.value.trim();
    if (!value) return;
    tasks.push(value);
    input.value = "";
    render();
  }

  // Event delegation (tối ưu)
  list.addEventListener("click", (e) => {
    if (e.target.dataset.delete !== undefined) {
      tasks.splice(e.target.dataset.delete, 1);
      render();
    }
    if (e.target.dataset.edit !== undefined) {
      const i = e.target.dataset.edit;
      const newTask = prompt("Sửa công việc:", tasks[i]);
      if (newTask) {
        tasks[i] = newTask;
        render();
      }
    }
  });

  window.addTask = addTask;
  render();
})();

/*
***********************
 * BÀI 3 – GAME ĐOÁN SỐ
 ***********************/
(function gameModule() {
  const input = document.getElementById("guess");
  const message = document.getElementById("message");
  const countEl = document.getElementById("count");
  const firework = document.getElementById("firework");
  if (!input || !message) return;

  const secret = Math.floor(Math.random() * 100) + 1;
  let tries = 0;

  function check() {
    const value = Number(input.value);

    // Validate input
    if (!Number.isInteger(value) || value < 1 || value > 100) {
      message.textContent = "Vui lòng nhập số từ 1 đến 100";
      return;
    }

    tries++;
    countEl.textContent = `Số lần thử: ${tries}`;

    if (value > secret) {
      message.textContent = "Quá cao";
    } else if (value < secret) {
      message.textContent = "Quá thấp";
    } else {
      message.textContent = "🎉 Chính xác!";
      firework.innerHTML = "<div class='firework'></div>";
    }
  }

  window.check = check;
})();

