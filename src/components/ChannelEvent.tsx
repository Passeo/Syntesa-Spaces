import { Calendar, Clock, MapPin, Users, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees?: number;
  type: "upcoming" | "past";
  organizer: string;
}

export function ChannelEvent({ channelId }: { channelId: string }) {
  const [currentMonth, setCurrentMonth] = useState("Januari 2026");

  const upcomingEvents: Event[] = [
    {
      id: "1",
      title: "Design Review Session",
      description: "Review karya-karya terbaru dari anggota komunitas dan sesi feedback bersama",
      date: "Kamis, 9 Jan",
      time: "19:00 - 21:00 WIB",
      location: "Zoom Meeting",
      attendees: 12,
      maxAttendees: 20,
      type: "upcoming",
      organizer: "Dina Kartika",
    },
    {
      id: "2",
      title: "Workshop: Advanced Figma Techniques",
      description: "Belajar tips dan tricks Figma untuk meningkatkan workflow design",
      date: "Sabtu, 11 Jan",
      time: "14:00 - 16:00 WIB",
      location: "Google Meet",
      attendees: 18,
      maxAttendees: 25,
      type: "upcoming",
      organizer: "Anda Mulyono",
    },
    {
      id: "3",
      title: "Monthly Community Hangout",
      description: "Ngobrol santai, networking, dan sharing session informal",
      date: "Minggu, 19 Jan",
      time: "16:00 - 18:00 WIB",
      location: "Discord Voice",
      attendees: 8,
      type: "upcoming",
      organizer: "Budi Santoso",
    },
  ];

  const pastEvents: Event[] = [
    {
      id: "4",
      title: "New Year Kickoff Meeting",
      description: "Diskusi roadmap komunitas untuk tahun 2026",
      date: "Minggu, 5 Jan",
      time: "15:00 - 17:00 WIB",
      location: "Zoom Meeting",
      attendees: 24,
      type: "past",
      organizer: "Dina Kartika",
    },
    {
      id: "5",
      title: "Year-End Showcase 2025",
      description: "Presentasi best works dari anggota komunitas di tahun 2025",
      date: "Sabtu, 28 Des",
      time: "18:00 - 21:00 WIB",
      location: "Zoom Meeting",
      attendees: 32,
      type: "past",
      organizer: "Budi Santoso",
    },
  ];

  const calendarDays = [
    { day: 1, hasEvent: false },
    { day: 2, hasEvent: false },
    { day: 3, hasEvent: false },
    { day: 4, hasEvent: false },
    { day: 5, hasEvent: true, type: "past" },
    { day: 6, hasEvent: false },
    { day: 7, hasEvent: false },
    { day: 8, hasEvent: false },
    { day: 9, hasEvent: true, type: "upcoming" },
    { day: 10, hasEvent: false },
    { day: 11, hasEvent: true, type: "upcoming" },
    { day: 12, hasEvent: false },
    { day: 13, hasEvent: false },
    { day: 14, hasEvent: false },
    { day: 15, hasEvent: false },
    { day: 16, hasEvent: false },
    { day: 17, hasEvent: false },
    { day: 18, hasEvent: false },
    { day: 19, hasEvent: true, type: "upcoming" },
    { day: 20, hasEvent: false },
    { day: 21, hasEvent: false },
    { day: 22, hasEvent: false },
    { day: 23, hasEvent: false },
    { day: 24, hasEvent: false },
    { day: 25, hasEvent: false },
    { day: 26, hasEvent: false },
    { day: 27, hasEvent: false },
    { day: 28, hasEvent: false },
    { day: 29, hasEvent: false },
    { day: 30, hasEvent: false },
    { day: 31, hasEvent: false },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>Event Calendar</h2>
              <p className="text-sm text-[#737b7a]">Community events & meetups</p>
            </div>
          </div>
          <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
            <Plus className="w-4 h-4 mr-2" />
            Buat Event
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafaf8]">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Calendar Widget */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-[#6b8e7f]/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[#2d3436]" style={{ fontWeight: 600 }}>{currentMonth}</h3>
                  <div className="flex gap-1">
                    <button className="p-1 hover:bg-[#e8ebe6] rounded transition-colors">
                      <ChevronLeft className="w-5 h-5 text-[#737b7a]" />
                    </button>
                    <button className="p-1 hover:bg-[#e8ebe6] rounded transition-colors">
                      <ChevronRight className="w-5 h-5 text-[#737b7a]" />
                    </button>
                  </div>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-2">
                  {["S", "M", "T", "W", "T", "F", "S"].map((day, i) => (
                    <div key={i} className="text-center text-xs text-[#737b7a] mb-2">
                      {day}
                    </div>
                  ))}
                  {calendarDays.map((dayInfo, i) => (
                    <button
                      key={i}
                      className={`aspect-square flex items-center justify-center rounded-lg text-sm transition-colors relative ${
                        dayInfo.hasEvent && dayInfo.type === "upcoming"
                          ? "bg-[#6b8e7f] text-white hover:bg-[#5a7769]"
                          : dayInfo.hasEvent && dayInfo.type === "past"
                          ? "bg-[#e8ebe6] text-[#737b7a]"
                          : dayInfo.day === 4
                          ? "bg-[#6b8e7f]/10 text-[#6b8e7f] font-medium"
                          : "hover:bg-[#e8ebe6] text-[#2d3436]"
                      }`}
                    >
                      {dayInfo.day}
                      {dayInfo.hasEvent && (
                        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-current"></div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-[#6b8e7f]/10">
                  <div className="flex items-center gap-2 text-sm text-[#737b7a] mb-2">
                    <div className="w-3 h-3 rounded bg-[#6b8e7f]"></div>
                    <span>Upcoming Events</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[#737b7a]">
                    <div className="w-3 h-3 rounded bg-[#e8ebe6]"></div>
                    <span>Past Events</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Events List */}
            <div className="lg:col-span-2 space-y-6">
              {/* Upcoming Events */}
              <div>
                <h3 className="text-lg text-[#2d3436] mb-4" style={{ fontWeight: 600 }}>
                  Upcoming Events
                </h3>
                <div className="space-y-4">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="bg-white rounded-xl p-6 border border-[#6b8e7f]/10 hover:border-[#6b8e7f]/30 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-lg text-[#2d3436] mb-2" style={{ fontWeight: 600 }}>
                            {event.title}
                          </h4>
                          <p className="text-[#737b7a] mb-4">{event.description}</p>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-[#737b7a]">
                              <Calendar className="w-4 h-4 text-[#6b8e7f]" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#737b7a]">
                              <Clock className="w-4 h-4 text-[#6b8e7f]" />
                              <span>{event.time}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#737b7a]">
                              <MapPin className="w-4 h-4 text-[#6b8e7f]" />
                              <span>{event.location}</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-[#737b7a]">
                              <Users className="w-4 h-4 text-[#6b8e7f]" />
                              <span>
                                {event.attendees}
                                {event.maxAttendees && ` / ${event.maxAttendees}`} attendees
                              </span>
                            </div>
                          </div>
                        </div>
                        <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
                          Join
                        </Button>
                      </div>
                      <div className="pt-3 border-t border-[#6b8e7f]/10">
                        <span className="text-xs text-[#737b7a]">Organized by {event.organizer}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Past Events */}
              <div>
                <h3 className="text-lg text-[#2d3436] mb-4" style={{ fontWeight: 600 }}>
                  Past Events
                </h3>
                <div className="space-y-4">
                  {pastEvents.map((event) => (
                    <div
                      key={event.id}
                      className="bg-white rounded-xl p-6 border border-[#6b8e7f]/10 opacity-75"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h4 className="text-lg text-[#2d3436] mb-2" style={{ fontWeight: 600 }}>
                            {event.title}
                          </h4>
                          <p className="text-[#737b7a] mb-4">{event.description}</p>
                          <div className="flex items-center gap-6 text-sm text-[#737b7a]">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-[#6b8e7f]" />
                              <span>{event.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-[#6b8e7f]" />
                              <span>{event.attendees} attended</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
