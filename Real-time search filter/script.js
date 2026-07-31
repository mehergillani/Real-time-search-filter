const users = [
  {
    name: "Zain Gillani",
    pic : "https://images.unsplash.com/photo-1784744847844-7990d7da0e15?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Frontend Developer and JavaScript Learner."
  },
  {
    name: "Ali Khan",
    pic : "https://images.unsplash.com/photo-1763333869217-42aeeeacccae?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Passionate Web Designer who loves creating modern websites."
  },
  {
    name: "Sara Ahmed",
    pic : "https://images.unsplash.com/photo-1784050976658-8f60b6bc9b8e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "UI/UX Designer with a creative mindset."
  },
  {
    name: "Ahmed Raza",
    pic : "https://plus.unsplash.com/premium_photo-1781636233496-0b8b7760f0cb?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Full Stack Developer interested in React and Node.js."
  },
    {
    name: "Ayesha Malik",
    pic : "https://images.unsplash.com/photo-1784729891999-cb51faad654c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Content Writer and social media manager."
  },
  {
    name: "Bilal Hussain",
    pic : "https://plus.unsplash.com/premium_photo-1784221183184-f2e2cc987e7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Backend Developer specializing in PHP and MySQL."
  },
  {
    name: "Hassan Ali",
    pic : "https://images.unsplash.com/photo-1784729891226-b28d7f1a9e9b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Mobile App Developer with experience in Flutter."
  },
  {
    name: "Mariam Khan",
    pic : "https://images.unsplash.com/photo-1784755781063-316bca7737b8?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Computer Science student passionate about AI."
  },
  {
    name: "Daniyal Ahmed",
    pic : "https://plus.unsplash.com/premium_photo-1784683379918-1cf18c39578f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyNXx8fGVufDB8fHx8fA%3D%3D",
    bio: "React Developer building fast and responsive web apps."
  },
  {
    name: "Subhan Iqbal",
    pic : "https://images.unsplash.com/photo-1781817388692-55c1554c40b1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio: "Cybersecurity enthusiast and ethical hacking learner."
  },
  {
    name : "laiba gillani",
    pic : "https://images.unsplash.com/photo-1773332585956-2d0e8ac80cb6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    bio : "CSS student and i love her"
  }
];


function showusers(array){
    array.forEach(users => {
        // Create card
const card = document.createElement("div");
card.className = "card";

// Create image
const img = document.createElement("img");
img.src = users.pic;
img.alt = "";
img.className = "big-img";

// Create blurred layer
const blurredLayer = document.createElement("div");
blurredLayer.style.backgroundImage = `url(${users.pic})`;
blurredLayer.className = "blurred-layer";

// Create content container
const content = document.createElement("div");
content.className = "content";

// Create heading
const h3 = document.createElement("h3");
h3.textContent = users.name ;

// Create paragraph
const p = document.createElement("p");
p.textContent = users.bio ;


// Append elements
content.appendChild(h3);
content.appendChild(p);

card.appendChild(img);
card.appendChild(blurredLayer);
card.appendChild(content);

// Add card to the page
document.querySelector(".cards").appendChild(card);

});

}

showusers(users);






let inp = document.querySelector(".inp");

inp.addEventListener("input", function () {
    let newusers = users.filter((user) => {
        return user.name.toLowerCase().includes(inp.value.toLowerCase());
    });

    let cards = document.querySelector(".cards");
    cards.innerHTML = "";

    if (newusers.length > 0) {
        showusers(newusers);
    } else {
        cards.innerHTML = `
            <h2 style="color:white; text-align:center; width:100%;">
                something wrong
            </h2>
        `;
    }
});