// 模块4：个人中心模块
interface ProfileProps {
  onViewDoctor?: () => void
}

export function Profile({ onViewDoctor }: ProfileProps) {
  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-24" style={{ background: 'linear-gradient(180deg, #2E7BF6 0%, #5B9CF9 50%, #8BB8F9 100%)' }}>
        {/* 状态栏 */}
        <div className="flex items-center justify-between px-2 py-1 mb-3">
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
        <div className="absolute top-[-30px] right-[-40px] w-40 h-40 rounded-full opacity-20" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}></div>
        <div className="absolute top-[60px] left-[-30px] w-24 h-24 rounded-full opacity-15" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, transparent 70%)' }}></div>
        
        {/* 顶部操作栏 */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-lg font-bold text-white">个人中心</h1>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
        </div>
      </header>

      {/* 医生信息卡片 - 悬浮样式 */}
      <div className="px-4 -mt-14 relative z-10">
        <div 
          className="rounded-2xl bg-white p-5 shadow-lg cursor-pointer transition-all hover:shadow-xl active:scale-[0.99]" 
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
          onClick={onViewDoctor}
        >
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-xl overflow-hidden ring-2 ring-[#2E7BF6]/20">
                <div className="w-full h-full flex items-center justify-center text-white text-xl font-bold" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
                  李
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#22C55E] border-2 border-white flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-lg font-bold text-[#1f2937]">李明</h2>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium text-white" style={{ background: 'linear-gradient(135deg, #FF9F43 0%, #FFB76B 100%)' }}>已认证</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-[#6b7280]">
                <span className="px-2 py-0.5 rounded-md text-xs font-medium text-[#2E7BF6] bg-[#EEF4FF]">主治医师</span>
                <span>心内科</span>
              </div>
              <div className="flex items-center gap-1 mt-1 text-xs text-[#9ca3af]">
                <span>工号:</span>
                <span className="font-mono">DOC20230156</span>
              </div>
            </div>
            <svg className="w-5 h-5 text-[#D1D5DB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-3 gap-3 mt-5 pt-5 border-t border-[#F3F4F6]">
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-[#2E7BF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>156</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">管理患者</span>
            </div>
            <div className="flex flex-col items-center border-x border-[#F3F4F6]">
              <span className="text-xl font-bold text-[#22C55E]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>89</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">本月诊疗</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xl font-bold text-[#8B5CF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>42</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">AI辅助</span>
            </div>
          </div>
        </div>
      </div>

      {/* 功能入口 */}
      <section className="px-4 mt-4">
        <div className="grid grid-cols-4 gap-3">
          {[
            { icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', label: '我的报告', bgColor: '#EEF4FF', iconColor: '#2E7BF6', badge: '23' },
            { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: '排班表', bgColor: '#ECFDF5', iconColor: '#22C55E' },
            { icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: '收入统计', bgColor: '#FFF7ED', iconColor: '#F59E0B' },
            { icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', label: '病历模板', bgColor: '#F5F3FF', iconColor: '#8B5CF6' },
          ].map((item, index) => (
            <div key={index} className="relative flex flex-col items-center p-3 rounded-2xl bg-white cursor-pointer transition-all hover:shadow-md" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
              {item.badge && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#EF4444] text-white text-[10px] font-medium flex items-center justify-center">{item.badge}</span>
              )}
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-1.5" style={{ background: item.bgColor }}>
                <svg className="w-5 h-5" style={{ color: item.iconColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
              </div>
              <span className="text-[11px] font-medium text-[#374151]">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 功能菜单列表 */}
      <section className="px-4 mt-4 pb-24">
        <div className="rounded-2xl bg-white overflow-hidden shadow-sm" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          {[
            { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', label: '我的患者', badge: '156', bgColor: '#EEF4FF', iconColor: '#2E7BF6' },
            { icon: 'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9', label: '消息通知', badge: '3', badgeType: 'red', bgColor: '#FEE2E2', iconColor: '#EF4444' },
            { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', label: '账号安全', bgColor: '#ECFDF5', iconColor: '#22C55E' },
            { icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z', label: '系统设置', bgColor: '#F3F4F6', iconColor: '#6B7280' },
            { icon: 'M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: '帮助中心', bgColor: '#F3F4F6', iconColor: '#6B7280' },
            { icon: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z', label: '关于我们', bgColor: '#F3F4F6', iconColor: '#6B7280' },
          ].map((item, index) => (
            <div key={index} className={`flex items-center gap-3 px-4 py-4 cursor-pointer group transition-colors hover:bg-[#F9FAFB] ${index !== 5 ? 'border-b border-[#F3F4F6]' : ''}`}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.bgColor }}>
                <svg className="w-5 h-5" style={{ color: item.iconColor }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                </svg>
              </div>
              <span className="flex-1 text-sm font-medium text-[#374151]">{item.label}</span>
              {item.badge && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                  item.badgeType === 'red' 
                    ? 'text-white bg-[#EF4444]' 
                    : 'text-[#6b7280] bg-[#F3F4F6]'
                }`}>
                  {item.badge}
                </span>
              )}
              <svg className="w-5 h-5 text-[#D1D5DB] group-hover:text-[#2E7BF6] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          ))}
        </div>

        {/* 退出登录 */}
        <button className="w-full mt-4 py-3.5 rounded-xl text-sm font-medium text-[#EF4444] bg-white transition-all hover:bg-[#FEE2E2]" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          退出登录
        </button>
      </section>
    </div>
  )
}
