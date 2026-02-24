import Image from "next/image";
export default function Footer() {
  return (
    <footer className="text-slate-700 text-[16px] [&_a]:text-[16px] bg-black [&_a]:text-white [&_a:hover]:opacity-80">
      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 py-12">
        <div className="grid gap-8 lg:grid-cols-[1.5fr,1fr,1fr,1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div>
                <Image
                  alt="S Staging"
                  width={18}
                  height={18}
                  className="w-28"
                  src="https://newsa.ntplstaging.com/wp-content/uploads/2018/02/cropped-Sauna_Specialist_Logo_EN-e1546985831109.png"
                />
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <p className="font-medium text-white">
                1980 Rue Monterey, Laval, QC H7L 3S3, Canada
              </p>

              <div className="flex">
                <div className="pr-12">
                  <p className="text-white pb-2">Phone number</p>
                  <a className="text-white pt-1" href="tel:18556892422">
                    1‑855‑689‑2422{" "}
                  </a>
                </div>

                <div>
                  <p className="text-white pb-2">Email</p>
                  <a
                    className="text-[#454545] pt-1"
                    href="mailto:info@sauna.ca"
                  >
                    info@sauna.ca{" "}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-1">
              <a
                aria-label="Facebook"
                href="http://www.facebook.com"
                className="h-9 w-9 grid place-items-center text-white hover:bg-slate-100 hover:text-green-700 hover:rounded-full"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                aria-label="Instagram"
                href="http://www.instagram.com"
                className="h-9 w-9 grid place-items-center text-white hover:bg-slate-100 hover:text-green-700 hover:rounded-full"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                aria-label="YouTube"
                href="http://www.youtube.com"
                className="h-9 w-9 grid place-items-center text-white hover:bg-slate-100 hover:text-green-700 hover:rounded-full"
              >
                <i className="fab fa-youtube"></i>
              </a>
              <a
                aria-label="X"
                href="http://www.x.com"
                className="h-9 w-9 grid place-items-center text-white hover:bg-slate-100 hover:text-green-700 hover:rounded-full"
              >
                <i className="fa-brands fa-x-twitter"></i>
              </a>
              <a
                aria-label="LinkedIn"
                href="http://www.linkedin.com"
                className="h-9 w-9 grid place-items-center text-white hover:bg-slate-100 hover:text-green-700 hover:rounded-full"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:col-span-3 [&_a:hover]:text-green-700 pt-8">
            <div>
              <h5 className="font-semibold text-white">Our Story</h5>
              <ul className="mt-3 space-y-3 text-sm [&_li]:pb-2">
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/sauna-blog"
                  >
                    Sauna Blog
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/sauna-blog"
                  >
                    Best sellers
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/about-us"
                  >
                    About us
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/contact-us"
                  >
                    Contact us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-white">Legal</h5>
              <ul className="mt-3 space-y-3 text-sm [&_li]:pb-2">
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/privacy-policy/"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/terms-conditions/"
                  >
                    Terms &amp; Conditions
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/return-policy/"
                  >
                    Return Policy
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/disclaimer/"
                  >
                    Disclaimer
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h5 className="font-semibold text-white">Our Products</h5>
              <ul className="mt-3 space-y-3 text-sm [&_li]:pb-2">
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/saunas"
                  >
                    Saunas
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/product-category/electric-sauna-heaters/"
                  >
                    Electric Heater
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/custom-built-sauna/"
                  >
                    Custom-built Sauna
                  </a>
                </li>
                <li>
                  <a
                    className="hover:text-slate-900"
                    href="https://newsa.ntplstaging.com/product-category/accessories/"
                  >
                    Sauna Accessories
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto px-4 md:px-10 border-t border-slate-200">
        <div className="container-fluid mx-auto py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-white geist_font font-[16px] text-center md:text-left">
            © 2025 Staging a division of Sauna Specialist Inc. -
            <a className="text-green-700 hover:underline" href="#">
              R.B.Q.: 5643-4764-01
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
