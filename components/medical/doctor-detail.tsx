"use client"

// 医生详情二级页面
interface DoctorDetailProps {
  onBack: () => void
  fromTab: 'patients' | 'profile'
}

export function DoctorDetail({ onBack, fromTab }: DoctorDetailProps) {
  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-32" style={{ background: 'linear-gradient(180deg, #2E7BF6 0%, #5B9CF9 60%, #F5F8FC 100%)' }}>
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
        <div className="absolute top-[-20px] right-[-30px] w-40 h-40 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)' }}></div>
        <div className="absolute top-[60px] left-[-40px] w-32 h-32 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.9) 0%, transparent 70%)' }}></div>
        
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-white">医生详情</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 医生信息卡片 */}
      <div className="px-4 -mt-24 relative z-10">
        <div className="rounded-2xl bg-white p-5" style={{ boxShadow: '0 4px 20px rgba(46, 123, 246, 0.12)' }}>
          <div className="flex flex-col items-center mb-4">
            {/* 头像 */}
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-3" style={{ background: 'linear-gradient(135deg, #2E7BF6 0%, #5B9CF9 100%)' }}>
              李
            </div>
            <div className="flex items-center gap-2 mb-1">
              <h2 className="text-xl font-bold text-[#1f2937]">李明</h2>
              <span className="px-2 py-0.5 rounded text-[10px] font-medium text-white" style={{ background: 'linear-gradient(135deg, #FF9F43 0%, #FFB76B 100%)' }}>已认证</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#6b7280]">
              <span className="px-2 py-0.5 rounded-md text-xs font-medium text-[#2E7BF6] bg-[#EEF4FF]">主治医师</span>
              <span>心内科</span>
            </div>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-xl bg-[#F9FAFB]">
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-[#2E7BF6]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>156</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">管理患者</span>
            </div>
            <div className="flex flex-col items-center border-x border-[#E5E7EB]">
              <span className="text-2xl font-bold text-[#22C55E]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>4.9</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">评分</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold text-[#F59E0B]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>8</span>
              <span className="text-[10px] text-[#9ca3af] mt-0.5">从医年限</span>
            </div>
          </div>
        </div>
      </div>

      {/* 详细信息 */}
      <section className="px-4 mt-4 pb-24 space-y-3">
        {/* 基本信息 */}
        <div className="rounded-2xl bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 className="text-sm font-semibold text-[#1f2937] mb-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#EEF4FF] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#2E7BF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            基本信息
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#F3F4F6]">
              <span className="text-sm text-[#6b7280]">工号</span>
              <span className="text-sm font-medium text-[#1f2937] font-mono">DOC20230156</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F3F4F6]">
              <span className="text-sm text-[#6b7280]">所属科室</span>
              <span className="text-sm font-medium text-[#1f2937]">心血管内科</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F3F4F6]">
              <span className="text-sm text-[#6b7280]">职称</span>
              <span className="text-sm font-medium text-[#1f2937]">主治医师</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-[#6b7280]">联系电话</span>
              <span className="text-sm font-medium text-[#2E7BF6] font-mono">138****5678</span>
            </div>
          </div>
        </div>

        {/* 专业擅长 */}
        <div className="rounded-2xl bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 className="text-sm font-semibold text-[#1f2937] mb-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#ECFDF5] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#22C55E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            专业擅长
          </h3>
          <div className="flex flex-wrap gap-2">
            {['高血压', '冠心病', '心律失常', '心力衰竭', '动脉硬化', '心电图解读'].map((tag, idx) => (
              <span key={idx} className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#2E7BF6] bg-[#EEF4FF]">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* 个人简介 */}
        <div className="rounded-2xl bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 className="text-sm font-semibold text-[#1f2937] mb-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#F5F3FF] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#8B5CF6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            个人简介
          </h3>
          <p className="text-sm text-[#374151] leading-relaxed">
            毕业于北京大学医学部，从事心血管内科临床工作8年。曾在北京协和医院进修学习，擅长高血压、冠心病、心律失常等心血管疾病的诊断与治疗。发表学术论文12篇，参与省级科研项目2项。
          </p>
        </div>

        {/* 出诊时间 */}
        <div className="rounded-2xl bg-white p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
          <h3 className="text-sm font-semibold text-[#1f2937] mb-3 flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-[#FFF7ED] flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-[#F59E0B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            出诊时间
          </h3>
          <div className="grid grid-cols-7 gap-1.5">
            {['一', '二', '三', '四', '五', '六', '日'].map((day, idx) => (
              <div key={idx} className="text-center">
                <span className="text-[10px] text-[#9ca3af] block mb-1">周{day}</span>
                <span className={`w-8 h-8 rounded-lg text-[10px] font-medium flex items-center justify-center mx-auto ${
                  [0, 2, 4].includes(idx) 
                    ? 'bg-[#22C55E] text-white' 
                    : idx === 1 
                      ? 'bg-[#FEF3C7] text-[#F59E0B]' 
                      : 'bg-[#F3F4F6] text-[#9ca3af]'
                }`}>
                  {[0, 2, 4].includes(idx) ? '全' : idx === 1 ? '上' : '休'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
