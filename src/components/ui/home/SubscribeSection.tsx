export default function SubscribeSection() {
  return (
    <section className="bg-green-700 text-white py-10">
      <div className="container-fluid mx-auto px-4 md:px-10">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-[20px] md:text-[30px] font-semibold">
              Unlock Exclusive Sauna Deals
            </h2>
            <p className="text-white/80 mt-2">
              Be the first to hear about seasonal bundles, limited runs, and
              tips.
            </p>
          </div>
          <div className="">
            <form className="flex flex-wrap gap-3">
              <input
                className="flex-1 rounded-md px-4 py-3 text-slate-800 placeholder-slate-500 bg-white"
                placeholder="Enter your email"
                required
                type="email"
              />
              <button
                className="px-5 py-3 rounded-md text-[14px] md:text-[16px] bg-black text-brand font-semibold hover:bg-white/90"
                type="submit"
              >
                Subscribe
              </button>
            </form>
            <p className="text-[12px] pt-2 text-white/80">
              By subscribing, you agree to our&nbsp;Terms of
              Use&nbsp;&amp;&nbsp;Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
