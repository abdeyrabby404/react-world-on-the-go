import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'

// const countriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name&fields=flags&fields=ccn3&fields=independent')
// .then(res => res.json())


const fetchPromise = async () => {
const res = await fetch('https://restcountries.com/v3.1/all?fields=name&fields=flags&fields=ccn3&fields=independent');
return res.json();
} 

function App() {
  const countriesPromise = fetchPromise();

  return (
    <>
    <Suspense fallback={<h3>Please waiit a miniute.................</h3>}>
    <Countries countriesPromise={countriesPromise}></Countries>
    </Suspense>    
    </>
  )
}

export default App
