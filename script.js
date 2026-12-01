const videos = [
  {
    title: "The Colors Song",
    description: "Sing and learn the names of colorful objects.",
    url: "https://www.youtube.com/watch?v=yG5u1RjvYTs"
  },
  {
    title: "Learn the Alphabet",
    description: "A cheerful journey through A to Z.",
    url: "https://www.youtube.com/watch?v=hq3yfQnllfQ"
  },
  {
    title: "Counting to 10",
    description: "Practice numbers from one to ten.",
    url: "https://www.youtube.com/watch?v=DR-cfDsHCGA"
  },
  {
    title: "Shapes for Kids",
    description: "Discover circles, squares, triangles, and more.",
    url: "https://www.youtube.com/watch?v=U4fB2yYyPjE"
  },
  {
    title: "Animal Sounds",
    description: "Meet friendly animals and learn their sounds.",
    url: "https://www.youtube.com/watch?v=OwRmivbNgQk"
  },
  {
    title: "The Wheels on the Bus",
    description: "Sing along to a classic children's song.",
    url: "https://www.youtube.com/watch?v=e_04ZrNroTo"
  },
  {
    title: "Good Morning Song",
    description: "Wake up and greet the day with a smile.",
    url: "https://www.youtube.com/watch?v=7m1wB2JpI6M"
  },
  {
    title: "Bedtime Story",
    description: "A calm story to help kids wind down.",
    url: "https://www.youtube.com/watch?v=5f3pKxP7WwE"
  }
];

const grid = document.querySelector("#video-grid");
const template = document.querySelector("#video-card-template");

for (const video of videos) {
  const card = template.content.cloneNode(true);
  const id = new URL(video.url).searchParams.get("v");

  card.querySelector(".thumbnail-link").href = video.url;
  card.querySelector(".watch-link").href = video.url;
  card.querySelector(".thumbnail").src = `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  card.querySelector(".thumbnail").alt = `${video.title} thumbnail`;
  card.querySelector(".title").textContent = video.title;
  card.querySelector(".description").textContent = video.description;

  grid.append(card);
}
