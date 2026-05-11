import svgPaths from "./svg-5xvzzzd7e4";
import { imgGroup } from "./svg-5s1mq";

function LayerText() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] items-start min-h-px min-w-px relative" data-name="Layer Text">
      <div className="flex flex-[1_0_0] flex-col font-['Montserrat:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] min-h-px min-w-px relative text-[#9ea7b1] text-[14px]">
        <p className="leading-[18px]">{`Search `}</p>
      </div>
      <div className="opacity-0 overflow-clip relative shrink-0 size-[24px]" data-name="Medium/x">
        <div className="absolute inset-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
              <path d="M13 1L1 13M1 1L13 13" id="Icon" stroke="var(--stroke-0, #9EA7B1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-white flex-[1_0_0] h-[48px] min-h-px min-w-px relative rounded-[12px]" data-name="Field">
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[16px] relative size-full">
          <div className="overflow-clip relative shrink-0 size-[20px]" data-name="Medium/search">
            <div className="absolute inset-[12.5%]" data-name="Icon">
              <div className="absolute inset-[-5%]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.5003 16.5">
                  <path d={svgPaths.pb700180} id="Icon" stroke="var(--stroke-0, #9EA7B1)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
          </div>
          <LayerText />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[12px]" />
    </div>
  );
}

function Frame19() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full">
      <Field />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[3.2%_-0.11%_2.81%_1.05%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-19.816px_-19.877px] mask-size-[99.063px_99.387px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.438 59.6315">
        <g id="Group">
          <path d={svgPaths.p2c1ee700} fill="var(--fill-0, #00BB38)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[3.2%_-0.11%_2.81%_1.05%]" data-name="Group">
      <Group2 />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[21.92%_19.62%_21.53%_20.77%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-31.648px_-31.752px] mask-size-[99.063px_99.387px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <div className="absolute inset-[-5.01%_-5.03%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 39.361 39.4774">
          <g id="Group">
            <path d={svgPaths.p69ad700} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.59517" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[21.92%_19.62%_21.53%_20.77%]" data-name="Group">
      <Group4 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute inset-[36.18%_33.48%_35.79%_34.63%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-39.965px_-40.801px] mask-size-[99.063px_99.387px]" data-name="Group" style={{ maskImage: `url('${imgGroup}')` }}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.1352 17.7841">
        <g id="Group">
          <path d={svgPaths.p59ec600} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[36.18%_33.48%_35.79%_34.63%]" data-name="Group">
      <Group6 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[3.2%_-0.11%_2.81%_1.05%]" data-name="Group">
      <Group1 />
      <Group3 />
      <Group5 />
    </div>
  );
}

function ClipPathGroup() {
  return (
    <div className="absolute contents inset-[-28.13%_-33.13%_-28.51%_-31.98%]" data-name="Clip path group">
      <Group />
    </div>
  );
}

function Whatsapp() {
  return (
    <div className="h-[63.448px] overflow-clip relative shrink-0 w-[60px]" data-name="Whatsapp">
      <ClipPathGroup />
    </div>
  );
}

function Frame21() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-h-px min-w-px relative self-stretch text-[#040738]">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold h-[16px] justify-center leading-[0] relative shrink-0 text-[12px] w-full">
        <p className="leading-[20px]">WhatsApp Banking</p>
      </div>
      <p className="font-['Montserrat:Regular',sans-serif] font-normal leading-[14px] relative shrink-0 text-[10px] w-full">Manage your banking effortlessly! Check your balance, transfer funds, and purchase airtime directly through WhatsApp.</p>
    </div>
  );
}

function TrailingElement() {
  return (
    <div className="absolute content-stretch flex h-[100px] items-start right-[12px] top-[12px]" data-name="Trailing element">
      <div className="overflow-clip relative shrink-0 size-[18px]" data-name="Medium/x">
        <div className="absolute inset-1/4" data-name="Icon">
          <div className="absolute inset-[-11.11%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11 11">
              <path d="M10 1L1 10M1 1L10 10" id="Icon" stroke="var(--stroke-0, #040738)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="relative shrink-0 w-full" data-name="state-layer">
      <div className="content-stretch flex gap-[12px] items-start p-[12px] relative w-full">
        <Whatsapp />
        <Frame21 />
        <TrailingElement />
      </div>
    </div>
  );
}

function NotificationCard() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-start justify-center relative rounded-[12px] shrink-0 w-[335px]" data-name="Notification card">
      <div aria-hidden="true" className="absolute border-[#a3b3ff] border-[0.5px] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <StateLayer />
    </div>
  );
}

