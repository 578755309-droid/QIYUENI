// 模块3：AI诊疗助手模块
export function AIAssistant() {
  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden flex flex-col bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-4" style={{ background: 'linear-gradient(180deg, #8B5CF6 0%, #A78BFA 60%, #F5F8FC 100%)' }}>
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
        
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <h1 className="text-lg font-bold text-white">AI诊疗助手</h1>
          <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </div>
        </div>

        {/* 当前患者卡片 */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/95 shadow-lg" style={{ boxShadow: '0 4px 20px rgba(139, 92, 246, 0.15)' }}>
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-sm font-semibold" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
            张
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#1f2937]">张三</span>
              <span className="text-xs text-[#9ca3af]">男 · 45岁</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-[#FEF3C7] text-[#F59E0B]">高血压</span>
            </div>
            <span className="text-xs text-[#6b7280]">心内科 · 血压: <span className="font-mono text-[#2E7BF6] font-semibold">145/90</span> mmHg</span>
          </div>
          <div className="px-2 py-1 rounded-lg bg-[#F5F3FF] text-[10px] font-medium text-[#8B5CF6] cursor-pointer">
            切换
          </div>
        </div>
      </header>

      {/* 功能标签栏 */}
      <div className="px-4 py-3 bg-white border-b border-[#F3F4F6]">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full text-xs font-medium text-white" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' }}>
            智能问诊
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            临床指南
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            病历分析
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-medium text-[#374151] bg-[#F3F4F6]">
            用药建议
          </span>
        </div>
      </div>

      {/* 对话区域 */}
      <section className="flex-1 px-4 py-4 overflow-y-auto">
        <div className="space-y-4">
          {/* 医生消息 */}
          <div className="flex justify-end">
            <div className="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-md text-sm text-white leading-relaxed" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
              张三的血压145/90，需要什么诊疗建议？
            </div>
          </div>
          
          {/* AI回复 */}
          <div className="flex gap-2">
            <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' }}>
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="max-w-[80%]">
              <span className="text-[10px] text-[#9ca3af] mb-1 block">AI诊疗助手</span>
              <div className="rounded-2xl rounded-tl-md bg-white p-4 shadow-sm" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <p className="text-sm text-[#374151] mb-3">根据患者张三的病情分析：</p>
                
                {/* 患者信息卡片 */}
                <div className="rounded-xl bg-[#F9FAFB] p-3 mb-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#EEF4FF] flex items-center justify-center">
                        <svg className="w-3 h-3 text-[#2E7BF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </span>
                      <span className="text-[#6b7280]">张三，男，<span className="font-mono font-semibold text-[#1f2937]">45</span>岁</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-md bg-[#FEF3C7] flex items-center justify-center">
                        <svg className="w-3 h-3 text-[#F59E0B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      </span>
                      <span className="text-[#6b7280]">血压: <span className="font-mono font-semibold text-[#F59E0B]">145/90</span></span>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-[#E5E7EB] flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#FEF3C7] text-[#F59E0B]">中等风险</span>
                    <span className="text-[10px] text-[#9ca3af]">轻度偏高，需关注</span>
                  </div>
                </div>

                <p className="text-sm font-semibold text-[#8B5CF6] mb-2 flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  诊疗建议
                </p>
                <div className="space-y-2 text-sm text-[#374151]">
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF4FF] text-[#2E7BF6] text-xs flex items-center justify-center font-medium">1</span>
                    <span>建议低盐饮食，每日钠摄入量控制在2g以下</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF4FF] text-[#2E7BF6] text-xs flex items-center justify-center font-medium">2</span>
                    <span>适量运动，每周进行150分钟中等强度有氧运动</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#F5F3FF] text-[#8B5CF6] text-xs flex items-center justify-center font-medium">3</span>
                    <span><span className="font-semibold text-[#8B5CF6]">3天后随访</span>复测血压</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF4FF] text-[#2E7BF6] text-xs flex items-center justify-center font-medium">4</span>
                    <span>如血压持续偏高，考虑启动药物治疗</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 医生追问 */}
          <div className="flex justify-end">
            <div className="max-w-[75%] px-4 py-3 rounded-2xl rounded-tr-md text-sm text-white leading-relaxed" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
              患者有糖尿病史，需要注意什么？
            </div>
          </div>

          {/* AI回复2 */}
          <div className="flex gap-2">
            <div className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' }}>
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="max-w-[80%]">
              <span className="text-[10px] text-[#9ca3af] mb-1 block">AI诊疗助手</span>
              <div className="rounded-2xl rounded-tl-md bg-white p-4 shadow-sm" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                <div className="flex items-center gap-2 mb-3 p-2 rounded-lg bg-[#FEE2E2]">
                  <svg className="w-4 h-4 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <span className="text-xs font-medium text-[#EF4444]">合并糖尿病，需特别注意！</span>
                </div>
                
                <div className="space-y-2 text-sm text-[#374151]">
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#FEE2E2] text-[#EF4444] text-xs flex items-center justify-center font-medium">1</span>
                    <span>血压控制目标更严格，建议<span className="font-mono font-semibold">&lt;130/80</span> mmHg</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#DCFCE7] text-[#22C55E] text-xs flex items-center justify-center font-medium">2</span>
                    <span>优先选用ACEI/ARB类降压药物（肾脏保护）</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF4FF] text-[#2E7BF6] text-xs flex items-center justify-center font-medium">3</span>
                    <span>定期监测肾功能和尿微量白蛋白</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-[#EEF4FF] text-[#2E7BF6] text-xs flex items-center justify-center font-medium">4</span>
                    <span>同时监测血糖变化，注意药物相互作用</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 底部输入区 */}
      <div className="px-4 py-3 pb-24 bg-white border-t border-[#F3F4F6]">
        <div className="flex items-center gap-2 mb-3">
          <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-medium text-[#2E7BF6] bg-[#EEF4FF]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            生成报告
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-medium text-[#22C55E] bg-[#DCFCE7]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            临床指南
          </button>
          <button className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-medium text-white" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
            语音
          </button>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#F3F4F6]">
          <input 
            type="text" 
            placeholder="输入问题，开始智能问诊..." 
            className="flex-1 bg-transparent text-sm text-[#374151] placeholder-[#9ca3af] outline-none"
            readOnly
          />
          <button className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)' }}>
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
