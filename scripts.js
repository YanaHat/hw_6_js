/*Напишите ф-цию, которая должна проверить правильность ввода адреса
эл. почты, **__неиспользуя регулярные выражения__**. Почта верна при условии:

a. весь адрес не должен содержать русские буквы и спецсимволы, кроме
одной «собачки», знака подчеркивания, дефиса и точки, причем они не могут
быть первыми и последними в адресе, и идти подряд, например: «..», «@.»,
«.@» или «@@», «_@», «@-», «--» и т.п.

b. имя эл. почты (до знака @) должно быть длиной более 2 символов, причем
имя может содержать только буквы, цифры, нижнее подчеркивание и точку;

c. после последней точки и после @, домен верхнего уровня (ru, by, com и
т.п.) не может быть длиной менее 2 и более 11 символов.*/

function isValidEmail() {
    let email = prompt("Введите адрес электронной почты:");
    if (!email) return false;

    email = email.toLowerCase();
    let allowed = "abcdefghijklmnopqrstuvwxyz0123456789._-@";

    // Проверка на недопустимые символы и кириллицу
    for (let i = 0; i < email.length; i++) {
        let ch = email[i];
        let isAllowed = false;

        for (let j = 0; j < allowed.length; j++) {
        if (ch == allowed[j]) {
            isAllowed = true;
            break;
        }
        }

        if (!isAllowed) return false;

        let code = email.charCodeAt(i);
        if (code >= 1040 && code <= 1103) return false; 
    }

    // Проверка на одну "@" и её позицию
    let atCount = 0;
    let atIndex = -1;
    for (let i = 0; i < email.length; i++) {
        if (email[i] == "@") {
        atCount++;
        atIndex = i;
        }
    }
    if (atCount != 1 || atIndex == 0 || atIndex == email.length - 1) return false;

    // Проверка имени (до @)
    let name = "";
    for (let i = 0; i < atIndex; i++) {
        name += email[i];
    }
    if (name.length <= 2) return false;

    for (let i = 0; i < name.length; i++) {
        let ch = name[i];
        if (
        !(
            (ch >= "a" && ch <= "z") ||
            (ch >= "0" && ch <= "9") ||
            ch == "_" ||
            ch == "."
        )
        ) return false;
    }

    // Проверка на запрещённые пары символов
    let badPairs = [
        ["@", "@"], [".", "."], ["-", "-"], ["_", "_"],
        ["@", "."], [".", "@"], ["@", "-"], ["-", "@"],
        ["@", "_"], ["_", "@"]
    ];
    for (let i = 0; i < email.length - 1; i++) {
        for (let j = 0; j < badPairs.length; j++) {
            if (email[i] === badPairs[j][0] && email[i + 1] === badPairs[j][1]) {
                return false;
            }
        }
    }

    // Проверка на спецсимволы в начале и конце
    let specials = [".", "-", "_"];
    for (let i = 0; i < specials.length; i++) {
        if (email[0] == specials[i] || email[email.length - 1] == specials[i]) {
            return false;
        }
    }

    // Проверка домена (после @)
    let domain = "";
    for (let i = atIndex + 1; i < email.length; i++) {
        domain += email[i];
    }

    let lastDot = -1;
    for (let i = 0; i < domain.length; i++) {
        if (domain[i] == ".") lastDot = i;
    }

    if (lastDot == -1 || lastDot == domain.length - 1) return false;

    return true;
}

    let result = isValidEmail();
    console.log(result ? "Email корректен" : "Email некорректен");
