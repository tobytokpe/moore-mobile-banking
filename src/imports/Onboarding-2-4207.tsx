import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";

export default function Onboarding() {
  return (
    <div className="relative size-full" data-name="Onboarding">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-[#4361ee] inset-0" />
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgOnboarding} />
      </div>
      <div className="absolute bg-[rgba(0,0,0,0.2)] h-[812px] left-px top-0 w-[375px]" />
      <div className="absolute flex items-center justify-center left-[-66px] size-[200px] top-[-68px]">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="relative size-[200px]" data-name="Vector">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 200 200">
              <circle cx="100" cy="100" fill="url(#paint0_linear_2_1626)" fillOpacity="0.25" id="Vector" r="100" />
              <defs>
                <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_1626" x1="34.1463" x2="176.15" y1="146.5" y2="111.451">
                  <stop stopColor="#4285F4" />
                  <stop offset="1" stopColor="#384A9E" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}