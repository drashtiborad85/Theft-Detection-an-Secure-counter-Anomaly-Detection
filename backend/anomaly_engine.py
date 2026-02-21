from datetime import datetime

# Store recent POS drawer open events
recent_pos_events = []

TIME_WINDOW_SECONDS = 2


def log_pos_event():
    """Store POS drawer open timestamp."""
    event_time = datetime.now()
    recent_pos_events.append(event_time)

    # Keep only recent events (avoid memory growth)
    cleanup_old_events()

    return {
        "status": "POS event logged",
        "timestamp": event_time.isoformat()
    }


def check_drawer_open():
    """Check if drawer open has matching POS event."""
    now = datetime.now()

    for event_time in recent_pos_events:
        diff = abs((now - event_time).total_seconds())

        if diff <= TIME_WINDOW_SECONDS:
            return {
                "anomaly": False,
                "message": "Authorized drawer access"
            }

    return {
        "anomaly": True,
        "message": "Unauthorized drawer open detected"
    }


def cleanup_old_events():
    """Remove old POS events outside time window."""
    now = datetime.now()
    global recent_pos_events

    recent_pos_events = [
        event for event in recent_pos_events
        if (now - event).total_seconds() <= TIME_WINDOW_SECONDS
    ]