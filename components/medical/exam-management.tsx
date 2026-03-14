"use client"

import { useState } from 'react'

// 检查管理二级页
interface ExamManagementProps {
  onBack: () => void
}

type ExamStatus = 'pending' | 'completed' | 'abnormal'
type FilterStatus = 'all' | ExamStatus

interface ExamItem {
  id: string
  patientName: string
  patientId: string
  examType: string
  orderTime: string
  status: ExamStatus
  doctor: string
}

export function ExamManagement({ onBack }: ExamManagementProps) {
  const [searchText, setSearchText] = useState('')
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all')
  const [selectedItems, setSelectedItems] = useState<string[]>([])

  const examList: ExamItem[] = [
    { id: 'EX20240301001', patientName: '张三', patientId: 'P001', examType: '心电图', orderTime: '2024-03-01 09:30', status: 'completed', doctor: '李明' },
    { id: 'EX20240301002', patientName: '李华', patientId: 'P002', examType: '血常规', orderTime: '2024-03-01 10:15', status: 'abnormal', doctor: '李明' },
    { id: 'EX20240301003', patientName: '王芳', patientId: 'P003', examType: '胸部CT', orderTime: '2024-03-01 11:00', status: 'pending', doctor: '李明' },
    { id: 'EX20240301004', patientName: '赵伟', patientId: 'P004', examType: '肝功能', orderTime: '2024-03-01 14:20', status: 'completed', doctor: '李明' },
    { id: 'EX20240301005', patientName: '孙丽', patientId: 'P005', examType: '尿常规', orderTime: '2024-03-01 15:45', status: 'pending', doctor: '李明' },
    { id: 'EX20240301006', patientName: '周强', patientId: 'P006', examType: '心脏彩超', orderTime: '2024-03-01 16:30', status: 'abnormal', doctor: '李明' },
  ]

  const filteredList = examList.filter(item => {
    const matchSearch = searchText === '' || 
      item.patientName.includes(searchText) || 
      item.id.includes(searchText) ||
      item.examType.includes(searchText)
    const matchStatus = filterStatus === 'all' || item.status === filterStatus
    return matchSearch && matchStatus
  })

  const getStatusConfig = (status: ExamStatus) => {
    switch (status) {
      case 'pending':
        return { label: '进行中', bgColor: '#EEF4FF', textColor: '#165DFF', dotColor: '#165DFF' }
      case 'completed':
        return { label: '已完成', bgColor: '#ECFDF5', textColor: '#10B981', dotColor: '#10B981' }
      case 'abnormal':
        return { label: '异常', bgColor: '#FEF2F2', textColor: '#EF4444', dotColor: '#EF4444' }
    }
  }

  const toggleSelectItem = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const toggleSelectAll = () => {
    if (selectedItems.length === filteredList.length) {
      setSelectedItems([])
    } else {
      setSelectedItems(filteredList.map(item => item.id))
    }
  }

  const statusFilters: { key: FilterStatus; label: string }[] = [
    { key: 'all', label: '全部' },
    { key: 'pending', label: '进行中' },
    { key: 'completed', label: '已完成' },
    { key: 'abnormal', label: '异常' },
  ]

  return (
    <div className="relative min-h-screen w-full max-w-[390px] mx-auto overflow-hidden bg-[#F5F8FC]">
      {/* 顶部渐变Banner */}
      <header className="relative px-4 pt-2 pb-4" style={{ background: 'linear-gradient(180deg, #165DFF 0%, #4080FF 60%, #F5F8FC 100%)' }}>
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

        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-3">
          <button onClick={onBack} className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/20 cursor-pointer">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 className="text-lg font-semibold text-white">检查管理</h1>
          <div className="w-8 h-8"></div>
        </div>

        {/* 功能操作栏 */}
        <div className="flex items-center gap-2">
          {/* 新增检查按钮 */}
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[#165DFF] text-xs font-medium shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            新增检查
          </button>
          {/* 导出按钮 */}
          <button className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/20 text-white text-xs font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            导出
          </button>
        </div>
      </header>

      {/* 搜索和筛选区 */}
      <section className="px-4 -mt-1">
        <div className="rounded-2xl bg-white p-3 shadow-sm" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          {/* 搜索框 */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F5F8FC] mb-3">
            <svg className="w-4 h-4 text-[#9ca3af]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="搜索检查ID、患者姓名、项目"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="flex-1 bg-transparent text-sm text-[#1f2937] placeholder:text-[#9ca3af] outline-none"
            />
            {searchText && (
              <button onClick={() => setSearchText('')} className="text-[#9ca3af]">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* 状态筛选 */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {statusFilters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setFilterStatus(filter.key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  filterStatus === filter.key
                    ? 'bg-[#165DFF] text-white'
                    : 'bg-[#F5F8FC] text-[#6b7280]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 批量操作栏 */}
      {selectedItems.length > 0 && (
        <section className="px-4 mt-3">
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#EEF4FF] border border-[#165DFF]/20">
            <span className="text-xs text-[#165DFF] font-medium">
              已选择 {selectedItems.length} 项
            </span>
            <div className="flex items-center gap-2">
              <button className="px-3 py-1 rounded-lg bg-[#165DFF] text-white text-xs font-medium">
                批量审核
              </button>
              <button className="px-3 py-1 rounded-lg bg-white text-[#165DFF] text-xs font-medium border border-[#165DFF]/30">
                取消选择
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 列表表头 */}
      <section className="px-4 mt-3">
        <div className="flex items-center px-3 py-2 rounded-t-xl bg-[#F8FAFC] border-b border-[#E5E7EB]">
          <button 
            onClick={toggleSelectAll}
            className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center transition-all ${
              selectedItems.length === filteredList.length && filteredList.length > 0
                ? 'bg-[#165DFF] border-[#165DFF]'
                : 'border-[#D1D5DB] bg-white'
            }`}
          >
            {selectedItems.length === filteredList.length && filteredList.length > 0 && (
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
          <div className="flex-1 grid grid-cols-12 gap-1 text-[10px] font-medium text-[#6b7280]">
            <span className="col-span-3">检查ID</span>
            <span className="col-span-2">患者</span>
            <span className="col-span-2">项目</span>
            <span className="col-span-3">开单时间</span>
            <span className="col-span-2 text-center">状态</span>
          </div>
        </div>
      </section>

      {/* 检查列表 */}
      <section className="px-4 pb-24">
        <div className="rounded-b-xl bg-white shadow-sm overflow-hidden" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
          {filteredList.map((item, index) => {
            const statusConfig = getStatusConfig(item.status)
            const isSelected = selectedItems.includes(item.id)
            
            return (
              <div 
                key={item.id} 
                className={`flex items-center px-3 py-3 border-b border-[#F3F4F6] last:border-b-0 transition-all ${
                  isSelected ? 'bg-[#EEF4FF]/50' : 'bg-white'
                }`}
              >
                {/* 复选框 */}
                <button 
                  onClick={() => toggleSelectItem(item.id)}
                  className={`w-5 h-5 rounded border-2 mr-3 flex items-center justify-center flex-shrink-0 transition-all ${
                    isSelected
                      ? 'bg-[#165DFF] border-[#165DFF]'
                      : 'border-[#D1D5DB] bg-white'
                  }`}
                >
                  {isSelected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </button>

                {/* 数据行 */}
                <div className="flex-1 grid grid-cols-12 gap-1 items-center">
                  {/* 检查ID */}
                  <div className="col-span-3">
                    <span className="text-[10px] font-mono text-[#165DFF] font-medium truncate block">
                      {item.id.slice(-6)}
                    </span>
                  </div>
                  
                  {/* 患者姓名 */}
                  <div className="col-span-2">
                    <span className="text-xs font-medium text-[#1f2937] truncate block">{item.patientName}</span>
                  </div>
                  
                  {/* 检查项目 */}
                  <div className="col-span-2">
                    <span className="text-[11px] text-[#6b7280] truncate block">{item.examType}</span>
                  </div>
                  
                  {/* 开单时间 */}
                  <div className="col-span-3">
                    <span className="text-[10px] text-[#9ca3af] font-mono truncate block">
                      {item.orderTime.slice(5, 16)}
                    </span>
                  </div>
                  
                  {/* 状态标签 */}
                  <div className="col-span-2 flex justify-center">
                    <span 
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium"
                      style={{ background: statusConfig.bgColor, color: statusConfig.textColor }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: statusConfig.dotColor }}></span>
                      {statusConfig.label}
                    </span>
                  </div>
                </div>

                {/* 操作按钮 */}
                <div className="flex items-center gap-1 ml-2 flex-shrink-0">
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#F5F8FC] text-[#165DFF] hover:bg-[#EEF4FF] transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </button>
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center bg-[#F5F8FC] text-[#6b7280] hover:bg-[#EEF4FF] hover:text-[#165DFF] transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>
              </div>
            )
          })}

          {filteredList.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="w-16 h-16 rounded-full bg-[#F5F8FC] flex items-center justify-center mb-3">
                <svg className="w-8 h-8 text-[#D1D5DB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <span className="text-sm text-[#9ca3af]">暂无检查记录</span>
            </div>
          )}
        </div>
      </section>

      {/* 底部统计信息 */}
      <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-[358px] px-4">
        <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-white/95 backdrop-blur-sm shadow-lg" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#165DFF]"></span>
              <span className="text-[10px] text-[#6b7280]">进行中</span>
              <span className="text-xs font-semibold text-[#165DFF]">2</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              <span className="text-[10px] text-[#6b7280]">已完成</span>
              <span className="text-xs font-semibold text-[#10B981]">2</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#EF4444]"></span>
              <span className="text-[10px] text-[#6b7280]">异常</span>
              <span className="text-xs font-semibold text-[#EF4444]">2</span>
            </div>
          </div>
          <span className="text-xs text-[#9ca3af]">共 {examList.length} 条</span>
        </div>
      </div>
    </div>
  )
}
