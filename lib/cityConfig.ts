// City color mapping and geographic coordinates
export const cityColors: Record<string, string> = {
  "Bangalore": "#6366F1",      // Indigo
  "Mumbai": "#EC4899",          // Pink
  "Delhi": "#F59E0B",           // Amber
  "Hyderabad": "#8B5CF6",       // Purple
  "Pune": "#10B981",            // Emerald
  "Chennai": "#EF4444",         // Red
  "Ahmedabad": "#14B8A6",       // Teal
  "Gurgaon": "#F97316",         // Orange
  "Singapore": "#06B6D4",       // Cyan
  "Dubai": "#D946EF",           // Fuchsia
  "San Francisco": "#3B82F6",   // Blue
  "Boston": "#0EA5E9",          // Sky
  "San Jose": "#2563EB",        // Blue-600
  "New York": "#1D4ED8",        // Blue-700
  "London": "#7C3AED",          // Violet
  "Cambridge": "#6D28D9",       // Violet-700
  "Tokyo": "#DB2777",           // Pink-600
  "Berlin": "#65A30D",          // Lime-600
  "Muscat": "#CA8A04",          // Yellow-600
  "Thimphu": "#059669",         // Emerald-600
};

// Geographic coordinates using actual latitude and longitude
export const cityCoordinates: Record<string, { long: number; lat: number; region: string }> = {
  // USA (West)
  "San Francisco": { long: -122.4194, lat: 37.7749, region: "North America" },
  "San Jose": { long: -121.8863, lat: 37.3382, region: "North America" },

  // USA (East)
  "Boston": { long: -71.0589, lat: 42.3601, region: "North America" },
  "New York": { long: -74.0060, lat: 40.7128, region: "North America" },

  // Europe
  "London": { long: -0.1276, lat: 51.5074, region: "Europe" },
  "Cambridge": { long: 0.1218, lat: 52.2053, region: "Europe" },
  "Berlin": { long: 13.4050, lat: 52.5200, region: "Europe" },

  // Middle East
  "Dubai": { long: 55.2708, lat: 25.2048, region: "Middle East" },
  "Muscat": { long: 58.4059, lat: 23.5880, region: "Middle East" },

  // South Asia
  "Delhi": { long: 77.2090, lat: 28.6139, region: "South Asia" },
  "Gurgaon": { long: 77.0266, lat: 28.4595, region: "South Asia" },
  "Mumbai": { long: 72.8777, lat: 19.0760, region: "South Asia" },
  "Pune": { long: 73.8567, lat: 18.5204, region: "South Asia" },
  "Ahmedabad": { long: 72.5714, lat: 23.0225, region: "South Asia" },
  "Bangalore": { long: 77.5946, lat: 12.9716, region: "South Asia" },
  "Hyderabad": { long: 78.4867, lat: 17.3850, region: "South Asia" },
  "Chennai": { long: 80.2707, lat: 13.0827, region: "South Asia" },
  "Thimphu": { long: 89.6419, lat: 27.4716, region: "South Asia" },

  // East Asia
  "Singapore": { long: 103.8198, lat: 1.3521, region: "Southeast Asia" },
  "Tokyo": { long: 139.6917, lat: 35.6895, region: "East Asia" },
};

export function getCityColor(city: string): string {
  return cityColors[city] || "#94A3B8"; // Default gray if city not found
}

export function getCityCoordinates(city: string): { long: number; lat: number } {
  return cityCoordinates[city] || { long: 0, lat: 0 }; // Default to 0,0 if city not found
}
