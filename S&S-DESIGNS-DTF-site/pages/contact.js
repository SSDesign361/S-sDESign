import Head from 'next/head'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Contact(){
  return (<>
    <Head><title>Contact — S&S DESIGNS</title></Head>
    <Header/>
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">Contact</h1>
      <p className="mt-4 text-gray-700">We’d love to help with your next print run.</p>
      <div className="mt-6 space-y-2 text-lg">
        <p><strong>Email:</strong> <a className="underline" href="mailto:SSdesigns361@gmail.com">SSdesigns361@gmail.com</a></p>
      </div>
      <p className="mt-8 text-sm text-gray-500">Prefer phone? Send the correct number and we’ll add it here.</p>
    </main>
    <Footer/>
  </>)
}
