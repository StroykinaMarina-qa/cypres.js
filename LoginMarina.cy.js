describe('Тесты авторизации', function () {
    it('Позитивный кейс авторизации', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('german@dolnikov.ru'); // найти поле логин и ввести логин
        cy.get('#pass').type('qa_one_love1'); // найти поле пароль и ввести правильный пароль
        cy.get('#loginButton').click(); // нажать кнопку входа
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); // проверить успешность авторизации
        cy.get('#messageHeader').should('be.visible'); // текст есть и он виден пользователю
        cy.get('#exitMessageButton > .exitIcon').should('be.visible'); // проверка наличия иконки выхода и ее видимость
    });
 it('Восстановление пароля', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#forgotEmailButton').click(); //найти кнопку Забыли пароль и нажимаем на нее
        cy.get('#mailForgot').type('german@dolnikov.ru'); //находим поле е-маил и вводим е-маил
        cy.get('#restoreEmailButton').click(); //найти кнопку отправить код и нажать на нее
        cy.get('#messageHeader').contains('Успешно отправили пароль на e-mail'); 
        cy.get('#messageHeader').should('be.visible'); //текст есть и он видимый
        cy.get('#exitMessageButton > .exitIcon').click(); //есть кнопка крестика и она видима
    });
    it('Неправильный пароль', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('german@dolnikov.ru'); // найти поле логин и ввести логин
        cy.get('#pass').type('qa_one_love222'); // найти поле пароль и ввести неправильный пароль
        cy.get('#loginButton').click(); // найти кнопку войти и нажать ее
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#messageHeader').should('be.visible');//текст есть и он видимый
        cy.get('#exitMessageButton > .exitIcon').click(); //есть кнопка крестика и она видима
    });
    it('Неправильный логин', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('erman@dolnikov.ru'); // найти поле логин и ввести неправильный логин
        cy.get('#pass').type('qa_one_love1'); // найти поле пароль и ввести правильный пароль
        cy.get('#loginButton').click(); // найти кнопку войти и нажать ее
        cy.get('#messageHeader').contains('Такого логина или пароля нет');
        cy.get('#messageHeader').should('be.visible');//текст есть и он видимый
        cy.get('#exitMessageButton > .exitIcon').click(); //есть кнопка крестика и она видима
    });
    it('Ошибка валидации, нет @ в почте', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('germandolnikov.ru'); // найти поле логин и ввести логин без @
        cy.get('#pass').type('qa_one_love1'); // найти поле пароль и ввести правильный пароль
        cy.get('#loginButton').click(); // найти кнопку войти и нажать ее
        cy.get('#messageHeader').contains('Нужно исправить проблему валидации');
        cy.get('#messageHeader').should('be.visible');//текст есть и он видимый
        cy.get('#exitMessageButton > .exitIcon').click(); //есть кнопка крестика и она видима
    });
it('Приведение к строчным буквам в логине', function () {
        cy.visit('https://login.qa.studio');
        cy.get('#mail').type('GerMan@Dolnikov.ru'); // найти поле логин и ввести логин GerMan@Dolnikov.ru
        cy.get('#pass').type('qa_one_love1'); // найти поле пароль и ввести правильный пароль
        cy.get('#loginButton').click(); // найти кнопку войти и нажать ее
        cy.get('#messageHeader').contains('Авторизация прошла успешно'); 
        cy.get('#messageHeader').should('be.visible');//текст есть и он видимый
        cy.get('#exitMessageButton > .exitIcon').click(); //есть кнопка крестика и она видима
});
it('Покупка Аватара', function () {
        cy.visit('https://pokemonbattle.ru/login');
        cy.get('#k_email').type('USER_LOGIN'); // найти поле логин и ввести правильный логин
        cy.get('#k_password').type('USER_PASSWORD'); // найти поле пароль и ввести правильный пароль
        cy.get('.MuiButton-root').click(); // найти кнопку войти и нажать ее
        cy.get('.header_card_trainer').click(); // найти кнопку карточка тренера и нажать ее
        cy.get('[data-qa="shop"]').click(); // найти кнопку смена аватара и нажать ее
        cy.get('.available > button').first().click();
        cy.get('.payment_form_card_form > :nth-child(2) > .style_1_base_input').type('4111 1111 1111 1111'); //найти поле номер карты и ввести его
        cy.get(':nth-child(1) > .style_1_base_input').type('12/34'); //ввести срок действия
        cy.get('.payment_form_card_form_inputs > :nth-child(2) > .style_1_base_input').type('cvv 125'); //ввести код cvv 125
        cy.get('.payment_form_card_form_input_last > .style_1_base_input').type('Marina Stroykina'); //ввести имя
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click() //найти кнопку оплатить и нажать на нее
        cy.get('.style_1_base_input').type('56456'); //вводим код из смс
        cy.get('.style_1_base_button_payment_body > .style_1_base_button_payment').click() //найти кнопку оплатить и нажать на нее
        cy.get('.payment_status_top_title').contains('Покупка прошла успешно'); //нужный тект появился
        cy.get('.payment_status_top_title').should('be.visible'); //текст есть и он видимый


})
})