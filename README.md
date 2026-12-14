// Тесты на Playwright
 
Тестирую сайт Википедии (https://en.wikipedia.org)
 
Что проверяется
1 главная открывается и на ней есть слово Wikipedia
2 ищу Moscow через поиск открывается статья про Москву
3 жму на Talk перекидывает на страницу обсуждения
 
// Запуск
```
npm install
npx playwright install
npx playwright test
```
// Результат
 
![тесты прошли](screenshot.png)
 