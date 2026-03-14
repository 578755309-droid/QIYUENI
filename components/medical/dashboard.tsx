// 模块1：系统工作台（首页）
interface DashboardProps {
  onViewExam?: () => void
  onViewPending?: () => void
  onViewPatient?: () => void
}

export function Dashboard({ onViewExam, onViewPending, onViewPatient }: DashboardProps) {
  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-6" style={{ background: 'linear-gradient(180deg, #2E7BF6 0%, #5B9CF9 50%, #F5F8FC 100%)' }}>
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
        <div className="absolute top-[-20px] right-[-30px] w-32 h-32 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}></div>
        <div className="absolute top-[-20px] left-[-20px] w-20 h-20 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}></div>
        
        {/* 顶部操作栏 */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <div className="relative w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF6B6B] text-[10px] text-white flex items-center justify-center font-medium">3</span>
            </div>
          </div>
        </div>

        {/* 医生信息卡片 */}
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/95 shadow-lg cursor-pointer group" style={{ boxShadow: '0 4px 20px rgba(46, 123, 246, 0.15)' }}>
          <div className="relative">
            <div className="w-14 h-14 rounded-xl overflow-hidden ring-2 ring-[#2E7BF6]/20">
              <div className="w-full h-full flex items-center justify-center text-white text-lg font-semibold" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
                李
              </div>
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold text-[#1a1a2e]">李明医生</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium text-white" style={{ background: 'linear-gradient(135deg, #FF9F43 0%, #FFB76B 100%)' }}>认证</span>
            </div>
            <span className="text-xs text-[#6b7280]">心内科 · 主治医师</span>
            <div className="flex items-center gap-3 mt-1">
              <span className="text-[10px] text-[#9ca3af]">工号: <span className="font-mono">DOC20230156</span></span>
            </div>
          </div>
          <svg className="w-5 h-5 text-[#c9d1d9] group-hover:text-[#2E7BF6] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </header>

      {/* 核心数据区 */}
      <section className="px-4 -mt-2">
        <div className="rounded-2xl p-4 bg-white shadow-sm" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-[#1f2937]">今日工作概览</h2>
            <span className="text-xs text-[#2E7BF6] cursor-pointer">查看详情</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="flex flex-col items-center p-3 rounded-xl bg-[#EEF4FF]">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-[#2E7BF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>12</span>
              <span className="text-[10px] text-[#6b7280] mt-0.5">今日接诊</span>
            </div>
            <div 
              className="flex flex-col items-center p-3 rounded-xl bg-[#FFF7ED] cursor-pointer transition-all hover:scale-[1.02] active:scale-[0.98]"
              onClick={onViewPending}
            >
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 100%)' }}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-[#F59E0B]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>5</span>
              <span className="text-[10px] text-[#6b7280] mt-0.5">待处理</span>
            </div>
            <div className="flex flex-col items-center p-3 rounded-xl bg-[#FEF2F2]">
              <div className="w-10 h-10 rounded-full flex items-center justify-center mb-2" style={{ background: 'linear-gradient(135deg, #EF4444 0%, #F87171 100%)' }}>
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <span className="text-2xl font-bold text-[#EF4444]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>2</span>
              <span className="text-[10px] text-[#6b7280] mt-0.5">异常指标</span>
            </div>
          </div>
        </div>
      </section>

      {/* 快捷入口 */}
      <section className="px-4 mt-4">
        <h2 className="text-sm font-semibold text-[#1f2937] mb-3">快捷入口</h2>
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', label: '患者管理', bgColor: '#EEF4FF', iconColor: '#2E7BF6', action: null },
            { icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', label: '检查管理', bgColor: '#ECFDF5', iconColor: '#10B981', action: 'exam' },
            { icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', label: 'AI助手', bgColor: '#F5F3FF', iconColor: '#8B5CF6', action: null },
            { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: '排班管理', bgColor: '#FFF7ED', iconColor: '#F59E0B', action: null },
          ].map((item, index) => (
            <div 
              key={index} 
              onClick={() => item.action === 'exam' && onViewExam?.()}
              className="flex flex-col items-center p-3 rounded-2xl bg-white cursor-pointer transition-all hover:scale-[1.02] shadow-sm" 
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            >
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-2" style={{ background: item.bgColor }}>
                <svg className="w-5 h-5" style={{ color: item.iconColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
              </div>
              <span className="text-[11px] font-medium text-[#374151]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 今日待办 */}
      <section className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-[#1f2937]">今日待办</h2>
          <span className="text-xs text-[#2E7BF6] cursor-pointer" onClick={onViewPending}>查看全部</span>
        </div>
        <div className="rounded-2xl bg-white p-4 shadow-sm" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          {[
            { time: '09:30', name: '张三', type: '复诊', status: 'waiting', desc: '高血压随访' },
            { time: '10:00', name: '李华', type: '初诊', status: 'urgent', desc: '心悸胸闷' },
            { time: '10:30', name: '王芳', type: '会诊', status: 'normal', desc: '术前评估' },
          ].map((item, index) => (
            <div key={index} className={`flex items-center gap-3 py-3 ${index !== 2 ? 'border-b border-[#F3F4F6]' : ''}`}>
              <div className="w-12 text-center">
                <span className="text-sm font-semibold text-[#1f2937]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{item.time}</span>
              </div>
              <div className="w-px h-8 bg-[#E5E7EB]"></div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#1f2937]">{item.name}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                    item.status === 'urgent' ? 'bg-[#FEE2E2] text-[#EF4444]' :
                    item.status === 'waiting' ? 'bg-[#FEF3C7] text-[#F59E0B]' :
                    'bg-[#DBEAFE] text-[#2E7BF6]'
                  }`}>{item.type}</span>
                </div>
                <span className="text-xs text-[#9ca3af]">{item.desc}</span>
              </div>
              <svg className="w-5 h-5 text-[#D1D5DB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>
      </section>

      {/* 最近患者 */}
      <section className="px-4 mt-4 pb-24">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-[#1f2937]">最近患者</h2>
          <span className="text-xs text-[#2E7BF6] cursor-pointer">查看全部</span>
        </div>
        <div className="space-y-3">
          {[
            { name: '张三', age: 45, gender: '男', status: '待随访', bp: '145/90', avatar: '#2E7BF6' },
            { name: '李华', age: 62, gender: '女', status: '已完成', bp: '128/82', avatar: '#EC4899' },
          ].map((patient, index) => (
            <div 
              key={index} 
              onClick={onViewPatient}
              className="flex items-center gap-3 p-3 rounded-2xl bg-white cursor-pointer group shadow-sm transition-all hover:shadow-md active:scale-[0.98]" 
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            >
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-sm font-semibold" style={{ background: `linear-gradient(135deg, ${patient.avatar} 0%, ${patient.avatar}99 100%)` }}>
                {patient.name[0]}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[#1f2937]">{patient.name}</span>
                  <span className="text-xs text-[#9ca3af]">{patient.gender} · {patient.age}岁</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs text-[#6b7280]">血压:</span>
                  <span className="text-xs font-semibold text-[#2E7BF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{patient.bp}</span>
                  <span className="text-[10px] text-[#9ca3af]">mmHg</span>
                </div>
              </div>
              <span className={`px-2 py-1 text-[10px] rounded-lg font-medium ${patient.status === '待随访' ? 'bg-[#FEF3C7] text-[#F59E0B]' : 'bg-[#DCFCE7] text-[#22C55E]'}`}>
                {patient.status}
              </span>
              <svg className="w-5 h-5 text-[#D1D5DB] group-hover:text-[#2E7BF6] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
