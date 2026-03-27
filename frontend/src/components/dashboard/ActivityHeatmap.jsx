import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, TrendingUp, Flame, Target, Activity } from 'lucide-react'
import { formatDate } from '../../utils/helpers'

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const WEEKS_TO_SHOW = 53

const ActivityHeatmap = ({ data = [] }) => {
  const [tooltip, setTooltip] = useState(null)

  const weeks = useMemo(() => {
    if (!Array.isArray(data) || data.length === 0) return []
    return data.slice(-WEEKS_TO_SHOW)
  }, [data])

  const flatDays = useMemo(() => weeks.flat(), [weeks])

  const getColor = (count) => {
    if (count === 0) return 'bg-white/10 border border-white/10'
    if (count === 1) return 'bg-emerald-500/35 border border-emerald-400/20'
    if (count === 2) return 'bg-emerald-500/55 border border-emerald-300/20'
    if (count === 3) return 'bg-emerald-500/75 border border-emerald-300/20'
    return 'bg-emerald-400 border border-emerald-300/20'
  }

  const getTotalSessions = () => flatDays.reduce((total, day) => total + (day?.count || 0), 0)

  const getCurrentStreak = () => {
    let streak = 0
    const reversed = [...flatDays].reverse()
    for (const day of reversed) {
      if ((day?.count || 0) > 0) streak++
      else break
    }
    return streak
  }

  const getBestStreak = () => {
    let maxStreak = 0
    let currentStreak = 0

    for (const day of flatDays) {
      if ((day?.count || 0) > 0) {
        currentStreak++
        maxStreak = Math.max(maxStreak, currentStreak)
      } else {
        currentStreak = 0
      }
    }

    return maxStreak
  }

  const activeDays = flatDays.filter((day) => (day?.count || 0) > 0).length
  const maxSessionsInDay = flatDays.length > 0 ? Math.max(...flatDays.map((day) => day?.count || 0)) : 0
  const consistency = flatDays.length > 0 ? Math.round((activeDays / flatDays.length) * 100) : 0

  const monthLabels = useMemo(() => {
    return weeks.map((week, index) => {
      const date = week?.[0]?.date ? new Date(week[0].date) : null
      if (!date || Number.isNaN(date.getTime())) return { index, label: '' }
      return {
        index,
        label: date.getDate() <= 7 ? MONTHS[date.getMonth()] : '',
      }
    })
  }, [weeks])

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-4 gap-4">
        {[
          {
            title: 'Total Sessions',
            value: getTotalSessions(),
            hint: 'This year',
            icon: Calendar,
            color: 'text-sky-300',
          },
          {
            title: 'Current Streak',
            value: getCurrentStreak(),
            hint: 'Consecutive days',
            icon: Flame,
            color: 'text-orange-300',
          },
          {
            title: 'Best Streak',
            value: getBestStreak(),
            hint: 'Personal best',
            icon: Target,
            color: 'text-purple-300',
          },
          {
            title: 'Weekly Avg',
            value: Math.round(getTotalSessions() / (weeks.length || 1)),
            hint: 'Sessions per week',
            icon: TrendingUp,
            color: 'text-emerald-300',
          },
        ].map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-300 text-sm">{item.title}</span>
              <item.icon className={`w-5 h-5 ${item.color}`} />
            </div>
            <div className="text-3xl font-bold text-white">{item.value}</div>
            <div className="text-xs text-gray-500 mt-1">{item.hint}</div>
          </motion.div>
        ))}
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 overflow-visible">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <h3 className="text-xl font-bold text-white inline-flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary-300" />
            Activity Heatmap - Full Year
          </h3>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <div key={level} className={`w-3 h-3 rounded-[4px] ${getColor(level)}`} />
            ))}
            <span className="text-xs text-gray-500">More</span>
          </div>
        </div>

        {weeks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.02] p-8 text-center text-gray-400 text-sm">
            No activity data yet for this skill.
          </div>
        ) : (
          <div className="w-full">
            <div className="grid" style={{ gridTemplateColumns: `64px repeat(${weeks.length}, minmax(0, 1fr))`, gap: '6px 6px' }}>
              <div />
              {monthLabels.map(({ index, label }) => (
                <div key={`month-${index}`} className="text-[10px] sm:text-xs text-gray-500 font-medium leading-none h-4">
                  {label}
                </div>
              ))}

              {WEEK_DAYS.map((dayName, dayIndex) => (
                <React.Fragment key={dayName}>
                  <div className="text-xs text-gray-400 font-medium h-3 flex items-center">{dayName}</div>
                  {weeks.map((week, weekIndex) => {
                    const day = week?.[dayIndex]
                    const count = day?.count || 0

                    return (
                      <button
                        key={`${weekIndex}-${dayIndex}`}
                        onMouseEnter={(event) => {
                          if (!day) return
                          const rect = event.currentTarget.getBoundingClientRect()
                          setTooltip({
                            day,
                            x: rect.left + rect.width / 2,
                            y: rect.top,
                          })
                        }}
                        onMouseMove={(event) => {
                          if (!day) return
                          const rect = event.currentTarget.getBoundingClientRect()
                          setTooltip({
                            day,
                            x: rect.left + rect.width / 2,
                            y: rect.top,
                          })
                        }}
                        onMouseLeave={() => setTooltip(null)}
                        className={`h-3 sm:h-3.5 rounded-[4px] transition-transform duration-150 hover:scale-125 ${getColor(count)}`}
                        aria-label={day ? `${formatDate(day.date)} ${count} sessions` : 'No data'}
                        type="button"
                      />
                    )
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-300">{activeDays}</div>
            <div className="text-xs text-gray-500">Active Days</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-emerald-300">{consistency}%</div>
            <div className="text-xs text-gray-500">Consistency</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-300">{maxSessionsInDay}</div>
            <div className="text-xs text-gray-500">Max in a Day</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-orange-300">{flatDays.filter((day) => (day?.count || 0) >= 2).length}</div>
            <div className="text-xs text-gray-500">Multi-session Days</div>
          </div>
        </div>
      </div>

      {tooltip?.day && (
        <div
          className="fixed z-[120] pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y - 12,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="bg-[#0f1120]/95 backdrop-blur-md text-white text-xs rounded-xl px-3 py-2 shadow-2xl shadow-black/40 border border-white/10">
            <div className="font-semibold">{formatDate(tooltip.day.date)}</div>
            <div className="text-emerald-300">{tooltip.day.count} session{tooltip.day.count !== 1 ? 's' : ''}</div>
            {tooltip.day.sessions?.length > 0 && (
              <div className="mt-1 pt-1 border-t border-white/10 text-gray-200 max-w-[300px] whitespace-normal">
                {tooltip.day.sessions.map((session, index) => (
                  <div key={session.id || `${session.topic || 'session'}-${index}`} className="leading-snug">
                    {index + 1}. {session.topic || 'Session logged'}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default ActivityHeatmap
