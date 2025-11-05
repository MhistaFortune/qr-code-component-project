import './App.css'
import qrImage from './assets/images/image-qr-code.png'

function App() {

  return (
    <>
      <div className="container">
  <div className="card">
  <img className='qr-img' src={qrImage} alt="QR code linking to Frontend Mentor" />
          <h1>Improve your front-end skills by building projects</h1>
          <p>Scan the QR code to visit Frontend Mentor and take your coding skills to the next level</p>
        </div>
        <div className="attribution">
          Challenge by <a href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>. Coded by <a href="https://github.com/MhistaFortune/qr-code-component-project">Mhista Fortune</a>.
        </div>
      </div>
    </>
  )
}

export default App
