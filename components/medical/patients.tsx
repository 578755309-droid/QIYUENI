// 模块2：患者管理模块
interface PatientsProps {
  onViewPatient?: () => void
}

export function Patients({ onViewPatient }: PatientsProps) {
  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-5" style={{ background: 'linear-gradient(180deg, #2E7BF6 0%, #5B9CF9 60%, #F5F8FC 100%)' }}>
        {/* 状态栏 */}
        <div className="flex items-center justify-between px-2 py-1 mb-2">
          <span className="text-xs font-semibold text-white" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>9:41</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 3C6.95 3 3 6.95 3 12c0 1.49.36 2.9 1 4.14l-.91 3.1 3.1-.91c1.24.64 2.65 1 4.14 1 5.05 0 9-3.95 9-9s-3.95-9-9-9zm0 16c-1.26 0-2.45-.31-3.5-.87l-2.5.73.73-2.5c-.56-1.05-.87-2.24-.87-3.5 0-3.86 3.14-7 7-7s7 3.14 7 7-3.14 7-7 7z"/>
            </svg>
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M1 9l2 2c4.97-4.97 13.03-4.97 18 0l2-2C16.93 2.93 7.08 2.93 1 9zm8 8l3 3 3-3c-1.65-1.66-4.34-1.66-6 0zm-4-4l2 2c2.76-2.76 7.24-2.76 10 0l2-2C15.14 9.14 8.87 9.14 5 13z"/>
            </svg>
            <div className="flex items-center">
              <div className="w-6 h-3 rounded-sm border border-white relative">
                <div className="absolute inset-0.5 right-1 bg-white rounded-[1px]"></div>
              </div>
              <div className="w-0.5 h-1.5 bg-white rounded-r-sm ml-px"></div>
            </div>
          </div>
        </div>
        
        {/* 装饰性圆形 */}
        <div className="absolute top-[-10px] right-[-20px] w-28 h-28 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}></div>
        
        {/* 顶部标题栏 */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-lg font-bold text-white">患者管理</h1>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-white shadow-lg" style={{ boxShadow: '0 4px 20px rgba(46, 123, 246, 0.15)' }}>
          <svg className="w-5 h-5 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input 
            type="text" 
            placeholder="搜索患者姓名/就诊卡号" 
            className="flex-1 bg-transparent text-sm text-[#374151] placeholder-[#9ca3af] outline-none"
            readOnly
          />
          <div className="w-px h-5 bg-[#E5E7EB]"></div>
          <div className="flex items-center gap-1 cursor-pointer">
            <svg className="w-4 h-4 text-[#2E7BF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            <span className="text-xs font-medium text-[#2E7BF6]">筛选</span>
          </div>
        </div>
      </header>

      {/* 筛选标签 */}
      <section className="px-4 py-3 bg-white border-b border-[#F3F4F6]">
        <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
          <span className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-white" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
            全部
          </span>
          <span className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            待随访 <span className="text-[#F59E0B]">5</span>
          </span>
          <span className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            异常 <span className="text-[#EF4444]">2</span>
          </span>
          <span className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            已完成
          </span>
          <span className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            近7天
          </span>
        </div>
      </section>

      {/* 患者列表 */}
      <section className="px-4 mt-3 pb-24">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm text-[#6b7280]">共 <span className="font-bold text-[#2E7BF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>28</span> 位患者</span>
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F3F4F6] text-xs text-[#6b7280] cursor-pointer">
            <span>就诊时间</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        
        <div className="space-y-3">
          {[
            { name: '张三', age: 45, gender: '男', cardNo: '6101****1234', bp: '145/90', status: '待随访', statusColor: 'amber', lastVisit: '2024-01-15' },
            { name: '李华', age: 62, gender: '女', cardNo: '6101****5678', bp: '168/98', status: '异常', statusColor: 'red', lastVisit: '2024-01-14' },
            { name: '王芳', age: 38, gender: '女', cardNo: '6101****9012', bp: '118/76', status: '已完成', statusColor: 'green', lastVisit: '2024-01-13' },
            { name: '赵强', age: 55, gender: '男', cardNo: '6101****3456', bp: '152/95', status: '待随访', statusColor: 'amber', lastVisit: '2024-01-12' },
            { name: '孙婷', age: 42, gender: '女', cardNo: '6101****7890', bp: '125/82', status: '已完成', statusColor: 'green', lastVisit: '2024-01-11' },
          ].map((patient, index) => (
            <div key={index} onClick={onViewPatient} className="rounded-2xl bg-white cursor-pointer group transition-all hover:shadow-md overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              <div className="flex items-center gap-3 p-4">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-base font-semibold shrink-0" style={{ background: `linear-gradient(135deg, ${patient.gender === '男' ? '#2E7BF6, #5B9CF9' : '#EC4899, #F472B6'})` }}>
                  {patient.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base font-bold text-[#1f2937]">{patient.name}</span>
                    <span className="text-xs text-[#9ca3af]">{patient.gender} · {patient.age}岁</span>
                    <span className={`px-2 py-0.5 text-[10px] rounded-md font-medium ${
                      patient.statusColor === 'amber' ? 'bg-[#FEF3C7] text-[#F59E0B]' :
                      patient.statusColor === 'red' ? 'bg-[#FEE2E2] text-[#EF4444]' :
                      'bg-[#DCFCE7] text-[#22C55E]'
                    }`}>
                      {patient.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-[#9ca3af]">
                    <span>卡号: <span className="font-mono text-[#6b7280]">{patient.cardNo}</span></span>
                  </div>
                </div>
                <svg className="w-5 h-5 text-[#D1D5DB] group-hover:text-[#2E7BF6] transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              
              {/* 底部信息栏 */}
              <div className="flex items-center justify-between px-4 py-2 bg-[#F9FAFB] border-t border-[#F3F4F6]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span className={`text-xs font-semibold ${patient.statusColor === 'red' ? 'text-[#EF4444]' : 'text-[#2E7BF6]'}`} style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{patient.bp}</span>
                    <span className="text-[10px] text-[#9ca3af]">mmHg</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span className="text-xs text-[#6b7280]">{patient.lastVisit}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="px-2 py-1 rounded-md text-[10px] font-medium text-[#2E7BF6] bg-[#EEF4FF]">病历</button>
                  <button className="px-2 py-1 rounded-md text-[10px] font-medium text-white" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>随访</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
