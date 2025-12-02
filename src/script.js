// let theme = initTheme();

// const themeBtn = document.getElementById("themeChanger");

// themeBtn.onclick = () => {
//   if (theme === "white") {
//     theme = "dark";
//     localStorage.setItem("theme", JSON.stringify(theme));
//     themeBtn.src = "../images/moon.png";
//   } else {
//     theme = "white";
//     localStorage.setItem("theme", JSON.stringify(theme));
//     themeBtn.src = "../images/sun.png";
//   }
// };

// function initTheme() {
//   if (localStorage.getItem("theme")) {
//     return "white";
//   } else {
//     return JSON.stringify(localStorage.getItem("theme"));
//   }
// }

// createPost();

async function createPost(title, body) {
  try {
    if (title.trim().length === 0 || body.trim().length === 0) {
      throw new Error("");
    }

    const obj = {
      title,
      body,
    };

    const res = await fetch("http://localhost:3001/api/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(obj),
    });

    if (!res.ok) {
      throw new Error("Упс! Виникла якась помилка");
    }

    const post = await res.json();

    const postElement = document.createElement("div");
    postElement.className = "postDiv";

    postElement.innerHTML = ` 
      <h2>${post.title}<h2/>
      <p>${post.body}<p/>
      <p>${post.time}</p>
    `;
    mainDiv.appendChild(postElement);
  } catch (e) {
    console.log(e);
  }
}

const mainDiv = document.getElementById("main");

async function renderPosts() {
  const res = await fetch("http://localhost:3001/api/posts");

  if (!res.ok) {
    throw new Error("Щось не сталося не так!");
  }

  const postsArray = await res.json();

  postsArray.data.forEach((element) => {
    console.log(element);

    const div = document.createElement("div");
    div.className = "postDiv";
    console.log(element.time);
    div.innerHTML = `
      <h2>${element.title}</h2>
      <p>${element.body}</p>
      `;

    mainDiv.appendChild(div);
  });
}
createPost("Emir", "test 1 text");

renderPosts();
