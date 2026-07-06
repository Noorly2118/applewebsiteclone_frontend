import React from 'react'

function StorePage() {
  return (
    <div>
      <section className="h-[70vh] bg-gradient-to-br from-black to-gray-900 flex items-center justify-center text-center text-white">
      <div>
        <h1 className="text-4xl md:text-6xl font-semibold mb-4">Store</h1>
        <p className="text-xl md:text-2xl mb-8 opacity-80">The best way to buy the products you love.</p>
        <a
          href="https://www.apple.com/store"
          className="bg-blue-600 text-white px-6 py-3 rounded-full no-underline font-medium hover:scale-105 transition-transform"
        >
          Shop now
        </a>
      </div>
    </section>
    </div>
  )
}

export default StorePage
