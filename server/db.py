from datetime import datetime, timedelta
import random

# Sample database for 911 calls
calls_db = {}


def generate_sample_data():
    sample_data = [
        # Featured emergency for demo
        {
            "id": "demo_incident",
            "time": datetime.now().isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {"role": "user", "content": "My neighbor's house is on fire! I can see flames coming from the windows!"},
                {"role": "assistant", "content": "I understand there's a fire. What is the address?"},
                {"role": "user", "content": "15 Gandhi Road, T Nagar, it's the yellow house on the corner!"},
                {"role": "assistant", "content": "Is anyone inside the house?"},
                {"role": "user", "content": "I think the family is still inside! There's a car in the driveway! Please hurry!"},
            ],
            "emotions": [
                {"emotion": "fear", "intensity": 0.92},
                {"emotion": "panic", "intensity": 0.87},
                {"emotion": "urgency", "intensity": 0.95},
            ],
            "phone": "98765-43210",
            "recommendation": "Dispatch fire truck immediately. Possible rescue needed. Alert ambulance on standby.",
            "severity": "CRITICAL",
            "type": "fire",
            "name": "Concerned Neighbor",
            "title": "🔥 House Fire - Occupants Trapped",
            "summary": "Neighbor reports visible flames at 15 Gandhi Road, T Nagar. Family may be inside. Immediate fire response required.",
            "location_name": "15 Gandhi Road, T Nagar, Chennai",
            "location_coords": {"lat": 13.0418, "lng": 80.2341},
        },
        {
            "id": "1",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {"role": "user", "content": "There's a fire in my apartment building!"},
                {
                    "role": "assistant",
                    "content": "I understand there's a fire. What's your location?",
                },
                {"role": "user", "content": "42 Anna Salai, Flat 3B, Triplicane"},
            ],
            "emotions": [
                {"emotion": "fear", "intensity": 0.8},
                {"emotion": "stress", "intensity": 0.9},
                {"emotion": "urgency", "intensity": 0.95},
            ],
            "phone": "94441-12345",
            "recommendation": "Evacuate immediately. Do not use elevators.",
            "severity": "MODERATE",
            "type": "fire",
            "name": "Rajesh Kumar",
            "title": "Apartment Fire on Anna Salai",
            "summary": "Caller reported a fire in their apartment building. Immediate evacuation required.",
            "location_name": "42 Anna Salai, Flat 3B, Triplicane, Chennai",
            "location_coords": {"lat": 13.0569, "lng": 80.2707},
        },
        {
            "id": "2",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {
                    "role": "user",
                    "content": "I think my neighbor is having a heart attack!",
                },
                {
                    "role": "assistant",
                    "content": "I understand it's a medical emergency. What's the address?",
                },
                {"role": "user", "content": "78 Besant Nagar 2nd Main Road, House 12"},
            ],
            "emotions": [
                {"emotion": "panic", "intensity": 0.9},
                {"emotion": "concern", "intensity": 0.95},
                {"emotion": "helplessness", "intensity": 0.7},
            ],
            "phone": "98765-11111",
            "recommendation": "Begin CPR if trained. Keep the patient still and calm.",
            "severity": "CRITICAL",
            "type": "hospital",
            "name": "Priya Sharma",
            "title": "Suspected Heart Attack in Besant Nagar",
            "summary": "Caller reported a suspected heart attack for their neighbor. Immediate medical assistance required.",
            "location_name": "78 Besant Nagar 2nd Main Road, Chennai",
            "location_coords": {"lat": 13.0002, "lng": 80.2668},
        },
        {
            "id": "3",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {
                    "role": "user",
                    "content": "There's a break-in happening at the store across the street!",
                },
                {
                    "role": "assistant",
                    "content": "I understand there's a break-in. Can you give me the store's address?",
                },
                {
                    "role": "user",
                    "content": "Ranganathan Street, it's the jewelry store near bus stand",
                },
            ],
            "emotions": [
                {"emotion": "fear", "intensity": 0.7},
                {"emotion": "alertness", "intensity": 0.8},
                {"emotion": "anxiety", "intensity": 0.6},
            ],
            "phone": "94442-22222",
            "recommendation": "Do not approach or confront the suspects. Stay in a safe location.",
            "severity": "MODERATE",
            "type": "police",
            "name": "Arun Prakash",
            "title": "Break-in at Jewelry Store on Ranganathan Street",
            "summary": "Caller reported an ongoing break-in at a jewelry store. Police assistance required immediately.",
            "location_name": "Ranganathan Street, T Nagar, Chennai",
            "location_coords": {"lat": 13.0400, "lng": 80.2300},
        },
        {
            "id": "4",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {
                    "role": "user",
                    "content": "There's been a car accident on the highway!",
                },
                {
                    "role": "assistant",
                    "content": "I understand there's been a car accident. Can you tell me which highway and the nearest landmark?",
                },
                {
                    "role": "user",
                    "content": "It's on ECR, near Kovalam Beach junction. Multiple cars involved.",
                },
            ],
            "emotions": [
                {"emotion": "shock", "intensity": 0.8},
                {"emotion": "concern", "intensity": 0.9},
                {"emotion": "distress", "intensity": 0.7},
            ],
            "phone": "94443-33333",
            "recommendation": "Do not move injured persons unless in immediate danger. Turn on hazard lights and stay clear of traffic.",
            "severity": "MODERATE",
            "type": "hospital",
            "name": "Kavitha Rajan",
            "title": "Multi-car Accident on ECR",
            "summary": "Caller reported a multi-car accident on ECR near Kovalam. Emergency services dispatched for potential injuries.",
            "location_name": "ECR, Kovalam Beach Junction, Chennai",
            "location_coords": {"lat": 12.7895, "lng": 80.2523},
        },
        {
            "id": "5",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {"role": "user", "content": "I smell gas in my house!"},
                {
                    "role": "assistant",
                    "content": "I understand you smell gas. What's your address?",
                },
                {"role": "user", "content": "25 Velachery Main Road, near Phoenix Mall"},
            ],
            "emotions": [
                {"emotion": "worry", "intensity": 0.7},
                {"emotion": "uncertainty", "intensity": 0.6},
                {"emotion": "alertness", "intensity": 0.8},
            ],
            "phone": "94444-44444",
            "recommendation": "Evacuate immediately. Do not turn on/off any electrical devices or create sparks.",
            "severity": "MODERATE",
            "type": "fire",
            "name": "Suresh Babu",
            "title": "Gas Leak Reported in Velachery",
            "summary": "Caller reported smelling gas in their house. Evacuation and fire department response required.",
            "location_name": "25 Velachery Main Road, Chennai",
            "location_coords": {"lat": 12.9792, "lng": 80.2181},
        },
        {
            "id": "6",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {
                    "role": "user",
                    "content": "There's a suspicious person lurking around the school!",
                },
                {
                    "role": "assistant",
                    "content": "I understand your concern. Can you tell me which school and where exactly you see this person?",
                },
                {
                    "role": "user",
                    "content": "It's at DAV School Adyar, near the playground on the east side.",
                },
            ],
            "emotions": [
                {"emotion": "suspicion", "intensity": 0.8},
                {"emotion": "concern", "intensity": 0.9},
                {"emotion": "unease", "intensity": 0.7},
            ],
            "phone": "94445-55555",
            "recommendation": "Do not approach the individual. Keep observing from a safe distance if possible.",
            "severity": "MODERATE",
            "type": "police",
            "name": "Lakshmi Narayanan",
            "title": "Suspicious Person Near DAV School Adyar",
            "summary": "Caller reported a suspicious person near a school playground. Police dispatched to investigate.",
            "location_name": "DAV School, Adyar, Chennai",
            "location_coords": {"lat": 13.0067, "lng": 80.2544},
        },
        {
            "id": "7",
            "time": (
                datetime.now() - timedelta(minutes=random.randint(0, 120))
            ).isoformat(),
            "transcript": [
                {"role": "assistant", "content": "108, what's your emergency?"},
                {"role": "user", "content": "My child is choking on food!"},
                {
                    "role": "assistant",
                    "content": "I understand your child is choking. What's your location?",
                },
                {"role": "user", "content": "88 OMR Thoraipakkam, Oceanic Apartments, we're in the kitchen!"},
            ],
            "emotions": [
                {"emotion": "panic", "intensity": 0.95},
                {"emotion": "fear", "intensity": 0.9},
                {"emotion": "desperation", "intensity": 0.85},
            ],
            "phone": "94446-66666",
            "recommendation": "Perform the Heimlich maneuver if the child is over 1 year old. For infants, use back blows and chest thrusts.",
            "severity": "CRITICAL",
            "type": "hospital",
            "name": "Deepa Venkatesh",
            "title": "Child Choking Emergency in OMR",
            "summary": "Caller reported their child choking on food. Immediate medical assistance and guidance provided.",
            "location_name": "88 OMR Thoraipakkam, Oceanic Apartments, Chennai",
            "location_coords": {"lat": 12.9355, "lng": 80.2295},
        },
    ]

    for call in sample_data:
        calls_db[call["id"]] = call


# Generate sample data
generate_sample_data()


def get_all_calls():
    """
    Accessor function to get all calls in the database.
    """
    return calls_db


def get_call(call_id):
    """
    Accessor function to get a specific call by its ID.
    """
    return calls_db.get(call_id, {})


def update_call(call_id, updated_data):
    """
    Modification function to update or insert a specific call's data.
    """
    if call_id in calls_db:
        calls_db[call_id].update(updated_data)
    else:
        calls_db[call_id] = updated_data
    return True


def delete_call(call_id):
    """
    Function to delete a call from the database.
    """
    if call_id in calls_db:
        del calls_db[call_id]
        return True
    return False
