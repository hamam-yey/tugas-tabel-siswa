// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css';
import TableList from './components/TableList';

function App() {
  const dataSiswa = [
    {
      nama: "Ahmad", nilai_pekanan: 80, nilai_bulanan: 85, nilai_akhir: 82, kehadiran: 90
    },
    {
      nama: "Siti", nilai_pekanan: 70, nilai_bulanan: 65, nilai_akhir: 68, kehadiran: 85
    },
    {
      nama: "Umar", nilai_pekanan: 90, nilai_bulanan: 92, nilai_akhir: 91, kehadiran: 75
    },
    {
      nama: "Fatimah", nilai_pekanan: 88, nilai_bulanan: 85, nilai_akhir: 86, kehadiran: 100
    }
  ];

  // const nilaiPekanan = dataSiswa.map(siswa => siswa.nilai_pekanan)
  return (
    <>


      <table border={1}>
        <thead>
          <tr>
            <td>Nama Siswa</td>
            <td>Status</td>
            <td>Nilai Pekanan</td>
            <td>Nilai Bulanan</td>
            <td>Nilai Akhir</td>
            <td>Kehadiran</td>
          </tr>
        </thead>
        <tbody>
          <TableList data={dataSiswa} />
        </tbody>
      </table>
    </>
  )
}

export default App
