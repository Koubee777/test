    const btn = document.getElementById("shuffleBtn");
  
    btn.addEventListener("click", () => {
      //  Собираем все книги
      const allBooks = Array.from(document.querySelectorAll(".books_block__item"));
  
      //  Вырезаем их из DOM
      allBooks.forEach(el => el.parentNode.removeChild(el));
  
      //  Группируем по data-category
      const groups = {};
      const noCategory = [];
  
      allBooks.forEach(el => {
        const cat = el.dataset.category;
        if (cat) {
          if (!groups[cat]) groups[cat] = [];
          groups[cat].push(el);
        } else {
          noCategory.push(el);
        }
      });
  
      //  Функция перемешивания
      function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
      }
  
      //  Собираем новый порядок
      const sortedCategories = Object.keys(groups).map(Number).sort((a, b) => a - b);
  
      let newOrder = [];
      sortedCategories.forEach(cat => {
        newOrder = newOrder.concat(shuffle(groups[cat]));
      });
      newOrder = newOrder.concat(shuffle(noCategory));
  
      //  Контейнеры
      const leftBlock = document.querySelector(".books_block--left");
      const rightBlock = document.querySelector(".books_block--right");
      const listBlock = document.querySelector(".books_list");
  
      // Очищаем перед вставкой
      leftBlock.innerHTML = "";
      rightBlock.innerHTML = "";
      listBlock.innerHTML = "";
  
      //  Раскладываем книги по правилам
      if (newOrder.length > 0) {
        leftBlock.appendChild(newOrder[0]); // первая в левый блок
      }
      for (let i = 1; i <= 3 && i < newOrder.length; i++) {
        rightBlock.appendChild(newOrder[i]); // следующие 3 в правый блок
      }
      for (let i = 4; i < newOrder.length; i++) {
        listBlock.appendChild(newOrder[i]); // остальные в список
      }
    });
  