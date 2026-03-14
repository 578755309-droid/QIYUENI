"use client"

import { useState } from 'react'

// 待就诊二级页面
interface PendingVisitProps {
  onBack: () => void
}

export function PendingVisit({ onBack }: PendingVisitProps) {
  const [searchText, setSearchText] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedItems, setSelectedItems] = useState<number[]>([])

  const filters = [
    { id: 'all', label: '全部' },
    { id: 'waiting', label: '待叫号' },
    { id: 'called', label: '已叫号' },
    { id: 'missed', label: '过号' },
  ]

  const patients = [
    { id: 1, seq: '001', name: '张三', gender: '男', age: 45, phone: '138****5678', time: '09:30', type: '复诊', status: 'waiting', dept: '心内科', doctor: '李明' },
    { id: 2, seq: '002', name: '李华', gender: '女', age: 62, phone: '139****1234', time: '09:45', type: '初诊', status: 'waiting', dept: '心内科', doctor: '李明' },
    { id: 3, seq: '003', name: '王芳', gender: '女', age: 38, phone: '137****9876', time: '10:00', type: '复诊', status: 'called', dept: '心内科', doctor: '李明' },
    { id: 4, seq: '004', name: '赵伟', gender: '男', age: 55, phone: '136****5432', time: '10:15', type: '初诊', status: 'waiting', dept: '心内科', doctor: '李明' },
    { id: 5, seq: '005', name: '刘敏', gender: '女', age: 28, phone: '135****8765', time: '10:30', type: '复诊', status: 'missed', dept: '心内科', doctor: '李明' },
    { id: 6, seq: '006', name: '陈刚', gender: '男', age: 70, phone: '158****2345', time: '10:45', type: '复诊', status: 'waiting', dept: '心内科', doctor: '李明' },
  ]

  const filteredPatients = patients.filter(p => {
    const matchSearch = p.name.includes(searchText) || p.phone.includes(searchText) || p.seq.includes(searchText)
    const matchFilter = activeFilter === 'all' || p.status === activeFilter
    return matchSearch && matchFilter
  })

  const toggleSelect = (id: number) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (selectedItems.length === filteredPatients.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredPatients.map(p => p.id))
    }
  }

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'waiting':
        return { bg: '#FEF3C7', text: '#D97706', label: '待叫号' }
      case 'called':
        return { bg: '#DBEAFE', text: '#165DFF', label: '已叫号' }
      case 'missed':
        return { bg: '#FEE2E2', text: '#DC2626', label: '过号' }
      default:
        return { bg: '#F3F4F6', text: '#6B7280', label: '未知' }
    }
  }

  const stats = {
    total: patients.length,
    waiting: patients.filter(p => p.status === 'waiting').length,
    called: patients.filter(p => p.status === 'called').length,
    missed: patients.filter(p => p.status === 'missed').length,
  }

  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F7FA]">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-40 px-4 pt-2 pb-3" style={{ background: 'linear-gradient(180deg, #165DFF 0%, #4080FF 100%)' }}>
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

        {/* 标题栏 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={onBack}
              className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 hover:bg-white/30 transition-colors"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <h1 className="text-lg font-semibold text-white">待就诊列表</h1>
          </div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-white bg-white/20 hover:bg-white/30 transition-colors">
              刷新
            </button>
          </div>
        </div>
      </header>

      {/* 统计概览 */}
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="grid grid-cols-4 gap-2">
          <div className="text-center p-2 rounded-lg bg-[#F5F7FA]">
            <div className="text-lg font-bold text-[#1F2937]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{stats.total}</div>
            <div className="text-[10px] text-[#6B7280]">总计</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-[#FEF3C7]/50">
            <div className="text-lg font-bold text-[#D97706]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{stats.waiting}</div>
            <div className="text-[10px] text-[#D97706]">待叫号</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-[#DBEAFE]/50">
            <div className="text-lg font-bold text-[#165DFF]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{stats.called}</div>
            <div className="text-[10px] text-[#165DFF]">已叫号</div>
          </div>
          <div className="text-center p-2 rounded-lg bg-[#FEE2E2]/50">
            <div className="text-lg font-bold text-[#DC2626]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>{stats.missed}</div>
            <div className="text-[10px] text-[#DC2626]">过号</div>
          </div>
        </div>
      </div>

      {/* 搜索筛选区 */}
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        {/* 搜索框 */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#F5F7FA] mb-3">
          <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="搜索患者姓名/手机号/序号"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="flex-1 bg-transparent text-sm text-[#1F2937] placeholder-[#9CA3AF] outline-none"
          />
          {searchText && (
            <button onClick={() => setSearchText('')} className="p-0.5">
              <svg className="w-4 h-4 text-[#9CA3AF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {/* 状态筛选 */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeFilter === filter.id
                  ? 'text-white'
                  : 'bg-[#F5F7FA] text-[#6B7280] hover:bg-[#E5E7EB]'
              }`}
              style={activeFilter === filter.id ? { background: 'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)' } : {}}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* 批量操作栏 */}
      {selectedItems.length > 0 && (
        <div className="px-4 py-2 bg-[#EEF4FF] border-b border-[#DBEAFE] flex items-center justify-between">
          <span className="text-xs text-[#165DFF]">已选择 {selectedItems.length} 项</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded text-xs font-medium text-white" style={{ background: '#165DFF' }}>
              批量叫号
            </button>
            <button className="px-3 py-1 rounded text-xs font-medium text-[#6B7280] bg-white border border-[#E5E7EB]">
              取消选择
            </button>
          </div>
        </div>
      )}

      {/* 列表区域 */}
      <div className="px-4 py-3 pb-24">
        {/* 列表头部 */}
        <div className="flex items-center gap-2 px-3 py-2 mb-2 text-[10px] font-medium text-[#9CA3AF] uppercase">
          <div className="w-5 flex-shrink-0">
            <input
              type="checkbox"
              checked={selectedItems.length === filteredPatients.length && filteredPatients.length > 0}
              onChange={toggleSelectAll}
              className="w-3.5 h-3.5 rounded border-[#D1D5DB] text-[#165DFF] focus:ring-[#165DFF]"
            />
          </div>
          <div className="w-8 flex-shrink-0 text-center">序号</div>
          <div className="flex-1 min-w-0">患者信息</div>
          <div className="w-12 flex-shrink-0 text-center">时间</div>
          <div className="w-14 flex-shrink-0 text-center">状态</div>
          <div className="w-16 flex-shrink-0 text-center">操作</div>
        </div>

        {/* 患者列表 */}
        <div className="space-y-2">
          {filteredPatients.map((patient) => {
            const statusStyle = getStatusStyle(patient.status)
            return (
              <div 
                key={patient.id}
                className={`rounded-xl bg-white p-3 transition-all ${
                  selectedItems.includes(patient.id) ? 'ring-2 ring-[#165DFF]/30' : ''
                }`}
                style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}
              >
                <div className="flex items-center gap-2">
                  {/* 复选框 */}
                  <div className="w-5 flex-shrink-0">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(patient.id)}
                      onChange={() => toggleSelect(patient.id)}
                      className="w-3.5 h-3.5 rounded border-[#D1D5DB] text-[#165DFF] focus:ring-[#165DFF]"
                    />
                  </div>

                  {/* 序号 */}
                  <div className="w-8 flex-shrink-0 text-center">
                    <span className="text-sm font-bold text-[#165DFF]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>
                      {patient.seq}
                    </span>
                  </div>

                  {/* 患者信息 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-[#1F2937]">{patient.name}</span>
                      <span className="text-[10px] text-[#9CA3AF]">{patient.gender} · {patient.age}岁</span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                        patient.type === '初诊' ? 'bg-[#DCFCE7] text-[#16A34A]' : 'bg-[#EEF4FF] text-[#165DFF]'
                      }`}>
                        {patient.type}
                      </span>
                    </div>
                    <div className="text-[10px] text-[#9CA3AF] mt-0.5 truncate">
                      {patient.phone} · {patient.dept}
                    </div>
                  </div>

                  {/* 就诊时间 */}
                  <div className="w-12 flex-shrink-0 text-center">
                    <span className="text-xs font-medium text-[#374151]" style={{ fontFamily: 'Menlo, Monaco, monospace' }}>
                      {patient.time}
                    </span>
                  </div>

                  {/* 状态标签 */}
                  <div className="w-14 flex-shrink-0 text-center">
                    <span 
                      className="inline-block px-2 py-1 rounded-lg text-[10px] font-semibold"
                      style={{ background: statusStyle.bg, color: statusStyle.text }}
                    >
                      {statusStyle.label}
                    </span>
                  </div>

                  {/* 操作按钮 */}
                  <div className="w-16 flex-shrink-0 flex justify-center">
                    <button 
                      className="px-2 py-1 rounded text-[10px] font-medium text-white transition-all hover:opacity-90"
                      style={{ background: 'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)' }}
                    >
                      叫号
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* 空状态 */}
        {filteredPatients.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="w-16 h-16 rounded-full bg-[#F5F7FA] flex items-center justify-center mb-3">
              <svg className="w-8 h-8 text-[#D1D5DB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <span className="text-sm text-[#9CA3AF]">暂无待就诊患者</span>
          </div>
        )}
      </div>

      {/* 底部操作栏 */}
      <div className="fixed bottom-16 left-0 right-0 max-w-[390px] mx-auto px-4 py-3 bg-white border-t border-[#E5E7EB]" style={{ boxShadow: '0 -2px 10px rgba(0,0,0,0.05)' }}>
        <div className="flex items-center justify-between">
          <div className="text-xs text-[#6B7280]">
            共 <span className="font-semibold text-[#1F2937]">{filteredPatients.length}</span> 位患者
          </div>
          <div className="flex items-center gap-2">
            <button className="px-4 py-2 rounded-lg text-xs font-medium text-[#374151] bg-[#F5F7FA] hover:bg-[#E5E7EB] transition-colors">
              导出列表
            </button>
            <button 
              className="px-4 py-2 rounded-lg text-xs font-medium text-white transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #165DFF 0%, #4080FF 100%)' }}
            >
              批量叫号
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
