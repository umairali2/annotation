let events = [];

class MockEvent {
    constructor(data) {
        Object.assign(this, data);
        if (!this._id) this._id = Math.random().toString(36).substr(2, 9);
    }

    save() {
        const index = events.findIndex(e => e._id === this._id);
        if (index !== -1) {
            // Update the existing event in the array
            events[index] = { ...this };
        } else {
            events.push({ ...this });
        }
        return Promise.resolve(this);
    }

    static countDocuments(query) {
        const count = events.filter(e => {
            for (let key in query) {
                if (e[key] !== query[key]) return false;
            }
            return true;
        }).length;
        return Promise.resolve(count);
    }

    static findOne(query) {
        const matches = events.filter(e => {
            for (let key in query) {
                if (e[key] !== query[key]) return false;
            }
            return true;
        });

        return {
            skip: (n) => {
                const item = matches[n];
                return Promise.resolve(item ? new MockEvent(item) : null);
            }
        };
    }

    static findById(id) {
        const item = events.find(e => e._id === id);
        return Promise.resolve(item ? new MockEvent(item) : null);
    }

    static insertMany(newEvents) {
        newEvents.forEach(e => {
            const event = new MockEvent(e);
            events.push({ ...event });
        });
        return Promise.resolve(events);
    }

    static deleteMany() {
        events = [];
        return Promise.resolve();
    }
}

module.exports = MockEvent;
