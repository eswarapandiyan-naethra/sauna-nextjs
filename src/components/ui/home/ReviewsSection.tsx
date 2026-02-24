export default function ReviewsSection() {
  return (
    <section className="py-12 bg-[#d9e9e3]" id="reviews">
      <div className="container-fluid mx-auto px-4 md:px-10">
        <div className="text-center mb-8">
          <h2 className="font-semibold md:text-[30px] text-[20px]">
            What Our Loyal Customers Say About Us
          </h2>
          <p className="text-[#004346] text-[18px] pt-4 pb-4">
            We take pride in every sauna we build and in making sure you’re
            <br />
            completely satisfied
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 [&_h4]:text-[16px] [&_h4]:pb-1">
          {Array.from({ length: 6 }).map((_, i) => (
            <article
              key={i}
              className="rounded-xl p-4 bg-white/70 ring-1 ring-emerald-200 shadow-card"
            >
              <div className="flex items-center gap-3 pb-1">
                <div className="h-9 w-9 rounded-full bg-emerald-100 grid place-items-center text-slate-700 font-semibold">
                  C
                </div>
                <div className="text-sm">
                  <p className="font-semibold text-[16px]">
                    Chris Bumstead <span className="align-middle ml-1">🇺🇸</span>
                  </p>
                  <div className="text-amber-500 leading-none text-xl">
                    ★★★★★
                  </div>
                </div>
              </div>
              <h4 className="mt-3 font-semibold text-sm">Great product</h4>
              <p className="mt-1 text-[14px] text-slate-600">
                Have had sauna for 2 yrs. Used hundreds of times. Taken apart
                and moved. Went back together really well. Have the sensor low
                so temp can get to 210.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
