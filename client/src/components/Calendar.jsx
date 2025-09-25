import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'JavaScript Session with Alex',
      date: new Date(2023, 4, 15, 15, 0),
      duration: 60,
      type: 'skill-swap'
    },
    {
      id: 2,
      title: 'Photography Workshop',
      date: new Date(2023, 4, 18, 10, 0),
      duration: 120,
      type: 'workshop'
    },
    {
      id: 3,
      title: 'Cooking Class with Maria',
      date: new Date(2023, 4, 20, 18, 0),
      duration: 90,
      type: 'skill-swap'
    }
  ]);

  // Get days in month
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  // Get first day of month
  const getFirstDayOfMonth = (year, month) => {
    return new Date(year, month, 1).getDay();
  };

  // Previous month
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  // Next month
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Format date
  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Format time
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Check if date has events
  const hasEvents = (date) => {
    return events.some(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  // Get events for date
  const getEventsForDate = (date) => {
    return events.filter(event => 
      event.date.getDate() === date.getDate() &&
      event.date.getMonth() === date.getMonth() &&
      event.date.getFullYear() === date.getFullYear()
    );
  };

  // Generate calendar days
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayOfMonth = getFirstDayOfMonth(year, month);
    
    const days = [];
    
    // Previous month days
    const prevMonthDays = getDaysInMonth(year, month - 1);
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const date = new Date(year, month - 1, prevMonthDays - i);
      days.push({
        date,
        isCurrentMonth: false
      });
    }
    
    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      const date = new Date(year, month, i);
      days.push({
        date,
        isCurrentMonth: true
      });
    }
    
    // Next month days
    const remainingDays = 42 - days.length; // 6 rows x 7 days
    for (let i = 1; i <= remainingDays; i++) {
      const date = new Date(year, month + 1, i);
      days.push({
        date,
        isCurrentMonth: false
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const monthYear = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Skill Swap Calendar</h1>
        <button className="btn" onClick={() => setSelectedDate(new Date())}>
          Today
        </button>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {/* Calendar */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <button className="btn btn-secondary" onClick={prevMonth}>
              ←
            </button>
            <h2 style={{ margin: '0' }}>{monthYear}</h2>
            <button className="btn btn-secondary" onClick={nextMonth}>
              →
            </button>
          </div>
          
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(7, 1fr)', 
            gap: '1px', 
            backgroundColor: '#e1e5e9',
            borderRadius: '8px',
            overflow: 'hidden'
          }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div 
                key={day} 
                style={{ 
                  background: '#f8f9fa', 
                  padding: '10px', 
                  textAlign: 'center', 
                  fontWeight: 'bold',
                  color: '#666'
                }}
              >
                {day}
              </div>
            ))}
            
            {calendarDays.map((day, index) => (
              <div 
                key={index}
                onClick={() => setSelectedDate(day.date)}
                style={{ 
                  background: 'white', 
                  minHeight: '100px', 
                  padding: '10px', 
                  cursor: 'pointer',
                  position: 'relative',
                  backgroundColor: selectedDate && 
                    selectedDate.getDate() === day.date.getDate() &&
                    selectedDate.getMonth() === day.date.getMonth() &&
                    selectedDate.getFullYear() === day.date.getFullYear() 
                    ? '#e3f2fd' : 'white',
                  opacity: day.isCurrentMonth ? 1 : 0.5
                }}
              >
                <div style={{ 
                  position: 'absolute', 
                  top: '5px', 
                  right: '5px', 
                  width: '24px', 
                  height: '24px', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  borderRadius: '50%',
                  backgroundColor: hasEvents(day.date) ? '#667eea' : 'transparent',
                  color: hasEvents(day.date) ? 'white' : 'inherit'
                }}>
                  {day.date.getDate()}
                </div>
                
                <div style={{ marginTop: '30px' }}>
                  {getEventsForDate(day.date).slice(0, 2).map(event => (
                    <div 
                      key={event.id}
                      style={{ 
                        fontSize: '12px', 
                        marginBottom: '5px', 
                        padding: '2px 5px', 
                        borderRadius: '4px',
                        backgroundColor: event.type === 'skill-swap' ? '#e3f2fd' : '#f3e5f5',
                        color: event.type === 'skill-swap' ? '#1976d2' : '#7b1fa2',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {event.title}
                    </div>
                  ))}
                  {getEventsForDate(day.date).length > 2 && (
                    <div style={{ fontSize: '12px', color: '#666' }}>
                      +{getEventsForDate(day.date).length - 2} more
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Selected Date Events */}
        <div>
          <div className="card">
            <h2>
              {selectedDate ? formatDate(selectedDate) : 'Select a date'}
            </h2>
            
            {selectedDate && (
              <div>
                {getEventsForDate(selectedDate).length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {getEventsForDate(selectedDate).map(event => (
                      <div 
                        key={event.id} 
                        className="interactive-card"
                        style={{ margin: '0' }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                          <div>
                            <h3 style={{ margin: '0 0 10px 0' }}>{event.title}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#666' }}>
                              <span>🕒</span>
                              <span>{formatTime(event.date)} ({event.duration} min)</span>
                            </div>
                          </div>
                          <span className={`badge ${event.type === 'skill-swap' ? 'badge-primary' : 'badge-warning'}`}>
                            {event.type === 'skill-swap' ? 'Skill Swap' : 'Workshop'}
                          </span>
                        </div>
                        
                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                          <button className="btn btn-small">View Details</button>
                          <button className="btn btn-small btn-secondary">Reschedule</button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No events scheduled for this day.</p>
                )}
                
                <button className="btn" style={{ marginTop: '20px', width: '100%' }}>
                  + Schedule New Session
                </button>
              </div>
            )}
          </div>
          
          {/* Upcoming Events */}
          <div className="card">
            <h2>Upcoming Events</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {events.slice(0, 3).map(event => (
                <div key={event.id} style={{ display: 'flex', gap: '10px' }}>
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '8px', 
                    background: event.type === 'skill-swap' ? '#667eea' : '#764ba2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: '18px'
                  }}>
                    {event.date.getDate()}
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 5px 0', fontSize: '14px' }}>{event.title}</h4>
                    <p style={{ margin: '0', fontSize: '12px', color: '#666' }}>
                      {event.date.toLocaleDateString()} at {formatTime(event.date)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;