
// JSX - спосіб записати створення елементів яке дозволяє ніби написати одразу 
// розмітку - синтаксичний цукор (спец.синтаксис) - використовується найчастіше 
// в реальних розробках

// JSX (JavaScript XML) — це розширення синтаксису для JavaScript, яке дозволяє 
// писати HTML-подібну розмітку прямо всередині коду .js або .jsx. У ньому 
// створюються компоненти інтерфейсу в React.


// підключити реакт :
// 1. отриимати лінк по cdn (як fontawesome) https://legacy.reactjs.org/docs/cdn-links.html
// - вставити в head html перед нашим основним скриптом
// - це дасть нам доступ до функціоналу реакт і встановить звязки реакт з DOM(але не дасть плюшки JSX)

// 2. отримати лінк по cdn (як fontawesome)   https://babeljs.io/docs/babel-standalone/
// - вставити в head html після лінків по react але перед нашим основним скриптом
// - в наш основний скрипт додати атрибут type="text/babel" - щоб скрипт прогнався через babel
// інакше він сам не спрацьовує
// Трансфайлер(транспілятор) - це засіб який переводить один вид синтаксису(новий) в інший(старий) (напр jsx в js)
// транспілятор напр: Babel: jsx => js

// 3. створюємо в розмітці елемент з id root для того щоб потім react міг додавати компоненти 
// безпосередньо в цей елемент

// Компонент, це цеглинка з якої складається вся сторінка яку можна перевикористовувати в будь якій частині сторінкаи
// при цьому вони можуть відрізнятись контентом, стилями, посилавнням, тощо.
// Компонент це функція або клас!

// тепер треба написати компонент через функцію:

// назва App це стандартна назва для головного компонента
// function App() {
//     // return обовязково - адже мета компонента це щось вивести на сторінку
//     // виводим розмітку
//     return <div title="Hello">Hello React</div>
// }
// тепер App треба вбудувати в сторінку
// для початку треба для react оголосити root- який буде точкою входу react в DOM, для цього:
// - оголосити змінну root
// - присвоїти їй метод ReactDOM.createRoot()
// - вказати в методі на отриманий елемент в розміці через getElementById()
// - таким чином ми отримуємо елемент з набором методів react
const root = ReactDOM.createRoot(document.getElementById('root'));

// Тепер щоб вбудувати елемент на сторінку до root застосовуємо метод render()
// і вказуємо в дужках компонент який хочемо вбудувати в такому форматі <App/>
// в дужках можна вказувати і розмітку, але найчастіше нам потрібно буде саме компонент 

root.render(<App />);

                            // Стилі та вирази {} в JSX

// створимо компонент header до нашого застосунку

function Header() {
    // якщо те що в return  не влазить в один рядок то вміст треба огорнути в круглі дужки
    // інакше буде вважатись return undefined наче після return нічого нема і не забувати п ор круглі дужки
    // якщо рядків більше ніж один
    return (
        <header className="header">
            <h1>Page title</h1>
        </header>
    );
}

// щоб вбудувати Header в App треба змінити return в самому компоненті App
function App() {

    const isLight = true;  // змінна для перемикання теми для компоненту ThemeButton
    const greetingName = 'Anna';  // змінна для привітання компоненту Greeting

    // return обовязково має бути лише один компонент, якщо їх два чии більше як у цій функції
    // то треба огорнути одидва компонента додатковим контейнером, але проблема в тому, що у нас
    //  забруднюється розмітка і ми будемо мати купу зайвих обгорток. Тому замість тегів обгорток
    // краще використовувати React фрагменти
    // return (
    //     <div>
    //         <Header/> 
    //         <main title="Hello">Hello React</main>
    //     </div>
    // );

    // HTML ігнорує React фрагменти але їх достатньо для того, щоб пропустити два компоненти в одному return,
    // і робить нашу розмітку чистішою
    // скорочений синтаксис React фрагмента за пусті відкриваючі і закриваючі дужки для тегів:
        return (
        <>
            <Header/> 
            <Greeting isGreeting={true} userName={greetingName}/>
            <Greeting isGreeting={false} userName='Anna'/>
            <ThemeButton isLightTheme={isLight}/>
            <main title="Hello">Hello React</main>
            <UserInfo/>
            <NewsArticle/>
            <Footer/>
        </>
    );
}

