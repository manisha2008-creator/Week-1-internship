import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Button from './components/Button'
import Form from './components/Form'
import './App.css'
function App() {
    return (
        <div>
            <Header />
            <h1>My React Assignment</h1>
            <p>Learning React components!</p>
            <Card
    title="GPA Calculator"
    description="A Python project to calculate GPA."
/>
<Button/>
<Card
    title="QR Code Generator"
    description="A project that generates QR codes."
/>
<section id="about">
    <h2>About Me</h2>
    <p>I am a second-year CSE student interested in web development and AI.</p>
</section>

<section id="projects">
    <h2>My Projects</h2>
</section>

<section id="contact">
    <h2>Contact Me</h2>
    <p>Email: manishaharikrishnan2008@gmail.com</p>
</section>
<Button/>
<Form/>
            <Footer/>
        </div>
    )
}

export default App
