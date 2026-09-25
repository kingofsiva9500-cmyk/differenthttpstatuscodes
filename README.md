# 🌐 HTTP Status Code Learning

A simple and interactive frontend project for learning **HTTP status codes**.

Users can enter different HTTP status codes, and the application displays the corresponding response image.

## 📌 About the Project

HTTP status codes are responses sent by a server to indicate the result of a client's request.

This project provides a simple way to explore different HTTP status codes by entering the code in the input field.

For example, users can enter:

```text
200
201
301
302
400
401
403
404
500
502
503
```

The application creates the corresponding image URL and displays the response image.

## ✨ Features

* 🔎 Search different HTTP status codes
* 🖼️ Display the corresponding status code image
* ⚡ Dynamic image loading using JavaScript
* 📱 Responsive design
* 🎨 Simple user interface
* 🔘 Font Awesome search icon
* ⌨️ Input-based interaction

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript
* Font Awesome

## 🚀 How It Works

1. Enter an HTTP status code in the input box.
2. Click the search button.
3. JavaScript gets the entered status code.
4. The status code is added to the image URL.
5. The image source is updated.
6. The corresponding status code image is displayed.

### Example

If the user enters:

```text
200
```

JavaScript creates:

```text
https://http.dog/200.jpg
```

If the user enters:

```text
500
```

JavaScript creates:

```text
https://http.dog/500.jpg
```

The same process works for other available HTTP status codes.

## 💻 JavaScript

```javascript
const input = document.getElementById("input");
const search = document.getElementById("search");
const newimg = document.getElementById("image");

search.addEventListener("click", function () {

    const httpvalue = input.value.trim();

    if (httpvalue === "") {
        return;
    }

    const value = `https://http.dog/${httpvalue}.jpg`;

    newimg.src = value;
});
```

## 📚 What I Learned

This project helped me practice:

* `getElementById()`
* `addEventListener()`
* Reading input using `.value`
* `trim()`
* Template literals
* Changing an image using `.src`
* Dynamic URLs
* CSS Flexbox
* CSS Media Queries
* Responsive web design

## 📱 Responsive Design

The project is designed to work on both desktop and smaller mobile screens using CSS media queries.

```css
@media(max-width:500px) {
    /* Responsive styles */
}
```

## 🎯 Purpose

The main purpose of this project is to practice **HTML, CSS, JavaScript, DOM manipulation, events, and HTTP status code concepts** through a simple interactive application.

## 👨‍💻 Author

**Sivagiri J**
