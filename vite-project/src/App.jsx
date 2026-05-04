import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const pictures = [
  { id: 1, user: "ada123", alt: "Reggie the cat", src: "images/cat.jpg", caption: "Check out my cute cat Reggie!" },
  { id: 2, user: "ada123", alt: "Robert the dog", src: "images/dog.png", caption: "Check out my cute dog Robert!" },
  { id: 3, user: "ada123", alt: "Daffy the Duck", src: "images/duck.png", caption: "Check out my cute duck Daffy!" },
];

const Header = () => {
  return <h1>My Pet Pics - {pictures.length} Posts</h1>
}
const InstagramPost = ({ picture }) => {
  return (
    <figure>
      <img alt={picture.alt} src={picture.src} />
      <figcaption>{picture.caption} by {picture.user}</figcaption>
    </figure>
  );
};

function App() {
  return (
    <main>
      <Header />
      {
        pictures.map((picture, i) => <InstagramPost picture={picture} key={i} />)
      }

    </main>
  );
};

export default App
