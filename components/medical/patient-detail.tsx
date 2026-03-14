"use client"

import { useState } from 'react'

// 患者全览二级页面
interface PatientDetailProps {
  onBack: () => void
  patientData?: {
    name: string
    gender: string
    age: number
    phone: string
    cardNo: string
  }
}

// 可折叠卡片组件
function CollapsibleCard({ 
  title, 
  icon, 
  defaultOpen = true, 
  badge,
  children 
}: { 
  title: string
  icon: React.ReactNode
  defaultOpen?: boolean
  badge?: { text: string; color: string }
  children: React.ReactNode 
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  
  return (
    <div className="rounded-xl bg-white overflow-hidden" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
      <div 
        className="flex items-center justify-between p-4 cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#EEF4FF' }}>
            {icon}
          </div>
          <span className="text-sm font-semibold text-[#1f2937]">{title}</span>
          {badge && (
            <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${badge.color}`}>
              {badge.text}
            </span>
          )}
        </div>
        <svg 
          className={`w-5 h-5 text-[#9ca3af] transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      {isOpen && (
        <div className="px-4 pb-4 border-t border-[#F3F4F6]">
          {children}
        </div>
      )}
    </div>
  )
}

export function PatientDetail({ onBack, patientData }: PatientDetailProps) {
  const patient = patientData || {
    name: '张三',
    gender: '男',
    age: 45,
    phone: '138****5678',
    cardNo: '6101****1234'
  }

  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-20" style={{ background: 'linear-gradient(180deg, #165DFF 0%, #4E83FD 60%, #F5F8FC 100%)' }}>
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
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-bold text-white">患者全览</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            </button>
            <button className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 backdrop-blur-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* 患者基础信息卡片 */}
      <div className="px-4 -mt-14 relative z-10">
        <div className="rounded-2xl bg-white p-5" style={{ boxShadow: '0 4px 20px rgba(22, 93, 255, 0.12)' }}>
          <div className="flex items-center gap-4">
            {/* 头像 */}
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-xl font-bold shrink-0" style={{ background: patient.gender === '男' ? 'linear-gradient(135deg, #165DFF 0%, #4E83FD 100%)' : 'linear-gradient(135deg, #EC4899 0%, #F472B6 100%)' }}>
              {patient.name[0]}
            </div>
            {/* 信息 */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl font-bold text-[#1f2937]">{patient.name}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${patient.gender === '男' ? 'bg-[#EEF4FF] text-[#165DFF]' : 'bg-[#FDF2F8] text-[#EC4899]'}`}>
                  {patient.gender}
                </span>
                <span className="text-sm text-[#6b7280]">{patient.age}岁</span>
              </div>
              <div className="flex items-center gap-3 text-xs text-[#9ca3af]">
                <div className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span className="font-mono text-[#374151]">{patient.phone}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-1 text-xs text-[#9ca3af]">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
                <span>就诊卡: <span className="font-mono text-[#374151]">{patient.cardNo}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 模块内容区 */}
      <section className="px-4 mt-4 pb-40 space-y-3">
        {/* 健康档案 */}
        <CollapsibleCard
          title="健康档案"
          icon={<svg className="w-4 h-4 text-[#165DFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
          defaultOpen={true}
        >
          <div className="mt-3 space-y-4">
            <div>
              <div className="text-xs text-[#9ca3af] mb-1">病史</div>
              <p className="text-sm text-[#374151] leading-relaxed">
                <span className="font-semibold text-[#1f2937]">高血压病史3年</span>，长期服用降压药物（硝苯地平缓释片），血压控制情况一般。
              </p>
            </div>
            <div className="h-px bg-[#F3F4F6]"></div>
            <div>
              <div className="text-xs text-[#9ca3af] mb-1">过敏史</div>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-[#FEF3C7] text-[#D97706]">青霉素</span>
                <span className="px-2 py-1 rounded-md text-xs font-medium bg-[#FEE2E2] text-[#EF4444]">磺胺类药物</span>
              </div>
            </div>
            <div className="h-px bg-[#F3F4F6]"></div>
            <div>
              <div className="text-xs text-[#9ca3af] mb-1">既往史</div>
              <p className="text-sm text-[#374151] leading-relaxed">
                <span className="font-semibold text-[#1f2937]">2019年</span> 阑尾炎手术；<span className="font-semibold text-[#1f2937]">2021年</span> 胃镜检查发现浅表性胃炎
              </p>
            </div>
          </div>
        </CollapsibleCard>

        {/* 检查报告 */}
        <CollapsibleCard
          title="检查报告"
          icon={<svg className="w-4 h-4 text-[#165DFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>}
          badge={{ text: '2项异常', color: 'bg-[#FEE2E2] text-[#EF4444]' }}
          defaultOpen={true}
        >
          <div className="mt-3 space-y-3">
            {[
              { name: '血常规', date: '2024-01-15', status: 'normal', thumb: '#E8F5E9' },
              { name: '肝功能', date: '2024-01-15', status: 'abnormal', thumb: '#FFEBEE' },
              { name: '肾功能', date: '2024-01-14', status: 'normal', thumb: '#E8F5E9' },
              { name: '心电图', date: '2024-01-12', status: 'abnormal', thumb: '#FFEBEE' },
            ].map((report, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-[#F9FAFB] cursor-pointer hover:bg-[#F3F4F6] transition-colors">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: report.thumb }}
                >
                  {report.status === 'abnormal' ? (
                    <svg className="w-6 h-6 text-[#EF4444]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6 text-[#22C55E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#1f2937]">{report.name}</span>
                    {report.status === 'abnormal' && (
                      <span className="text-[10px] font-medium text-[#EF4444]">异常</span>
                    )}
                  </div>
                  <span className="text-xs text-[#9ca3af]">{report.date}</span>
                </div>
                <svg className="w-4 h-4 text-[#D1D5DB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            ))}
          </div>
        </CollapsibleCard>

        {/* 随访记录 */}
        <CollapsibleCard
          title="随访记录"
          icon={<svg className="w-4 h-4 text-[#165DFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
          defaultOpen={false}
        >
          <div className="mt-3 space-y-3">
            {[
              { date: '2024-01-15', type: '电话随访', doctor: '李医生', content: '血压控制良好，继续服药观察' },
              { date: '2024-01-08', type: '门诊复诊', doctor: '李医生', content: '调整用药方案，增加氨氯地平' },
              { date: '2023-12-25', type: '电话随访', doctor: '王医生', content: '患者反映偶有头晕，建议来院检查' },
            ].map((record, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-[#F9FAFB]">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-medium bg-[#EEF4FF] text-[#165DFF]">{record.type}</span>
                    <span className="text-xs text-[#9ca3af]">{record.date}</span>
                  </div>
                  <span className="text-xs text-[#6b7280]">{record.doctor}</span>
                </div>
                <p className="text-sm text-[#374151] leading-relaxed">{record.content}</p>
              </div>
            ))}
          </div>
        </CollapsibleCard>

        {/* 收费记录 */}
        <CollapsibleCard
          title="收费记录"
          icon={<svg className="w-4 h-4 text-[#165DFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
          defaultOpen={false}
        >
          <div className="mt-3 space-y-3">
            {[
              { date: '2024-01-15', items: '门诊挂号、血常规、肝功能', amount: '328.00', status: '已支付' },
              { date: '2024-01-08', items: '门诊挂号、心电图', amount: '156.00', status: '已支付' },
              { date: '2023-12-25', items: '门诊挂号', amount: '25.00', status: '已支付' },
            ].map((record, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#F9FAFB]">
                <div>
                  <div className="text-sm font-medium text-[#1f2937] mb-1">{record.items}</div>
                  <span className="text-xs text-[#9ca3af]">{record.date}</span>
                </div>
                <div className="text-right">
                  <div className="text-base font-bold text-[#165DFF]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>
                    ¥{record.amount}
                  </div>
                  <span className="text-[10px] text-[#22C55E]">{record.status}</span>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleCard>
      </section>

      {/* 底部操作区 */}
      <div className="fixed bottom-16 left-0 right-0 z-20">
        <div className="max-w-[390px] mx-auto px-4">
          <div className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-white" style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}>
            <button 
              className="flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-[#165DFF] bg-[#EEF4FF] transition-all hover:bg-[#DBEAFE] active:scale-95"
              style={{ width: '80px', height: '32px' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              编辑档案
            </button>
            <button 
              className="flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-white transition-all hover:opacity-90 active:scale-95"
              style={{ width: '80px', height: '32px', background: 'linear-gradient(135deg, #165DFF 0%, #4E83FD 100%)' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              发起随访
            </button>
            <button 
              className="flex items-center justify-center gap-1 rounded-lg text-xs font-medium text-[#165DFF] bg-[#EEF4FF] transition-all hover:bg-[#DBEAFE] active:scale-95"
              style={{ width: '80px', height: '32px' }}
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              开检查单
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
