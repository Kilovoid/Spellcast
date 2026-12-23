"use strict";
//Здесь лежит код для отображения галки при нажатии на кнопку "Проверить".
//Отдельно, так как index.html не подсказывает ts синтаксис.
//Скрипты и впредь будут писаться отдельно в VS Code, а затем связываться с проектом в Visual Studio.
Object.defineProperty(exports, "__esModule", { value: true });
const button = document.getElementById('check');
const mark = document.getElementById('checkmark');
//Нужно проверить на null, так как TS ругается на возможный null.
if (button && mark) {
    button.addEventListener('click', () => { mark.classList.add('show'); });
}
//# sourceMappingURL=checkmark.js.map