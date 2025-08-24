import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Calendar,
  Plus,
  Clock,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Target,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  Search,
  Bell,
  Edit,
  Trash2
} from 'lucide-react';

const Planner = () => {
  const { isAuthenticated } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const [events, setEvents] = useState([
    {
      id: '1',
      title: 'Physics Lab Report',
      description: 'Complete experiment analysis and submit report',
      date: new Date(2024, 2, 20),
      startTime: '09:00',
      endTime: '11:00',
      category: 'assignment',
      priority: 'high',
      status: 'pending',
      color: 'from-red-500 to-pink-500'
    },
    {
      id: '2',
      title: 'Calculus Study Session',
      description: 'Review derivatives and integrals',
      date: new Date(2024, 2, 21),
      startTime: '14:00',
      endTime: '16:00',
      category: 'study',
      priority: 'medium',
      status: 'pending',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: '3',
      title: 'CS Project Presentation',
      description: 'Present final project to class',
      date: new Date(2024, 2, 25),
      startTime: '10:00',
      endTime: '11:30',
      category: 'presentation',
      priority: 'high',
      status: 'pending',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: '4',
      title: 'Literature Essay',
      description: 'Essay on Shakespeare\'s Hamlet',
      date: new Date(2024, 2, 28),
      startTime: '23:59',
      endTime: '23:59',
      category: 'assignment',
      priority: 'medium',
      status: 'completed',
      color: 'from-green-500 to-emerald-500'
    }
  ]);

  const categories = [
    { value: 'assignment', label: 'Assignment', color: 'from-red-500 to-pink-500' },
    { value: 'study', label: 'Study Session', color: 'from-blue-500 to-cyan-500' },
    { value: 'exam', label: 'Exam', color: 'from-orange-500 to-red-500' },
    { value: 'presentation', label: 'Presentation', color: 'from-purple-500 to-indigo-500' },
    { value: 'project', label: 'Project', color: 'from-green-500 to-emerald-500' },
    { value: 'meeting', label: 'Meeting', color: 'from-yellow-500 to-orange-500' }
  ];

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endTime: '10:00',
    category: 'study',
    priority: 'medium'
  });

  const stats = [
    {
      label: 'Upcoming Tasks',
      value: events.filter(e => e.status === 'pending').length,
      icon: Clock,
      color: 'text-orange-500'
    },
    {
      label: 'Completed',
      value: events.filter(e => e.status === 'completed').length,
      icon: CheckCircle2,
      color: 'text-green-500'
    },
    {
      label: 'High Priority',
      value: events.filter(e => e.priority === 'high' && e.status === 'pending').length,
      icon: AlertCircle,
      color: 'text-red-500'
    },
    {
      label: 'This Week',
      value: events.filter(e => {
        const eventDate = new Date(e.date);
        const today = new Date();
        const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
        return eventDate >= today && eventDate <= weekFromNow;
      }).length,
      icon: Target,
      color: 'text-blue-500'
    }
  ];

  const upcomingTasks = events
    .filter(e => e.status === 'pending')
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date) => {
    if (!date) return [];
    return events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  };

  const handleAddEvent = () => {
    const categoryColor = categories.find(c => c.value === newEvent.category)?.color || 'from-gray-500 to-gray-600';
    
    const event = {
      id: Date.now().toString(),
      title: newEvent.title,
      description: newEvent.description,
      date: new Date(newEvent.date),
      startTime: newEvent.startTime,
      endTime: newEvent.endTime,
      category: newEvent.category,
      priority: newEvent.priority,
      status: 'pending',
      color: categoryColor
    };
    
    setEvents([...events, event]);
    setNewEvent({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      startTime: '09:00',
      endTime: '10:00',
      category: 'study',
      priority: 'medium'
    });
    setIsDialogOpen(false);
  };

  const toggleEventStatus = (eventId) => {
    setEvents(events.map(event => 
      event.id === eventId 
        ? { ...event, status: event.status === 'completed' ? 'pending' : 'completed' }
        : event
    ));
  };

  const deleteEvent = (eventId) => {
    setEvents(events.filter(event => event.id !== eventId));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const navigateMonth = (direction) => {
    setCurrentDate(new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + (direction === 'next' ? 1 : -1),
      1
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 via-pink-50/30 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gradient flex items-center gap-3">
              <Calendar className="w-8 h-8" />
              Study Planner
            </h1>
            <p className="text-muted-foreground mt-1">
              Organize your academic schedule and stay on track
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="btn-hero">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Event
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Event</DialogTitle>
                  <DialogDescription>
                    Add a new study session, assignment, or deadline to your calendar.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                      id="title"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                      placeholder="Enter event title"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newEvent.description}
                      onChange={(e) => setNewEvent({...newEvent, description: e.target.value})}
                      placeholder="Enter event description"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="date">Date</Label>
                      <Input
                        id="date"
                        type="date"
                        value={newEvent.date}
                        onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">Category</Label>
                      <Select value={newEvent.category} onValueChange={(value) => setNewEvent({...newEvent, category: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map(category => (
                            <SelectItem key={category.value} value={category.value}>
                              {category.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="startTime">Start Time</Label>
                      <Input
                        id="startTime"
                        type="time"
                        value={newEvent.startTime}
                        onChange={(e) => setNewEvent({...newEvent, startTime: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="endTime">End Time</Label>
                      <Input
                        id="endTime"
                        type="time"
                        value={newEvent.endTime}
                        onChange={(e) => setNewEvent({...newEvent, endTime: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="priority">Priority</Label>
                      <Select value={newEvent.priority} onValueChange={(value) => setNewEvent({...newEvent, priority: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="high">High</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button onClick={handleAddEvent} className="w-full btn-hero">
                    Create Event
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="card-glass">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-3">
            <Card className="card-premium">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" onClick={() => navigateMonth('prev')}>
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <CardTitle className="text-2xl">
                      {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </CardTitle>
                    <Button variant="outline" size="icon" onClick={() => navigateMonth('next')}>
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                  <Tabs value={viewMode} onValueChange={(value) => setViewMode(value)}>
                    <TabsList>
                      <TabsTrigger value="month">Month</TabsTrigger>
                      <TabsTrigger value="week">Week</TabsTrigger>
                      <TabsTrigger value="day">Day</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>
              </CardHeader>
              <CardContent>
                {viewMode === 'month' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {getDaysInMonth(currentDate).map((day, index) => {
                        const dayEvents = getEventsForDate(day);
                        const isToday = day && day.toDateString() === new Date().toDateString();
                        
                        return (
                          <div
                            key={index}
                            className={`min-h-[100px] p-2 border border-border/50 rounded-lg hover:bg-muted/30 transition-colors ${
                              isToday ? 'ring-2 ring-primary bg-primary/5' : ''
                            } ${!day ? 'bg-muted/20' : 'cursor-pointer'}`}
                          >
                            {day && (
                              <>
                                <div className={`text-sm font-medium mb-1 ${isToday ? 'text-primary' : ''}`}>
                                  {day.getDate()}
                                </div>
                                <div className="space-y-1">
                                  {dayEvents.slice(0, 2).map(event => (
                                    <div
                                      key={event.id}
                                      className={`text-xs p-1 rounded text-white bg-gradient-to-r ${event.color} truncate`}
                                      title={event.title}
                                    >
                                      {event.title}
                                    </div>
                                  ))}
                                  {dayEvents.length > 2 && (
                                    <div className="text-xs text-muted-foreground">
                                      +{dayEvents.length - 2} more
                                    </div>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Tasks */}
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Upcoming Tasks
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {upcomingTasks.map(task => (
                  <div key={task.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 flex-shrink-0"
                      onClick={() => toggleEventStatus(task.id)}
                    >
                      {task.status === 'completed' ? (
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                      ) : (
                        <div className="w-4 h-4 border-2 border-muted-foreground rounded-full" />
                      )}
                    </Button>
                    <div className="flex-1 min-w-0">
                      <p className={`font-medium text-sm ${task.status === 'completed' ? 'line-through text-muted-foreground' : ''}`}>
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {task.date.toLocaleDateString()} at {task.startTime}
                      </p>
                      <Badge className={`text-xs ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </Badge>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="icon" className="w-6 h-6">
                        <Edit className="w-3 h-3" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="w-6 h-6"
                        onClick={() => deleteEvent(task.id)}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Study Progress */}
            <Card className="card-glass gradient-primary text-white">
              <CardContent className="p-6 text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-90" />
                <h3 className="text-lg font-semibold mb-2">Weekly Progress</h3>
                <p className="text-sm opacity-90 mb-4">
                  You've completed 8 out of 12 planned tasks this week. Keep it up!
                </p>
                <div className="w-full bg-white/20 rounded-full h-2 mb-2">
                  <div className="bg-white h-2 rounded-full" style={{ width: '67%' }}></div>
                </div>
                <p className="text-xs opacity-75">67% Complete</p>
              </CardContent>
            </Card>

            {/* Study Tips */}
            <Card className="card-premium">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  Study Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <p className="text-sm text-blue-800 font-medium">Break large tasks into smaller chunks</p>
                  <p className="text-xs text-blue-600">This makes them more manageable and less overwhelming.</p>
                </div>
                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                  <p className="text-sm text-green-800 font-medium">Use the Pomodoro Technique</p>
                  <p className="text-xs text-green-600">25 minutes focused work, 5 minutes break.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planner;