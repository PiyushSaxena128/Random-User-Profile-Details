function getUsers() {
    fetch("https://randomuser.me/api/?results=5")
        .then((rawdata) => rawdata.json())
        .then((data) => {

            // container select karo
            let container = document.querySelector(".container");
            container.innerHTML = "";
            data.results.forEach((users) => {
                

                // card create karo
                let card = document.createElement("div");
                card.classList.add("card");

                // image create karo
                let img = document.createElement("img");
                img.setAttribute("src", users.picture.large);
                img.setAttribute("alt", "user");

                // name
                let name = document.createElement("h2");
                name.innerText = users.name.first + " " + users.name.last;

                // role
                let role = document.createElement("h4");
                role.innerText = "Frontend Developer";

                // bio
                let bio = document.createElement("p");
                bio.innerText = "Loves building UI and working with JavaScript.";

                // sabko card me add karo
                card.appendChild(img);
                card.appendChild(name);
                card.appendChild(role);
                card.appendChild(bio);

                // card ko container me add karo
                container.appendChild(card);
            });
        })

}
getUsers();
document.querySelector(".reset-btn").addEventListener("click",function(){
    getUsers();
});
