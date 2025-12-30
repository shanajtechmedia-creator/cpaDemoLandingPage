import './App.css'

function App() {
  return (
    <>
      {/* Hero Section */}
  <div className="relative w-full h-[420px] bg-[url('/src/assets/cpaback.jpg')] bg-cover bg-center bg-no-repeat">
  {/* Overlay */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* Content */}
  <div className="relative z-10 h-full flex items-center">
    {/* Container */}
    <div className="max-w-6xl mx-auto px-4 w-full">
      
      <div className="flex flex-col md:flex-row items-center justify-between gap-8">

        {/* Left Content */}
        <div className="text-white md:w-1/2">
          <h1 className="text-[56px] font-extrabold mb-3 leading-[62px] pr-[100px]">
            Best Performing <span className='text-[#D72525]'>CPA</span> Offers Right Now
          </h1>
          <p className="text-sm md:text-base opacity-90">
            Complete simple offers and get instant access. Fast, secure & easy.
          </p>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 max-w-md bg-[#D72525] rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4 text-white">
            Sign Up to Get Started
          </h2>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full px-4 py-2 rounded bg-white text-black outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 rounded bg-white text-black outline-none"
            />

            <button
              type="submit"
              className="w-full bg-white py-2 text-[#D72525] rounded font-semibold "
            >
              Continue
            </button>
          </form>

          <p className="text-xs mt-3 opacity-80">
            No spam. Secure signup. Takes less than a minute.
          </p>
        </div>

      </div>

    </div>
  </div>
</div>
  {/* Hero Section */}
  {/* offersection */}

<div className="bg-[#F5F5F5] py-16">
  <div className="max-w-6xl mx-auto px-4 text-center">

    <h2 className="text-2xl md:text-3xl font-bold mb-10">
      Popular CPA Offer Types
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6">

      {/* Email Submit */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
          📧
        </div>
        <h3 className="font-semibold mb-1">Email Submit</h3>
        <p className="text-sm text-gray-500">
          Submit your email to unlock instant access.
        </p>
      </div>

      {/* App Install */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
          📱
        </div>
        <h3 className="font-semibold mb-1">App Install</h3>
        <p className="text-sm text-gray-500">
          Install an app and complete the offer easily.
        </p>
      </div>

      {/* Survey / CPL */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
          📝
        </div>
        <h3 className="font-semibold mb-1">Survey / CPL</h3>
        <p className="text-sm text-gray-500">
          Answer quick questions to finish the task.
        </p>
      </div>

      {/* Sweepstakes */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
          🎁
        </div>
        <h3 className="font-semibold mb-1">Sweepstakes</h3>
        <p className="text-sm text-gray-500">
          Enter giveaways for a chance to win rewards.
        </p>
      </div>

      {/* Free Trial */}
      <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-all duration-500">
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-red-100 flex items-center justify-center text-red-500 text-2xl">
          💳
        </div>
        <h3 className="font-semibold mb-1">Free Trial</h3>
        <p className="text-sm text-gray-500">
          Start a free trial with no upfront cost.
        </p>
      </div>

    </div>
  </div>
</div>

  {/* offersection */}
  {/* details */}
  <div className="bg-white py-20">
  <div className="max-w-6xl mx-auto px-4">
    
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

      {/* Left: Offer Type Details */}
      <div className='mt-[40px]'>
        <div className="mb-6">
          <h3 className="font-semibold text-lg flex items-start gap-2">
            <span className="text-[#D72525] text-xl">●</span>
            Email Submit Offers
          </h3>
          <p className="text-sm text-gray-500 ml-6 mt-1">
            Users complete the offer by submitting their email address. 
            Simple, fast, and high-converting CPA offer type.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg flex items-start gap-2">
            <span className="text-[#D72525] text-xl">●</span>
            App Install Offers
          </h3>
          <p className="text-sm text-gray-500 ml-6 mt-1">
            Users install a mobile application to complete the action.
            Popular for mobile traffic.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg flex items-start gap-2">
            <span className="text-[#D72525] text-xl">●</span>
            Survey / CPL Offers
          </h3>
          <p className="text-sm text-gray-500 ml-6 mt-1">
            Users answer short surveys or submit basic information.
            Works well with targeted audiences.
          </p>
        </div>

        <div className="mb-6">
          <h3 className="font-semibold text-lg flex items-start gap-2">
            <span className="text-[#D72525] text-xl">●</span>
            Sweepstakes Offers
          </h3>
          <p className="text-sm text-gray-500 ml-6 mt-1">
            Users enter giveaways for a chance to win prizes.
            Very engaging and user-friendly.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg flex items-start gap-2">
            <span className="text-[#D72525] text-xl">●</span>
            Free Trial Offers
          </h3>
          <p className="text-sm text-gray-500 ml-6 mt-1">
            Users sign up for a free trial without upfront payment.
            Requires clear instructions and trust.
          </p>
        </div>
      </div>

      {/* Right: Ask Your Question Form */}
      <div className="bg-gray-50 p-8 rounded-lg shadow-sm">
        <h2 className="text-2xl font-bold mb-6">
          Ask Your Question
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full px-4 py-2 border rounded outline-none focus:border-[#D72525]"
          />

          <input
            type="email"
            placeholder="Your Email Address"
            className="w-full px-4 py-2 border rounded outline-none focus:border-[#D72525]"
          />

          <input
            type="text"
            placeholder="Subject"
            className="w-full px-4 py-2 border rounded outline-none focus:border-[#D72525]"
          />

          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full px-4 py-2 border rounded outline-none focus:border-[#D72525]"
          ></textarea>

          <button
            type="submit"
            className="bg-[#D72525] text-white px-6 py-2 rounded font-semibold hover:bg-red-700 transition-all duration-500"
          >
            Submit Now
          </button>
        </form>
      </div>

    </div>
  </div>
</div>

  {/* details */}
  {/* footer */}
  <footer className="bg-gray-900 text-gray-300">
  <div className="max-w-6xl mx-auto px-4 py-12">

    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

      {/* Brand */}
      <div>
        <h3 className="text-white text-xl font-bold mb-3">
          CPA Offers Hub
        </h3>
        <p className="text-sm text-gray-400">
          Discover trusted and high-performing CPA offers.
          Simple actions. Real value.
        </p>
      </div>

      {/* Offer Types */}
      <div>
        <h4 className="text-white font-semibold mb-3">
          Offer Types
        </h4>
        <ul className="space-y-2 text-sm">
          <li>Email Submit</li>
          <li>App Install</li>
          <li>Survey / CPL</li>
          <li>Sweepstakes</li>
          <li>Free Trial</li>
        </ul>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-white font-semibold mb-3">
          Quick Links
        </h4>
        <ul className="space-y-2 text-sm">
          <li>How It Works</li>
          <li>Popular Offers</li>
          <li>FAQ</li>
          <li>Contact</li>
        </ul>
      </div>

      {/* Trust */}
      <div>
        <h4 className="text-white font-semibold mb-3">
          Trust & Safety
        </h4>
        <p className="text-sm text-gray-400">
          We promote advertiser-approved CPA offers only.
          No spam. No misleading content.
        </p>
      </div>

    </div>

    {/* Bottom */}
    <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
      <p>
        © {new Date().getFullYear()} CPA Offers Hub. All rights reserved.
      </p>
      <div className="flex gap-4 mt-4 md:mt-0">
        <span>Privacy Policy</span>
        <span>Terms of Service</span>
      </div>
    </div>

  </div>
</footer>

  {/* footer */}
    </>






  );
}

export default App;

