export default function MobileTabs() {
  return (
    <div className="bg-[#f4f6ff] content-stretch flex items-center justify-between p-[2px] relative rounded-[50px] size-full" data-name="Mobile Tabs">
      <div className="bg-white flex-[1_0_0] h-[28px] min-h-px min-w-px relative rounded-[25px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.16)]" data-name="Component 1">
        <div className="flex flex-row items-center justify-center size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
            <div className="flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#3f46d6] text-[12px] whitespace-nowrap">
              <p className="leading-[16px]">Transaction</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f4f6ff] flex-[1_0_0] h-[28px] min-h-px min-w-px relative rounded-[25px]" data-name="Component 1">
        <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
          <div className="content-stretch flex items-center justify-center p-[10px] relative size-full">
            <div className="flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#10315d] text-[12px] whitespace-nowrap">
              <p className="leading-[16px]">Scheduled</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}