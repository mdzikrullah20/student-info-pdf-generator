// components/layout/Layout.tsx
import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

interface LayoutProps {
  children: React.ReactNode;
  sidebarOpen: boolean;
  onSidebarToggle: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, sidebarOpen, onSidebarToggle }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onMenuClick={onSidebarToggle} />
      
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => onSidebarToggle()} />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'} lg:ml-64`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

// components/dashboard/ProgressChart.tsx
import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { TrendingUp } from 'lucide-react';
import type { SemesterRecord } from '@/types/student';

interface ProgressChartProps {
  semesters: SemesterRecord[];
}

export const ProgressChart: React.FC<ProgressChartProps> = ({ semesters }) => {
  // Simple visual progress chart using CSS
  const maxSgpa = Math.max(...semesters.map(s => s.sgpa));
  const minSgpa = Math.min(...semesters.map(s => s.sgpa));
  
  const getBarHeight = (sgpa: number) => {
    const normalizedHeight = ((sgpa - minSgpa) / (maxSgpa - minSgpa)) * 100;
    return Math.max(normalizedHeight, 10); // Minimum 10% height
  };

  const getBarColor = (sgpa: number) => {
    if (sgpa >= 8.0) return 'bg-green-500';
    if (sgpa >= 7.0) return 'bg-blue-500';
    if (sgpa >= 6.0) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>SGPA Progress</CardTitle>
          <TrendingUp className="h-5 w-5 text-gray-400" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-48 flex items-end justify-between space-x-2">
          {semesters.slice().reverse().map((semester, index) => (
            <div key={index} className="flex-1 flex flex-col items-center">
              <div className="w-full flex flex-col items-center">
                <div
                  className={`w-full ${getBarColor(semester.sgpa)} rounded-t transition-all duration-500 ease-in-out relative group`}
                  style={{ height: `${getBarHeight(semester.sgpa)}%` }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {semester.sgpa.toFixed(2)}
                  </div>
                </div>
                <div className="mt-2 text-center">
                  <p className="text-xs font-medium text-gray-700">S{semester.semester}</p>
                  <p className="text-xs text-gray-500">{semester.session.split('-')[1]}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 flex justify-between text-xs text-gray-500">
          <span>SGPA Range: {minSgpa.toFixed(2)} - {maxSgpa.toFixed(2)}</span>
          <span>Hover bars for details</span>
        </div>
      </CardContent>
    </Card>
  );
};

// components/dashboard/AcademicCalendar.tsx
import React from 'react';
import { Calendar, Clock, AlertCircle } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'exam' | 'deadline' | 'holiday' | 'event';
  description?: string;
}

interface AcademicCalendarProps {
  events: CalendarEvent[];
  limit?: number;
}

export const AcademicCalendar: React.FC<AcademicCalendarProps> = ({ events, limit = 5 }) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exam':
        return AlertCircle;
      case 'deadline':
        return Clock;
      default:
        return Calendar;
    }
  };

  const getEventVariant = (type: string) => {
    switch (type) {
      case 'exam':
        return 'error' as const;
      case 'deadline':
        return 'warning' as const;
      case 'holiday':
        return 'success' as const;
      default:
        return 'info' as const;
    }
  };

  const sortedEvents = events.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const upcomingEvents = sortedEvents.slice(0, limit);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      weekday: 'short'
    });
  };

  const isToday = (dateString: string) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    return today.toDateString() === eventDate.toDateString();
  };

  const daysTillEvent = (dateString: string) => {
    const today = new Date();
    const eventDate = new Date(dateString);
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Upcoming Events</CardTitle>
          <Calendar className="h-5 w-5 text-gray-400" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {upcomingEvents.map((event) => {
            const EventIcon = getEventIcon(event.type);
            const days = daysTillEvent(event.date);
            
            return (
              <div key={event.id} className={`flex items-start space-x-3 p-3 rounded-lg ${isToday(event.date) ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
                <div className="flex-shrink-0">
                  <EventIcon className={`h-5 w-5 ${isToday(event.date) ? 'text-blue-600' : 'text-gray-400'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {event.title}
                    </p>
                    <Badge variant={getEventVariant(event.type)} size="sm">
                      {event.type}
                    </Badge>
                  </div>
                  <div className="flex items-center text-xs text-gray-500 mb-1">
                    <span>{formatDate(event.date)}</span>
                    <span className="mx-1">•</span>
                    <span>{event.time}</span>
                    {days >= 0 && (
                      <>
                        <span className="mx-1">•</span>
                        <span className={days === 0 ? 'text-blue-600 font-medium' : days <= 3 ? 'text-orange-600' : ''}>
                          {days === 0 ? 'Today' : `${days} days`}
                        </span>
                      </>
                    )}
                  </div>
                  {event.description && (
                    <p className="text-xs text-gray-600 line-clamp-2">
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
          
          {upcomingEvents.length === 0 && (
            <div className="text-center py-4">
              <Calendar className="h-8 w-8 text-gray-300 mx-auto mb-2" />
              <p className="text-sm text-gray-500">No upcoming events</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

// components/dashboard/AttendanceOverview.tsx
import React from 'react';
import { UserCheck, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card';
import { Badge } from '../ui/Badge';

interface SubjectAttendance {
  subject: string;
  code: string;
  attended: number;
  total: number;
  percentage: number;
  required: number; // Required percentage
}

interface AttendanceOverviewProps {
  subjects: SubjectAttendance[];
}

export const AttendanceOverview: React.FC<AttendanceOverviewProps> = ({ subjects }) => {
  const getAttendanceStatus = (percentage: number, required: number) => {
    if (percentage >= required) return 'good';
    if (percentage >= required - 10) return 'warning';
    return 'critical';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good':
        return CheckCircle;
      case 'warning':
        return AlertTriangle;
      default:
        return AlertTriangle;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'text-green-600';
      case 'warning':
        return 'text-yellow-600';
      default:
        return 'text-red-600';
    }
  };

  const getProgressBarColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      default:
        return 'bg-red-500';
    }
  };

  const overallAttendance = subjects.reduce((acc, subject) => {
    acc.attended += subject.attended;
    acc.total += subject.total;
    return acc;
  }, { attended: 0, total: 0 });

  const overallPercentage = overallAttendance.total > 0 
    ? (overallAttendance.attended / overallAttendance.total) * 100 
    : 0;

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Attendance Overview</CardTitle>
          <UserCheck className="h-5 w-5 text-gray-400" />
        </div>
      </CardHeader>
      <CardContent>
        {/* Overall Attendance */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Attendance</span>
            <span className="text-lg font-bold text-gray-900">
              {overallPercentage.toFixed(1)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${getProgressBarColor(getAttendanceStatus(overallPercentage, 75))}`}
              style={{ width: `${Math.min(overallPercentage, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {overallAttendance.attended} of {overallAttendance.total} classes attended
          </p>
        </div>

        {/* Subject-wise Attendance */}
        <div className="space-y-3">
          {subjects.map((subject, index) => {
            const status = getAttendanceStatus(subject.percentage, subject.required);
            const StatusIcon = getStatusIcon(status);
            
            return (
              <div key={index} className="flex items-center space-x-3">
                <StatusIcon className={`h-4 w-4 ${getStatusColor(status)} flex-shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {subject.subject}
                      </p>
                      <p className="text-xs text-gray-500">{subject.code}</p>
                    </div>
                    <div className="text-right ml-2">
                      <span className={`text-sm font-medium ${getStatusColor(status)}`}>
                        {subject.percentage.toFixed(1)}%
                      </span>
                      <p className="text-xs text-gray-500">
                        {subject.attended}/{subject.total}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${getProgressBarColor(status)}`}
                      style={{ width: `${Math.min(subject.percentage, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {subjects.length === 0 && (
          <div className="text-center py-4">
            <UserCheck className="h-8 w-8 text-gray-300 mx-auto mb-2" />
            <p className="text-sm text-gray-500">No attendance data available</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// components/dashboard/Dashboard.tsx
import React from 'react';
import { 
  BookOpen, 
  Users, 
  Award, 
  TrendingUp,
  Calendar,
  FileText,
  GraduationCap,
  Bell
} from 'lucide-react';
import { WelcomeBanner } from './WelcomeBanner';
import { StatCard } from './StatCard';
import { QuickActions } from './QuickActions';
import { RecentPerformance } from './RecentPerformance';
import { NoticeBoard } from './NoticeBoard';
import { ProgressChart } from './ProgressChart';
import { AcademicCalendar } from './AcademicCalendar';
import { AttendanceOverview } from './AttendanceOverview';
import type { AcademicRecord } from '@/types/student';

interface DashboardProps {
  academicData: AcademicRecord;
  onQuickAction: (href: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ academicData, onQuickAction }) => {
  // Stats data
  const stats = [
    {
      name: 'Current Semester',
      value: '6th',
      icon: BookOpen,
      color: 'bg-blue-500',
      trend: { value: 0, isPositive: true }
    },
    {
      name: 'Overall CGPA',
      value: academicData.cgpa?.toFixed(2) || 'N/A',
      icon: Award,
      color: 'bg-green-500',
      trend: { value: 2.5, isPositive: true }
    },
    {
      name: 'Semesters Completed',
      value: academicData.semesters.length.toString(),
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      name: 'Academic Status',
      value: 'Active',
      icon: Users,
      color: 'bg-orange-500'
    }
  ];

  // Quick actions data
  const quickActions = [
    { 
      name: 'Fill Exam Form', 
      icon: FileText, 
      href: '/exam-form', 
      color: 'bg-blue-600',
      description: 'Submit examination form for current semester'
    },
    { 
      name: 'View Attendance', 
      icon: Calendar, 
      href: '/attendance', 
      color: 'bg-green-600',
      description: 'Check your class attendance record'
    },
    { 
      name: 'Download Results', 
      icon: GraduationCap, 
      href: '/results', 
      color: 'bg-purple-600',
      description: 'Download marksheets and result documents'
    },
    { 
      name: 'Apply for Degree', 
      icon: Award, 
      href: '/degree', 
      color: 'bg-orange-600',
      description: 'Apply for degree after course completion'
    },
  ];

  // Recent notices data
  const recentNotices = [
    {
      id: '1',
      title: "Semester 7 Enrollment Form Available",
      date: "2025-09-05",
      priority: "high" as const,
      category: "Enrollment",
      content: "The enrollment form for semester 7 is now available. Last date for submission is September 20, 2025."
    },
    {
      id: '2',
      title: "Mid-term Examination Schedule Released",
      date: "2025-09-03",
      priority: "medium" as const,
      category: "Examination",
      content: "Mid-term examinations will commence from October 1, 2025. Please check the detailed schedule."
    },
    {
      id: '3',
      title: "Library Books Return Reminder",
      date: "2025-09-01",
      priority: "low" as const,
      category: "Library",
      content: "Please return all borrowed library books by September 15, 2025 to avoid late fees."
    }
  ];

  // Academic calendar events
  const calendarEvents = [
    {
      id: '1',
      title: 'Mid-term Exam - Data Structures',
      date: '2025-10-01',
      time: '10:00 AM',
      type: 'exam' as const,
      description: 'Computer Science - CSE301'
    },
    {
      id: '2',
      title: 'Assignment Submission Deadline',
      date: '2025-09-15',
      time: '11:59 PM',
      type: 'deadline' as const,
      description: 'Software Engineering Project'
    },
    {
      id: '3',
      title: 'Dussehra Holiday',
      date: '2025-10-12',
      time: 'All Day',
      type: 'holiday' as const,
      description: 'University closed for Dussehra festival'
    },
    {
      id: '4',
      title: 'Technical Seminar',
      date: '2025-09-20',
      time: '2:00 PM',
      type: 'event' as const,
      description: 'AI and Machine Learning in Industry'
    }
  ];

  // Sample attendance data
  const attendanceData = [
    {
      subject: 'Data Structures and Algorithms',
      code: 'CSE301',
      attended: 28,
      total: 32,
      percentage: 87.5,
      required: 75
    },
    {
      subject: 'Software Engineering',
      code: 'CSE302',
      attended: 24,
      total: 30,
      percentage: 80.0,
      required: 75
    },
    {
      subject: 'Database Management Systems',
      code: 'CSE303',
      attended: 22,
      total: 31,
      percentage: 71.0,
      required: 75
    },
    {
      subject: 'Computer Networks',
      code: 'CSE304',
      attended: 26,
      total: 29,
      percentage: 89.7,
      required: 75
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <WelcomeBanner 
        student={academicData.student} 
        currentSemester={6}
        cgpa={academicData.cgpa}
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <StatCard key={stat.name} {...stat} />
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Actions */}
        <QuickActions actions={quickActions} onActionClick={onQuickAction} />

        {/* Recent Performance */}
        <RecentPerformance semesters={academicData.semesters} limit={4} />

        {/* Recent Notices */}
        <NoticeBoard notices={recentNotices} />
      </div>

      {/* Charts and Additional Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <ProgressChart semesters={academicData.semesters} />

        {/* Attendance Overview */}
        <AttendanceOverview subjects={attendanceData} />
      </div>

      {/* Academic Calendar */}
      <AcademicCalendar events={calendarEvents} />
    </div>
  );
};