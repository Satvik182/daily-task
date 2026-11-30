
CREATE TABLE IF NOT EXISTS routes (
    id SERIAL PRIMARY KEY,
    route_name VARCHAR(100) NOT NULL,
    source VARCHAR(100) NOT NULL,
    destination VARCHAR(100) NOT NULL,
    transport_type VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS disruptions (
    id SERIAL PRIMARY KEY,
    route_id INTEGER REFERENCES routes(id) ON DELETE CASCADE,
    description TEXT NOT NULL,
    severity VARCHAR(20) NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample transport routes
INSERT INTO routes (route_name, source, destination, transport_type)
VALUES
('Route 101', 'Jaipur Railway Station', 'Malviya Nagar', 'Bus'),
('Route 102', 'Sindhi Camp', 'Vaishali Nagar', 'Bus'),
('Metro Line 1', 'Mansarovar', 'Badi Chaupar', 'Metro');

-- Sample service disruption notices
INSERT INTO disruptions (route_id, description, severity, status)
VALUES
(1, 'Traffic congestion near Ajmeri Gate', 'medium', 'active'),
(2, 'Temporary road closure near Civil Lines', 'high', 'active'),
(3, 'Minor metro service delay', 'low', 'active');
