import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'

const CountriesPromise = fetch('https://restcountries.com/v3.1/all?fields=name&fields=flags&fields=ccn3&fields=independent')
.then(res => res.json())

function App() {

  return (
    <>
    <Suspense fallback={<h3>Please waiit a miniute</h3>}>
    <Countries CountriesPromise={CountriesPromise}></Countries>
    </Suspense>
      
    </>
  )
}

export default App
