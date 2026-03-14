"use client"

import { useState } from 'react'
import { Dashboard } from '@/components/medical/dashboard'
import { Patients } from '@/components/medical/patients'
import { AIAssistant } from '@/components/medical/ai-assistant'
import { Profile } from '@/components/medical/profile'
import { DoctorDetail } from '@/components/medical/doctor-detail'
import { PatientDetail } from '@/components/medical/patient-detail'
import { ExamManagement } from '@/components/medical/exam-management'
import { PendingVisit } from '@/components/medical/pending-visit'
import { TabBar } from '@/components/medical/tab-bar'

type Tab = 'home' | 'patients' | 'ai' | 'profile'
type SubPage = 'none' | 'doctor-detail' | 'patient-detail' | 'exam-management' | 'pending-visit'

export default function MedicalSaaSApp() {
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [subPage, setSubPage] = useState<SubPage>('none')
  const [subPageFromTab, setSubPageFromTab] = useState<Tab>('patients')

  const openDoctorDetail = (fromTab: Tab) => {
    setSubPageFromTab(fromTab)
    setSubPage('doctor-detail')
  }

  const openPatientDetail = () => {
    setSubPageFromTab('patients')
    setSubPage('patient-detail')
  }

  const openExamManagement = () => {
    setSubPageFromTab('home')
    setSubPage('exam-management')
  }

  const openPendingVisit = () => {
    setSubPageFromTab('home')
    setSubPage('pending-visit')
  }

  const closeSubPage = () => {
    setSubPage('none')
  }

  return (
    <div className="h-screen overflow-hidden flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #f0f4ff 0%, #e8f0fe 50%, #dbeafe 100%)' }}>
      {/* 手机模拟框架 */}
      <div className="relative w-full max-w-[390px] h-[844px] max-h-[calc(100vh-2rem)] rounded-[3rem] overflow-hidden" style={{ background: '#000', boxShadow: '0 50px 100px -20px rgba(0,0,0,0.25), 0 30px 60px -30px rgba(0,0,0,0.3)' }}>
        {/* 刘海 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black z-50 rounded-b-3xl"></div>
        
        {/* 屏幕内容 */}
        <div className="w-full h-full bg-white overflow-hidden rounded-[2.5rem]">
          <div className="relative w-full h-full overflow-y-auto scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {/* 页面内容 */}
            <div className="relative">
              {subPage === 'none' ? (
                <>
                  {activeTab === 'home' && <Dashboard onViewExam={openExamManagement} onViewPending={openPendingVisit} onViewPatient={openPatientDetail} />}
                  {activeTab === 'patients' && <Patients onViewPatient={openPatientDetail} />}
                  {activeTab === 'ai' && <AIAssistant />}
                  {activeTab === 'profile' && <Profile onViewDoctor={() => openDoctorDetail('profile')} />}
                </>
              ) : (
                <>
                  {subPage === 'doctor-detail' && (
                    <DoctorDetail 
                      onBack={closeSubPage} 
                      fromTab={subPageFromTab as 'patients' | 'profile'} 
                    />
                  )}
                  {subPage === 'patient-detail' && (
                    <PatientDetail onBack={closeSubPage} />
                  )}
                  {subPage === 'exam-management' && (
                    <ExamManagement onBack={closeSubPage} />
                  )}
                  {subPage === 'pending-visit' && (
                    <PendingVisit onBack={closeSubPage} />
                  )}
                </>
              )}
            </div>

            {/* 底部导航 */}
            <TabBar 
              activeTab={subPage !== 'none' ? subPageFromTab : activeTab} 
              onTabChange={(tab) => {
                setSubPage('none')
                setActiveTab(tab)
              }} 
            />
          </div>
        </div>
        
        {/* 底部横条 */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/30 rounded-full"></div>
      </div>
    </div>
  )
}
