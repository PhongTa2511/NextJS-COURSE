import Image from "next/image";

interface User {
  name: string;
  company: string;
  image: string;
  rating: number;
  title: string;
}

interface Work {
  title: string;
  artist: string;
  image: string;
}

const latestWorks: Work[] = [
  { title: "Free Bird", artist: "Lynyrd Skynyrd", image: "/images/image_1.png" },
  { title: "Purple Haze", artist: "Jimi Hendrix", image: "/images/image_2.png" },
  { title: "You Really Got Me", artist: "The Kinks", image: "/images/image_3.png" },
  { title: "American Girl", artist: "Tom Petty", image: "/images/image_4.png" },
  { title: "Whole Lotta Love", artist: "Led Zeppelin", image: "/images/image_5.png" },
  { title: "Under Pressure", artist: "Queen", image: "/images/image_6.png" },
];

const users: User[] = [
  {
    name: "Gemma Nolen",
    company: "Google",
    image: "/images/author_image_1.png",
    rating: 5,
    title:
      "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
  },
  {
    name: "Gemma Nolen",
    company: "Google",
    image: "/images/author_image_1.png",
    rating: 5,
    title:
      "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
  },
  {
    name: "Gemma Nolen",
    company: "Google",
    image: "/images/author_image_1.png",
    rating: 5,
    title:
      "This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#2D2D2D]">
      {/* Header */}
      <div className="mx-auto flex max-w-7xl justify-between px-8 py-8 xl:px-[50px] xl:py-[25px]">
        <div className="text-xl font-bold">Logo</div>
        <div className="xl:hidden">...</div>
        <div className="hidden gap-12 text-base text-[#2D2D2D] xl:flex">
          <div>About</div>
          <div>Work</div>
          <div>Contact</div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl">
        {/* Branding */}
        <div className="grid grid-cols-1 gap-[60px] px-8 py-12 xl:grid-cols-2 xl:gap-7">
          <div className="flex h-full flex-col items-center justify-center gap-5 text-center xl:items-start xl:text-left">
            <h2 className="text-xl font-bold text-[#2D2D2D]">Branding | Image making</h2>
            <div className="text-[56px] font-bold leading-tight text-[#2D2D2D] xl:text-[80px]">
              My awesome<br />portfolio
            </div>
            <p className="mt-2 text-base text-[#2D2D2D]">
              And I made it myself! Yes. In Figma with Anima
            </p>
          </div>

          <div className="flex justify-center xl:justify-end">
            <Image src="/images/Image.png" alt="Hero" width={495} height={424} className="object-contain" />
          </div>
        </div>

        {/* Brands */}
        <div className="mx-8 mt-12 border-y border-[#E2E2E2] xl:mx-[50px] xl:mt-24">
          <div className="flex flex-wrap items-center justify-center gap-12 py-10 xl:gap-20 xl:py-[50px]">
            <Image src="/images/Behance.png" alt="Behance" width={54} height={35} className="h-[35px] w-auto object-contain" />
            <Image src="/images/Google.png" alt="Google" width={104} height={35} className="h-[35px] w-auto object-contain" />
            <Image src="/images/Apple.png" alt="Apple" width={39} height={47} className="h-[40px] w-auto object-contain" />
            <Image src="/images/Dribbble.png" alt="Dribbble" width={140} height={35} className="h-[35px] w-auto object-contain" />
            <Image src="/images/Awwwards.png" alt="Awwwards" width={214} height={35} className="h-[28px] w-auto object-contain" />
          </div>
        </div>

        {/* Services */}
        <div className="mt-20 pb-20 xl:mt-24 xl:pb-24">
          <div className="grid grid-cols-1 gap-12 px-8 xl:grid-cols-3 xl:gap-12 xl:px-[50px]">
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[150px] items-end justify-center">
                <Image src="/images/p1.png" alt="Product design" width={120} height={120} className="object-contain" />
              </div>
              <h3 className="mt-6 text-[22px] font-bold text-[#2D2D2D]">Product design</h3>
              <p className="mt-3 max-w-[280px] text-[15px] leading-relaxed text-[#2D2D2D]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[150px] items-end justify-center">
                <Image src="/images/p2.png" alt="Art direction" width={120} height={120} className="object-contain" />
              </div>
              <h3 className="mt-6 text-[22px] font-bold text-[#2D2D2D]">Art direction</h3>
              <p className="mt-3 max-w-[280px] text-[15px] leading-relaxed text-[#2D2D2D]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="flex h-[150px] items-end justify-center">
                <Image src="/images/p3.png" alt="Visual design" width={120} height={120} className="object-contain" />
              </div>
              <h3 className="mt-6 text-[22px] font-bold text-[#2D2D2D]">Visual design</h3>
              <p className="mt-3 max-w-[280px] text-[15px] leading-relaxed text-[#2D2D2D]">
                This is a template Figma file, turned into code using Anima.
                Learn more at AnimaApp.com
              </p>
            </div>
          </div>
        </div>

        {/* Latest Work */}
        <div className="flex flex-col items-center pb-20 xl:pb-24">
          <div className="mb-10 text-[28px] font-bold">My latest work</div>
          <div className="grid w-full grid-cols-1 gap-12 gap-y-16 px-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-12 xl:gap-y-16 xl:px-[50px]">
            {latestWorks.map((work, index) => (
              <div key={index} className="flex flex-col">
                <div className="mb-4 aspect-square w-full bg-[#F3F3F3]">
                  <Image
                    src={work.image}
                    alt={work.title}
                    width={400}
                    height={400}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="text-[17px] font-bold text-[#2D2D2D]">{work.title}</h3>
                <p className="mt-1 text-[15px] text-[#2D2D2D]">{work.artist}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client */}
        <div className="flex flex-col items-center pb-20 xl:pb-24">
          <div className="mb-10 text-[28px] font-bold">Clients</div>
          <div className="grid w-full grid-cols-1 gap-8 px-8 xl:grid-cols-3 xl:gap-8 xl:px-[50px]">
            {users.map((user, index) => (
              <div
                className="flex w-full flex-col justify-between bg-[#FFFCF5] p-10 font-sans shadow-[0px_0px_0px_1px_#FFD285_inset]"
                key={index}
              >
                <p className="text-[16px] leading-[1.6] text-[#2D2D2D]">
                  {user.title}
                </p>

                <div className="mt-10 flex items-center gap-4">
                  <Image
                    src={user.image}
                    alt={user.name}
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div className="flex flex-col gap-2">
                    <div className="flex gap-[2px] text-[#2D2D2D]">
                      {Array(user.rating)
                        .fill(0)
                        .map((_, i) => (
                          <svg key={`star-${index}-${i}`} width="14" height="14" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                          </svg>
                        ))}
                    </div>
                    <div className="text-[15px] leading-tight text-[#2D2D2D]">
                      <span className="font-bold">{user.name}</span>,{" "}
                      <span>{user.company}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Let's work together (Footer) */}
        <div className="mx-8 mb-20 border-t border-[#E2E2E2] pt-16 xl:mx-[50px] xl:mb-24 xl:pt-20">
          <div className="grid grid-cols-1 gap-16 xl:grid-cols-2 xl:gap-24">
            <div className="flex flex-col">
              <h2 className="text-[32px] font-bold text-[#2D2D2D]">Let's work together</h2>
              <p className="mt-6 max-w-[420px] text-[15px] leading-relaxed text-[#2D2D2D]">
                This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com. This is a template Figma file, turned into code using Anima. Learn more at AnimaApp.com
              </p>
              
              <div className="mt-10 flex gap-6 text-[#2D2D2D]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z"/></svg>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm8.794-5.263c.69-1.353 1.091-2.902 1.091-4.552 0-3.931-2.39-7.306-5.83-8.87.16.892.203 1.956.12 3.208-1.503-1.638-3.69-2.658-6.108-2.658-2.96 0-5.548 1.558-6.99 3.88.75-1.144 1.884-2.023 3.235-2.457-1.373.911-2.452 2.253-3.088 3.837-.81-1.39-1.316-3.033-1.408-4.809C.885 8.136.326 10.005.326 12c0 2.25.642 4.35 1.761 6.13-.198-1.026-.25-2.148-.12-3.4a9.697 9.697 0 0 0 1.9 4.314c-.933-.674-1.742-1.528-2.365-2.52 1.258 2.22 3.328 3.939 5.8 4.79-.108-.946-.07-1.948.14-3.036-.457-.156-.897-.34-1.32-.553 1.246 1.143 2.822 1.933 4.567 2.208-.553-.309-1.077-.665-1.565-1.066 1.274 1.2 2.934 1.967 4.767 2.103a8.887 8.887 0 0 1-1.332-.782c1.767 1.559 4.102 2.502 6.645 2.502 1.157 0 2.274-.2 3.326-.566-2.176.495-4.484.52-6.69.066a9.584 9.584 0 0 0 5.09-2.485c2.08-1.872 3.498-4.524 3.65-7.46-.388.583-.836 1.118-1.335 1.59z"/></svg>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm3.98-10.372a1.44 1.44 0 1 1 0 2.88 1.44 1.44 0 0 1 0-2.88z"/></svg>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M8.288 17.568c-2.31 0-4.048-1.554-4.048-4.017 0-2.464 1.737-4.148 4.29-4.148 2.378 0 4.095 1.517 4.095 4.301v.654H5.972c.189 1.517 1.401 2.38 2.502 2.38 1.01 0 1.547-.406 2.05-1.127l1.378.892c-.757 1.258-2.031 2.046-3.614 2.046zm1.144-6.864c-1.1 0-1.892.748-2.102 1.76H10.9zm-9.432-6.52v12.234h2.518V4.183H0zM17.18 8.017c-1.071 0-1.889.471-2.28 1.154v-.963h-2.38v9.176h2.51l.011-3.66c0-1.272.935-1.888 1.736-1.888 1.127 0 1.636.878 1.636 2.112v3.436h2.51v-4.125c0-2.196-1.144-3.56-3.036-3.56A3.018 3.018 0 0 0 17.18 8.017zM20.211 0c-1.1 0-1.921.848-1.921 1.944s.82 1.944 1.92 1.944 1.922-.848 1.922-1.944S21.312 0 20.211 0zM12.22 8.21h-2.518v9.176H12.22V8.21z"/></svg>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full bg-[#F3F3F3] px-6 py-4 text-[15px] outline-none placeholder:text-[#2D2D2D]"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full bg-[#F3F3F3] px-6 py-4 text-[15px] outline-none placeholder:text-[#2D2D2D]"
              />
              <textarea 
                placeholder="Type your message here" 
                className="h-32 w-full resize-none bg-[#F3F3F3] px-6 py-4 text-[15px] outline-none placeholder:text-[#2D2D2D]"
              />
              <button className="mt-2 w-max bg-[#2D2D2D] px-12 py-4 text-[17px] font-bold text-white transition-opacity hover:opacity-90">
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