function UilCreditCard() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="uil-credit-card">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="uil-credit-card">
          <path d={svgPaths.p32c21b00} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame22() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <UilCreditCard />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Cards</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">Manage your credit and debit cards seamlessly</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame22 />
      <Frame1 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 17">
      <Frame6 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function History() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="history">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="history">
          <path d={svgPaths.p1b9a2100} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <History />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Transaction History</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">View a detailed record of your debits and credits</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame23 />
      <Frame3 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame2 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 19">
      <Frame7 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function UilMoneyWithdraw() {
  return (
    <div className="relative shrink-0 size-[25.143px]" data-name="uil-money-withdraw">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1429 25.1429">
        <g id="uil-money-withdraw">
          <path d={svgPaths.p1524a480} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame24() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <UilMoneyWithdraw />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">{`Save & Invest`}</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">Grow your wealth with smart saving and investment options</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame24 />
      <Frame9 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame4 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 20">
      <Frame8 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function UilDropbox() {
  return (
    <div className="relative shrink-0 size-[25.143px]" data-name="uil-dropbox">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1429 25.1429">
        <g id="uil-dropbox">
          <path d={svgPaths.p296e2fe0} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <UilDropbox />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Chit Fund</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">Participate in community savings and borrowing with ease</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame25 />
      <Frame12 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame11 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 21">
      <Frame10 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function UilCommentAltQuestion() {
  return (
    <div className="relative shrink-0 size-[25.143px]" data-name="uil-comment-alt-question">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1429 25.1429">
        <g id="uil-comment-alt-question">
          <path d={svgPaths.p37b96300} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame26() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <UilCommentAltQuestion />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">{`Support `}</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">Get the help you need, right at your fingertips</p>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame26 />
      <Frame15 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame14 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component4() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 22">
      <Frame13 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function UilWhatsapp() {
  return (
    <div className="relative shrink-0 size-[25.143px]" data-name="uil-whatsapp">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25.1429 25.1429">
        <g id="uil-whatsapp">
          <path d={svgPaths.pa4ef480} fill="var(--fill-0, #3F46D6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame27() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex flex-col items-center justify-center p-[8px] relative rounded-[100px] shrink-0 size-[40px]">
      <div aria-hidden="true" className="absolute border border-[#ecefff] border-solid inset-0 pointer-events-none rounded-[100px] shadow-[0px_18px_40px_0px_rgba(112,144,176,0.12)]" />
      <UilWhatsapp />
    </div>
  );
}

function Frame18() {
  return (
    <div className="content-stretch flex flex-col items-start leading-[0] relative shrink-0">
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center relative shrink-0 text-[#121212] text-[14px] whitespace-nowrap">
        <p className="leading-[18px]">Whatsapp Banking</p>
      </div>
      <div className="flex flex-col font-['Montserrat:Regular',sans-serif] font-normal justify-center relative shrink-0 text-[#424242] text-[10px] w-[204px]">
        <p className="leading-[14px]">Effortlessly manage your finances via WhatsApp</p>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="content-stretch flex gap-[10px] items-center relative shrink-0">
      <Frame27 />
      <Frame18 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[335px]">
      <Frame17 />
      <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Medium/chevron-right">
        <div className="absolute bottom-1/4 left-[37.5%] right-[37.5%] top-1/4" data-name="Icon">
          <div className="absolute inset-[-8.33%_-16.67%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 14">
              <path d="M1 13L7 7L1 1" id="Icon" stroke="var(--stroke-0, #CFD3D8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

function Component5() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Component 23">
      <Frame16 />
      <div className="bg-[#f5f5f5] h-px shrink-0 w-[335px]" data-name="Line" />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0">
      <Component />
      <Component1 />
      <Component2 />
      <Component3 />
      <Component4 />
      <Component5 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[15px] items-start left-[calc(50%+1px)] top-[102px]">
      <Frame19 />
      <NotificationCard />
      <Frame5 />
    </div>
  );
}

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
            <path d={svgPaths.p21e39200} fill="var(--fill-0, #131C44)" id="Rectangle" opacity="0.35" stroke="var(--stroke-0, #131C44)" />
            <path d={svgPaths.p3aa28980} fill="var(--fill-0, #131C44)" id="Combined Shape" opacity="0.4" />
            <path d={svgPaths.p5ab6380} fill="var(--fill-0, #131C44)" id="Rectangle_2" />
          </g>
          <path d={svgPaths.p359c6900} fill="var(--fill-0, #131C44)" id="Wifi" />
          <path d={svgPaths.p202a9200} fill="var(--fill-0, #131C44)" id="Mobile Signal" />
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
              <path d={svgPaths.p1218b780} fill="var(--fill-0, #131C44)" />
              <path d={svgPaths.p25dc35c0} fill="var(--fill-0, #131C44)" />
              <path d={svgPaths.p38b62380} fill="var(--fill-0, #131C44)" />
              <path d={svgPaths.p3a930400} fill="var(--fill-0, #131C44)" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7px] h-[93px] items-center left-0 top-0" data-name="Header">
      <div className="h-[44px] overflow-clip relative shrink-0 w-[375px]" data-name="iPhone X (or newer)">
        <Notch />
        <RightSide />
        <LeftSide />
      </div>
      <div className="flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#131c44] text-[20px] whitespace-nowrap">
        <p className="leading-[32px]">More Services</p>
      </div>
    </div>
  );
}

function Login() {
  return (
    <div className="-translate-x-1/2 absolute h-[93px] left-1/2 overflow-clip top-0 w-[375px]" data-name="Login">
      <Header />
    </div>
  );
}

export default function MyProfile() {
  return (
    <div className="bg-white overflow-clip relative rounded-[20px] size-full" data-name="My Profile">
      <Frame20 />
      <Login />
    </div>
  );
}