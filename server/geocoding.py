import googlemaps
from datetime import datetime
import os
import requests
import base64

# Handle missing API key gracefully
GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY", "")
gmaps = None
if GOOGLE_API_KEY:
    try:
        gmaps = googlemaps.Client(key=GOOGLE_API_KEY)
    except Exception as e:
        print(f"Warning: Could not initialize Google Maps client: {e}")


def geocode(address: str):
    if gmaps:
        return gmaps.geocode(address)
    # Return mock data when API key is not available
    return [{"geometry": {"location": {"lat": 37.7749, "lng": -122.4194}}}]


def street_view(lat, lon):
    if not GOOGLE_API_KEY:
        # Return a placeholder base64 image when API key is not available
        return ""
    url = f"https://maps.googleapis.com/maps/api/streetview?size=700x400&location={lat},{lon}&key={GOOGLE_API_KEY}"
    img = requests.get(url)
    return base64.b64encode(img.content).decode("utf-8")
