import Head from 'next/head'
import Link from 'next/link'
import Header from '../components/Header'
import Footer from '../components/Footer'

export default function Home(){
  return (<>
    <Head>
      <title>S&S DESIGNS — Fast DTF Transfers & Gang Sheets</title>
      <meta name="description" content="Upload art, build a gang sheet, get instant pricing, and order DTF transfers with fast turnaround."/>
    </Head>
    <Header/>
    <main>
      <section className="bg-gray-50 border-b">
        <div className="mx-auto max-w-6xl px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">DTF transfers made simple.</h1>
            <p className="mt-4 text-lg text-gray-700">Build gang sheets in your browser, see instant pricing, and checkout in minutes.</p>
            <div className="mt-6 flex gap-3">
              <Link href="/builder" className="px-5 py-3 bg-black text-white rounded-lg font-medium">Open Gang Sheet Builder</Link>
              <a href="#pricing" className="px-5 py-3 border rounded-lg font-medium">See Pricing</a>
            </div>
            <ul className="mt-6 space-y-2 text-sm text-gray-700">
              <li>• Max sheet: 22” × 60” (custom sizes supported)</li>
              <li>• Upload PNG, SVG, or PDF (300 DPI recommended)</li>
              <li>• White ink & mirror printing handled automatically</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-white p-4">
            <div className="aspect-[22/12] w-full rounded-lg border grid place-items-center">
              <span className="text-gray-500 text-sm">Canvas preview appears in the builder</span>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold">Straightforward pricing</h2>
        <p className="text-gray-600 mt-2">Calculated automatically from sheet area with bulk breaks.</p>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {[
            {title:'Starter', rate:'$6.50/sq ft', details:['No minimums','Great for tests','Pickup available']},
            {title:'Pro', rate:'$6.00/sq ft', details:['10+ sq ft/mo','Priority queue','Basic art check']},
            {title:'Shop', rate:'$5.50/sq ft', details:['25+ sq ft/mo','Free re-roll','Account terms']},
          ].map(t => (
            <div key={t.title} className="border rounded-lg p-5">
              <h3 className="font-semibold">{t.title}</h3>
              <div className="text-3xl font-extrabold mt-2">{t.rate}</div>
              <ul className="mt-4 text-sm text-gray-600 space-y-1">
                {t.details.map(d=> <li key={d}>• {d}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8">
          <Link className="underline" href="/builder">Try the builder to get a live quote →</Link>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-bold">FAQ</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <details className="border rounded-lg p-4">
            <summary className="font-medium">What files should I upload?</summary>
            <p className="mt-2 text-sm text-gray-700">PNG with transparent background at 300 DPI is ideal. SVG and PDF are accepted for vector art.</p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-medium">How big can a gang sheet be?</summary>
            <p className="mt-2 text-sm text-gray-700">Default canvas is 22” wide up to 60” tall, but you can set any custom size in the builder.</p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-medium">Do you mirror the print?</summary>
            <p className="mt-2 text-sm text-gray-700">Yes, the exported print file is mirrored for transfer unless you toggle it off.</p>
          </details>
          <details className="border rounded-lg p-4">
            <summary className="font-medium">Turnaround time?</summary>
            <p className="mt-2 text-sm text-gray-700">Typically 1–2 business days after art approval. Rush available.</p>
          </details>
        </div>
      </section>
    </main>
    <Footer/>
  </>)
}
