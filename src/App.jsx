import { useState } from 'react'
import './App.css'
import ProfileCard from './components/ProfileCard'  


function App() {
  // Setter dan Getter

  const [angka, setAngka] = useState(0);
  const [name, setName] = useState("Bambang Pamungkas");

  const ubahNama = (e) => {
    setName(e.target.value);
  }

  
  return (
    <>
      <h3>Tambah Angka</h3>
      <p>Angka {angka}</p>

      <h1>Selamat Datang, {name}</h1>

      <input type="text" placeholder='Ketik Nama..' onChange={ubahNama} />
      <br />
      <br />

      <button onClick={() => setAngka(angka + 1)}>Tambahin Angka</button>
    </> 
  // <div style={{
  //   display:"flex",
  //   gap:"20px",
  //   padding:"30px",
  // }}>
  // <ProfileCard photo="https://i.pravatar.cc/150?img=10" name="Reza" job="Fullstack Programmer" bio="Hidup Jokowi !!"/>
  // <ProfileCard photo="https://i.pravatar.cc/150?img=9" name="Wahyu" job="FrontEnd Developer" bio="Hidup Jokowi !!"/>
  // <ProfileCard photo="https://i.pravatar.cc/150?img=" name="Wahyu" job="FrontEnd Developer" bio="Hidup Jokowi !!"/>
  // <ProfileCard photo="https://i.pravatar.cc/150?img=12" name="Wahyu" job="FrontEnd Developer" bio="Hidup Jokowi !!"/>
  // </div>
  );
}

export default App
