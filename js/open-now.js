/**
 * GUZOR CITY — Open Now Working Hours Engine
 * Timezone: Asia/Tashkent
 * Handles: regular hours, breaks, overnight, 24/7, temporary closed
 */
const GCOpenNow = {
  /**
   * Get current time in Asia/Tashkent as { day, hour, minute, minutesSinceMidnight }
   * day: 0=Sunday ... 6=Saturday (JS convention)
   */
  getTashkentNow() {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: GC_CONFIG.TIMEZONE,
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find(p => p.type === 'weekday').value;
    const hour = parseInt(parts.find(p => p.type === 'hour').value, 10) % 24;
    const minute = parseInt(parts.find(p => p.type === 'minute').value, 10);
    const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
    return {
      day: dayMap[weekday],
      hour,
      minute,
      minutesSinceMidnight: hour * 60 + minute,
      iso: now.toISOString()
    };
  },

  /**
   * Parse "HH:MM" to minutes since midnight
   */
  parseTime(str) {
    if (!str || typeof str !== 'string') return null;
    const m = str.trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return null;
    const h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    if (h < 0 || h > 23 || min < 0 || min > 59) return null;
    return h * 60 + min;
  },

  /**
   * Get status for a business
   * Returns: { status, label, nextChange }
   * status: OPEN | CLOSED | OPENS_SOON | TEMPORARILY_CLOSED | HOURS_UNKNOWN | UNVERIFIED
   */
  getStatus(business) {
    // Temporary closed overrides everything
    if (business.temporarilyClosed) {
      return {
        status: 'TEMPORARILY_CLOSED',
        label: 'Vaqtincha yopiq',
        labelKey: 'status_temp_closed',
        className: 'status-closed'
      };
    }

    // Unverified / unknown hours
    if (!business.hours || business.hoursUnknown) {
      return {
        status: 'HOURS_UNKNOWN',
        label: 'Ish vaqti noma\'lum',
        labelKey: 'status_unknown',
        className: 'status-unknown'
      };
    }

    if (business.verificationStatus === 'UNVERIFIED' && business.isDemo) {
      // Still compute, but mark as unverified source
    }

    // 24/7
    if (business.is24_7) {
      return {
        status: 'OPEN',
        label: '24/7 ochiq',
        labelKey: 'status_24_7',
        className: 'status-open'
      };
    }

    const now = this.getTashkentNow();
    const dayHours = business.hours[now.day]; // array of { open, close, breakStart?, breakEnd? }

    if (!dayHours || dayHours.length === 0 || dayHours.closed) {
      // Find next open day
      return {
        status: 'CLOSED',
        label: 'Yopiq',
        labelKey: 'status_closed',
        className: 'status-closed',
        nextChange: this.findNextOpen(business, now)
      };
    }

    // dayHours can be single object or array of intervals
    const intervals = Array.isArray(dayHours) ? dayHours : [dayHours];
    let isOpen = false;
    let onBreak = false;
    let opensSoon = false;
    let nextOpenMin = null;

    for (const interval of intervals) {
      if (interval.closed) continue;
      const openMin = this.parseTime(interval.open);
      const closeMin = this.parseTime(interval.close);
      if (openMin == null || closeMin == null) continue;

      // Overnight schedule (e.g. 22:00 - 06:00)
      let inInterval = false;
      if (closeMin > openMin) {
        // Normal same-day
        inInterval = now.minutesSinceMidnight >= openMin && now.minutesSinceMidnight < closeMin;
      } else {
        // Overnight
        inInterval = now.minutesSinceMidnight >= openMin || now.minutesSinceMidnight < closeMin;
      }

      if (inInterval) {
        // Check break
        if (interval.breakStart && interval.breakEnd) {
          const bs = this.parseTime(interval.breakStart);
          const be = this.parseTime(interval.breakEnd);
          if (bs != null && be != null && now.minutesSinceMidnight >= bs && now.minutesSinceMidnight < be) {
            onBreak = true;
          } else {
            isOpen = true;
          }
        } else {
          isOpen = true;
        }
      } else {
        // Opens soon? within 60 minutes
        let minutesUntilOpen;
        if (closeMin > openMin) {
          minutesUntilOpen = openMin - now.minutesSinceMidnight;
        } else {
          // overnight open
          minutesUntilOpen = openMin >= now.minutesSinceMidnight
            ? openMin - now.minutesSinceMidnight
            : (24 * 60 - now.minutesSinceMidnight) + openMin;
        }
        if (minutesUntilOpen > 0 && minutesUntilOpen <= 60) {
          opensSoon = true;
          nextOpenMin = minutesUntilOpen;
        }
      }
    }

    if (isOpen) {
      return {
        status: 'OPEN',
        label: 'Hozir ochiq',
        labelKey: 'status_open',
        className: 'status-open'
      };
    }
    if (onBreak) {
      return {
        status: 'CLOSED',
        label: 'Tanaffus',
        labelKey: 'status_break',
        className: 'status-closed'
      };
    }
    if (opensSoon) {
      return {
        status: 'OPENS_SOON',
        label: `Tez orada ochiladi (${nextOpenMin} daq)`,
        labelKey: 'status_opens_soon',
        className: 'status-soon'
      };
    }
    return {
      status: 'CLOSED',
      label: 'Yopiq',
      labelKey: 'status_closed',
      className: 'status-closed'
    };
  },

  findNextOpen(business, now) {
    // Simple: check next 7 days
    for (let d = 0; d < 7; d++) {
      const day = (now.day + d) % 7;
      const dayHours = business.hours?.[day];
      if (!dayHours || dayHours.closed) continue;
      const intervals = Array.isArray(dayHours) ? dayHours : [dayHours];
      for (const iv of intervals) {
        if (iv.open) return { day, time: iv.open };
      }
    }
    return null;
  },

  /**
   * Filter businesses that are currently OPEN
   * Only include verified or properly structured hours
   */
  filterOpenNow(businesses) {
    return businesses.filter((b) => {
      if (b.temporarilyClosed) return false;
      if (!b.hours && !b.is24_7) return false;
      const s = this.getStatus(b);
      return s.status === 'OPEN';
    });
  },

  /**
   * Render status badge HTML
   */
  renderBadge(business) {
    const s = this.getStatus(business);
    return `<span class="open-status-badge ${s.className}">${GCHelpers.escapeHtml(s.label)}</span>`;
  },

  /**
   * Format hours for display
   */
  formatHours(business) {
    if (business.is24_7) return '24/7';
    if (!business.hours) return 'Noma\'lum';
    const days = ['Yak', 'Dush', 'Sesh', 'Chor', 'Pay', 'Jum', 'Shan'];
    const lines = [];
    for (let d = 0; d < 7; d++) {
      const h = business.hours[d];
      if (!h || h.closed) {
        lines.push(`${days[d]}: Yopiq`);
      } else {
        const intervals = Array.isArray(h) ? h : [h];
        const parts = intervals.map(iv => {
          let t = `${iv.open} – ${iv.close}`;
          if (iv.breakStart) t += ` (tanaffus ${iv.breakStart}–${iv.breakEnd})`;
          return t;
        });
        lines.push(`${days[d]}: ${parts.join(', ')}`);
      }
    }
    return lines.join('\n');
  }
};