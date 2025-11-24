import React, { useState } from 'react';
import { Calendar, Clock, Users, Video, MapPin, Plus, Settings } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';

interface Meeting {
  id: string;
  title: string;
  organizer: string;
  attendees: string[];
  startTime: string;
  endTime: string;
  room?: string;
  type: 'video' | 'in-person' | 'hybrid';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  meetingLink?: string;
}

interface CalendarStats {
  todayMeetings: number;
  weekMeetings: number;
  activeRooms: number;
  totalRooms: number;
  videoMeetingsToday: number;
  avgMeetingDuration: number;
}

interface MeetingRoom {
  id: string;
  name: string;
  capacity: number;
  location: string;
  equipment: string[];
  status: 'available' | 'occupied' | 'maintenance';
  currentMeeting?: string;
}

const mockMeetings: Meeting[] = [
  {
    id: '1',
    title: 'Weekly Team Standup',
    organizer: 'john.doe@company.com',
    attendees: ['jane.smith@company.com', 'mike.johnson@company.com'],
    startTime: '2024-11-24T09:00:00Z',
    endTime: '2024-11-24T09:30:00Z',
    type: 'video',
    status: 'completed',
    meetingLink: 'https://meet.company.com/weekly-standup',
  },
  {
    id: '2',
    title: 'Product Strategy Review',
    organizer: 'jane.smith@company.com',
    attendees: ['john.doe@company.com', 'sarah.wilson@company.com'],
    startTime: '2024-11-24T14:00:00Z',
    endTime: '2024-11-24T15:30:00Z',
    room: 'Conference Room A',
    type: 'hybrid',
    status: 'scheduled',
    meetingLink: 'https://meet.company.com/product-strategy',
  },
  {
    id: '3',
    title: 'Client Presentation',
    organizer: 'mike.johnson@company.com',
    attendees: ['john.doe@company.com', 'jane.smith@company.com'],
    startTime: '2024-11-24T16:00:00Z',
    endTime: '2024-11-24T17:00:00Z',
    room: 'Conference Room B',
    type: 'in-person',
    status: 'scheduled',
  },
];

const mockCalendarStats: CalendarStats = {
  todayMeetings: 8,
  weekMeetings: 34,
  activeRooms: 2,
  totalRooms: 5,
  videoMeetingsToday: 12,
  avgMeetingDuration: 45, // minutes
};

const mockMeetingRooms: MeetingRoom[] = [
  {
    id: '1',
    name: 'Conference Room A',
    capacity: 12,
    location: 'Floor 2, East Wing',
    equipment: ['Projector', 'Video Conference', 'Whiteboard'],
    status: 'occupied',
    currentMeeting: 'Product Strategy Review',
  },
  {
    id: '2',
    name: 'Conference Room B',
    capacity: 8,
    location: 'Floor 2, West Wing',
    equipment: ['TV Display', 'Conference Phone'],
    status: 'available',
  },
  {
    id: '3',
    name: 'Executive Boardroom',
    capacity: 16,
    location: 'Floor 3, Center',
    equipment: ['Smart Board', 'Video Conference', 'Audio System'],
    status: 'available',
  },
];

export function CalendarMeetings() {
  const [meetings] = useState(mockMeetings);
  const [stats] = useState(mockCalendarStats);
  const [rooms] = useState(mockMeetingRooms);

  const getMeetingStatusBadge = (status: string) => {
    switch (status) {
      case 'scheduled':
        return <Badge variant="default">Scheduled</Badge>;
      case 'ongoing':
        return <Badge variant="default">Ongoing</Badge>;
      case 'completed':
        return <Badge variant="outline">Completed</Badge>;
      case 'cancelled':
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getRoomStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge variant="default">Available</Badge>;
      case 'occupied':
        return <Badge variant="destructive">Occupied</Badge>;
      case 'maintenance':
        return <Badge variant="outline">Maintenance</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getMeetingTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-4 w-4 text-blue-600" />;
      case 'in-person':
        return <Users className="h-4 w-4 text-green-600" />;
      case 'hybrid':
        return <MapPin className="h-4 w-4 text-purple-600" />;
      default:
        return <Calendar className="h-4 w-4 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Calendar & Meetings</h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage meetings, rooms, and video conferences
          </p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Room Settings
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Schedule Meeting
          </Button>
        </div>
      </div>

      {/* Calendar Statistics */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Meetings</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.todayMeetings}</div>
            <p className="text-xs text-muted-foreground">
              {stats.weekMeetings} this week
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meeting Rooms</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeRooms}/{stats.totalRooms}</div>
            <p className="text-xs text-muted-foreground">
              Currently in use
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Video Meetings</CardTitle>
            <Video className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.videoMeetingsToday}</div>
            <p className="text-xs text-muted-foreground">
              Video calls today
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgMeetingDuration}m</div>
            <p className="text-xs text-muted-foreground">
              Average meeting length
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Today's Meetings */}
        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {meetings.map((meeting) => (
                <div key={meeting.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    {getMeetingTypeIcon(meeting.type)}
                    <div>
                      <p className="font-medium text-sm">{meeting.title}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(meeting.startTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })} - {new Date(meeting.endTime).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </p>
                      <p className="text-xs text-gray-500">
                        {meeting.attendees.length + 1} attendees
                        {meeting.room && ` • ${meeting.room}`}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    {getMeetingStatusBadge(meeting.status)}
                    {meeting.meetingLink && (
                      <Button variant="outline" size="sm" className="mt-2">
                        Join
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Meeting Rooms Status */}
        <Card>
          <CardHeader>
            <CardTitle>Meeting Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {rooms.map((room) => (
                <div key={room.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-600" />
                      <p className="font-medium text-sm">{room.name}</p>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {room.location} • Capacity: {room.capacity}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {room.equipment.map((item, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {item}
                        </Badge>
                      ))}
                    </div>
                    {room.currentMeeting && (
                      <p className="text-xs text-blue-600 mt-1">
                        Current: {room.currentMeeting}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    {getRoomStatusBadge(room.status)}
                    <Button variant="outline" size="sm" className="mt-2 block">
                      Book
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Meetings Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Meetings</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Meeting</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Organizer</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Attendees</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {meetings.map((meeting) => (
                <TableRow key={meeting.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{meeting.title}</div>
                      {meeting.room && (
                        <div className="text-sm text-gray-500">{meeting.room}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {getMeetingTypeIcon(meeting.type)}
                      <span className="capitalize">{meeting.type}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{meeting.organizer}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(meeting.startTime).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })} - {new Date(meeting.endTime).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </TableCell>
                  <TableCell className="text-sm">
                    {meeting.attendees.length + 1} people
                  </TableCell>
                  <TableCell>{getMeetingStatusBadge(meeting.status)}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}