// React fragment - це вбудований компонент, який дозволяє групувати кілька дочірніх елементів, 
// не додаючи додаткових (зайвих) вузлів до дерева DOM. Він використовується, оскільки компонент 
// React може повертати лише один кореневий елемент

function Footer() {
    return (
        <footer>
            <p>I am a footer</p>
            <p>About me</p>
        </footer>
    );
}

// Задаємо стилі - стилі прописуються в файлі styles.css
// додаємо клас до елементу прописуючи в тег атрибут className!!  не просто class як в HTML! 
// class => className = "class1 class2 class3" - якщо класів кілька то вказуємо їх через пробіл
// якщо прописати class - то стилі застосуються, але в консолі буде warning, треба писати className
// атрибути в JSX іменуються в camelCase
// імена властивостей інлайн стилів пишем в camelCase


// Якщо стилі постійні, статичні, то задаємо їх через className (це стрінг)
// Якщо стилі динамічні, прилітають з сервера тощо то задаємо їх як інлайн стилі (тут це обєкт а не рядок)


// створимо новий компонент і застосуємо до них стилі обома способами
// також дописуємо новий компонент в App щоб він виводився

function UserInfo() {
    // обєкт юзера що наче приходить з сервера
    const user = {
        name: 'Ivo',
        age: 25,
        imgSrc: 'data:image/jpeg;base64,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'
    }

    // створюємо обєкт стилів для інлайн стилізації(створюються динамічно в залежності від певних умов)
    const userNameStyle = {
        // значенням властивості може бути і функціональний вираз (ternary operator, математичні розрахунки, іншу функцію)
        // значенням властивості НЕ може бути класичнй if..else або цикл for
        color: user.age >= 18 ? 'blue' : 'green',
        // назви властивостей/ключі пишемо в camelCase
        backgroundColor: 'yellow'
    }

    // обовязково повертаємо саму розмітку!
    return (
        // навішуємо звичайні стилі через className на article
        // навішуємо інлайн стилі через атрибут style={посилаємось на обєкт стилів, або конкретну властивість}
        // у JSX {} як у прикладі нижче використовуються для того щоб вийти з JSX у звичайний JS, так ми можемо 
        // присвоювати значення атрибутам з змінних, обєктів, властивостей обєктів (щось трошки схоже на шаблонний літерал JS)
        <article className="userCard">
            <h2 style={userNameStyle}>{user.name}</h2>
            <img src={user.imgSrc} alt={user.name}/>
        </article>
    );
}


// Таск :Створити компонент article, додати в App, якщо новина хороша - то зелена, якщо погана то червона.

function NewsArticle () {
    const news = {title: 'Some news', body: "Something happened", isGood: true}
    const titleStyles = {
        backgroundColor: news.isGood ? 'green' : 'red'
    }
    return (
        <article style={titleStyles}>
            <h2>{news.title}</h2>
            <p>{news.body}</p>
        </article>
    )
}



                            // React props (пропси)

// Уявімо, що нам потрібно створити кнопку перемикання теми
// Якщо тема зараз світла, то на кнопці має бути напис Swith to dark
// Якщо тема зараз темна, то на кнопці має бути напис Swith to light

