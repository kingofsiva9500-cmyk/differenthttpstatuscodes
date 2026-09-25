const input = document.getElementById("input");
const search = document.getElementById("search");
const newimg = document.getElementById("image");
const oldImage = newimg.src;
search.addEventListener("click", function () {

    const httpvalue = input.value;

       if (httpvalue === "") {
         newimg.src = oldImage;
        return;
    }
    const value = `https://http.dog/${httpvalue}.jpg`;

    newimg.src = value;

      newimg.style.display = "block";

});
