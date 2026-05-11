import svgPaths from "./svg-wf0z2shoy3";
import imgOnboarding from "figma:asset/17dc7f79d8b13388492474727215ac30daf4b22f.png";
import imgKeylock from "figma:asset/1793825f41b414890b3ddd50353bed477df3e6ad.png";

function Notch() {
  return (
    <div className="absolute h-[30px] left-[78px] top-[-2px] w-[219px]" data-name="Notch">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 219 30">
        <g id="Notch">
          <path d={svgPaths.p7f98200} fill="var(--fill-0, black)" id="Notch_2" />
        </g>
      </svg>
    </div>
  );
}

function RightSide() {
  return (
    <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]" data-name="Right Side">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.6614 11.336">
        <g id="Right Side">
          <g id="Battery">
            <path d={svgPaths.p21e39200} fill="var(--fill-0, white)" id="Rectangle" opacity="0.35" stroke="var(--stroke-0, white)" />
            <path d={svgPaths.p3aa28980} fill="var(--fill-0, white)" id="Combined Shape" opacity="0.4" />
            <path d={svgPaths.p5ab6380} fill="var(--fill-0, white)" id="Rectangle_2" />
          </g>
          <path d={svgPaths.p359c6900} fill="var(--fill-0, white)" id="Wifi" />
          <path d={svgPaths.p202a9200} fill="var(--fill-0, white)" id="Mobile Signal" />
        </g>
      </svg>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="absolute contents left-[21px] top-[12px]" data-name="Left Side">
      <div className="absolute h-[21px] left-[21px] rounded-[32px] top-[12px] w-[54px]" data-name="Time">
        <div className="absolute h-[11.089px] left-[12.45px] top-[5.17px] w-[28.426px]" data-name="9:41">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.4262 11.0889">
            <g id="9:41">
              <path d={svgPaths.p1218b780} fill="var(--fill-0, white)" />
              <path d={svgPaths.p25dc35c0} fill="var(--fill-0, white)" />
              <path d={svgPaths.p38b62380} fill="var(--fill-0, white)" />
              <path d={svgPaths.p3a930400} fill="var(--fill-0, white)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="h-[16.214px] relative shrink-0 w-[57.779px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 57.7779 16.2142">
        <g id="Group 1000004063">
          <g id="Group">
            <path d={svgPaths.p3bf91a80} fill="var(--fill-0, #F4F6FF)" id="Vector" />
            <path d={svgPaths.p1d90d880} fill="var(--fill-0, #F4F6FF)" id="Vector_2" />
            <path d={svgPaths.p248e7c00} fill="var(--fill-0, #F4F6FF)" id="Vector_3" />
            <path d={svgPaths.p243c0a00} fill="var(--fill-0, #F4F6FF)" id="Vector_4" />
            <path d={svgPaths.pa0a1df2} fill="var(--fill-0, #F4F6FF)" id="Vector_5" />
          </g>
          <path d={svgPaths.p8d42c00} fill="var(--fill-0, #F4F6FF)" id="Vector_6" />
        </g>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="content-stretch flex gap-[252px] items-center relative shrink-0">
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="keyboard_backspace">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
          <g id="Vector" />
        </svg>
        <div className="absolute bottom-1/4 left-[12.5%] right-[12.5%] top-1/4" data-name="Vector">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 12">
            <path d={svgPaths.p1b2187f0} fill="var(--fill-0, white)" id="Vector" />
          </svg>
        </div>
      </div>
      <Group />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[20px] text-white whitespace-nowrap">
        <p className="leading-[32px]">Enter Payment PIN</p>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15px] h-[141px] items-center left-0 top-0" data-name="Header">
      <div className="h-[44px] overflow-clip relative shrink-0 w-[375px]" data-name="iPhone X (or newer)">
        <Notch />
        <RightSide />
        <LeftSide />
      </div>
      <Frame20 />
      <Frame16 />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">1</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">2</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">3</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[25px] items-start relative shrink-0 w-[251px]">
      <Frame />
      <Frame1 />
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">4</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">5</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">6</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[25px] items-start relative shrink-0 w-[251px]">
      <Frame4 />
      <Frame5 />
      <Frame7 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">7</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">8</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">9</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[25px] items-start relative shrink-0 w-[251px]">
      <Frame9 />
      <Frame10 />
      <Frame11 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center opacity-0 p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">1</p>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[29px] text-white whitespace-nowrap">
        <p className="leading-[40px]">0</p>
      </div>
    </div>
  );
}

function Back() {
  return (
    <div className="relative shrink-0 size-[35px]" data-name="Back">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35 35">
        <g id="Back">
          <path d={svgPaths.p3f298f00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[rgba(240,243,255,0.1)] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[12px] shrink-0 size-[67px]">
      <Back />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex gap-[25px] items-start relative shrink-0 w-[251px]">
      <Frame13 />
      <Frame14 />
      <Frame15 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex flex-col gap-[38px] items-center relative shrink-0">
      <div className="content-stretch flex gap-[18px] items-start relative shrink-0" data-name="PIN">
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 2094" r="7.5" />
          </svg>
        </div>
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #D9D9D9)" id="Ellipse 2094" r="7.5" />
          </svg>
        </div>
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #5470F0)" id="Ellipse 2096" r="7.5" />
          </svg>
        </div>
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #5470F0)" id="Ellipse 2096" r="7.5" />
          </svg>
        </div>
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #5470F0)" id="Ellipse 2096" r="7.5" />
          </svg>
        </div>
        <div className="relative shrink-0 size-[15px]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 15">
            <circle cx="7.5" cy="7.5" fill="var(--fill-0, #5470F0)" id="Ellipse 2096" r="7.5" />
          </svg>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[18px] items-start relative shrink-0" data-name="Passcodes">
        <Frame2 />
        <Frame6 />
        <Frame8 />
        <Frame12 />
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex flex-col gap-[70px] items-center relative shrink-0">
      <Frame17 />
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#f4f6ff] text-[16px] text-center whitespace-nowrap">
        <p className="leading-[24px]">Forgot Payment PIN?</p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-center left-1/2 top-[294px]">
      <Frame19 />
    </div>
  );
}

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
      <div className="-translate-x-1/2 absolute h-[141px] left-1/2 overflow-clip top-0 w-[375px]" data-name="Login">
        <div className="-translate-x-1/2 absolute h-[217px] left-1/2 shadow-[0px_4px_25px_0px_rgba(0,0,0,0.07)] top-[165px] w-[219px]" data-name="Card 3" />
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
        <Header />
      </div>
      <Frame18 />
      <div className="-translate-x-1/2 absolute left-[calc(50%-0.5px)] size-[100px] top-[160px]" data-name="Keylock">
        <img alt="" className="absolute inset-0 max-w-none object-contain pointer-events-none size-full" src={imgKeylock} />
      </div>
    </div>
  );
}