// в JSX для того щоб передати якусь інформацію в середину компонента неможна просто передати її як параметр
// у функцію! Тут інший синтаксис!
// в JSX "парамери" вписуються як власні атрибути до тегу, тому що синтаксис JSX схожий до розмітки, 
// Але порписуємо ми це в Компонент App для ибудовуваного компонента ThemeButton,напр:
// <ThemeButton isLightTheme ='light'/>  - якщо це стрінг
// <ThemeButton isLightTheme ={isLight}/>  - якщо це значення якоїсь змінної

// Далі в сам компонент ThemesButton в () типу параметри ми прописуємо props (properties)
// props - це обєкт в якому будуть зберігатись всі атрибути (налаштування які ми вказали в атрибутах)

// Тобто те що ми запаковуємо за допомогою синтаксису атрибутів насправді запаковується в обєкт!
// Таких атрибутів може бути багато і вони всі будуть запаковані в обєкт props

// props можна назвати як завгодно, але прийнято називати саме props

// також їх в круглих дужках можна одраpу деструктуризувати, а можна деструктурувати в тілі компонента

// Props це єдиний основний спосіб передачі даних від батьківського компонента до дочірнього за принципом водоспаду

// Створимо кнопку зі змінним надписом на ній
function ThemeButton (props) {
    // щоб не виводити постійно пропси в консоль можна перевіряти їх в DevTools-> Components-> 
    // обираєм потрібний компонент і дивимся props
    console.log('props :>> ', props);

    const {isLightTheme} = props;

    // задамо стилі, якщо тема світла то кнопка має бути біла а текст чорний
    // якщо тема темна, то кнопка має бути чорна а напис білий
    // інлайн стилі мають бути обовязково обєктом де властивості іменуються в camelCase
    const buttonStyle = {
        color:isLightTheme?'black':'white',
        backgroundColor:isLightTheme?'white':'black'
    };

    // неможан підставляти змінні з булевими значеннями, null або undefined бо react їх ігнорує і не рендерить
    // тобто підкладати змінні можна лише ті які мають реальне значення
    // також в JSX цілком нормально в середину рядка вкладати вираз - дууже схоже на шаблонні літерали jS
    return <button style={buttonStyle}>Switch to {isLightTheme ? 'dark' : 'light'}</button>
}

// Отже оскільки додавання компоненту прирівнюється до виклику функції але виглядає як розмітка то вона має певні особливості
// параметри додаються як атрибути, які запаковуються в обєкт props
// компонент приймає цей обєкт і використвує (через деструктуризацію,або крапкову нотацію)
// тобто дані передаються від батьківскього компонента до дочірнього через синтаксис атрибутів, які 
// доходять до дочірньго як обєкт props і далі ним використовуються


// Таск:
// Реалізувати компонент Greeting, який буде виводити рядок "Hello, IM'Я", де ім'я задане в App

// не забувати!! При деструктуризації props назва властивості повинна бути ідентичною тій що в обєкті
// function Greeting ({userName}) {
//     console.log(userName);
//     return <p>Hello, {userName}!</p>
// }

// Значеннями атрибутів компонента (тих що потім запаковуються в props) можуть бути стрінги, числа та JS вирази

// Щодо перевикористання компонетів, ми їх можемо параметризувати, тобто тепер можемо додавати в App
// багато разів компонент Greeting  з різними значеннями і вони всі виведуться і працюватимуть,
// напр так: 
    // <Greeting userName={greetingName}/>   -  через JS вираз (значення в змінній)
    // <Greeting userName='Anna'/>   -  через звичайний стрінг, буквально вказавши ім'я
// компонент не зламається!


// Таск:
// Доопрацювати компонент Greeting так, щоб коли юзер заходить то щоб казало Hello
// а коли виходить то щоб писало Bye

// спершу дописати в App компоненту Greeting атрибут isGreeting="true/false"
function Greeting ({userName, isGreeting}) {
    // розпакувати з props властивість isGreeting
    console.log(userName, isGreeting);
    // далі використовуємо змінну isGreeting
    return <p>{isGreeting ? 'Hello' : 'Good Bye'}, {userName}!</p>
}

