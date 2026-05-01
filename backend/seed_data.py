# seed_data.py
from database import SessionLocal
import models

def seed():
    db = SessionLocal()
    
    # Dummy data ki list
    dummy_interactions = [
        models.Interaction(
            hcp_name="Dr. Test Verify",
            topic="Discussion on Prodo-X side effects",
            sentiment="Neutral",
            materials_shared="Safety Manual",
            notes="Doctor requested more clinical trial data."
        ),
        models.Interaction(
            hcp_name="Dr. Sharma",
            topic="New Heart Medication launch",
            sentiment="Positive",
            materials_shared="Product Brochure",
            notes="Very interested in the new dosage."
        ),
        models.Interaction(
            hcp_name="Dr. John Doe",
            topic="Quarterly review meeting",
            sentiment="Positive",
            materials_shared="Samples",
            notes="Follow up next month for order."
        )
    ]

    try:
        db.add_all(dummy_interactions)
        db.commit()
        print("✅ 3 Dummy entries successfully added to MySQL!")
    except Exception as e:
        print(f"❌ Error: {e}")
        db.rollback()
    finally:
        db.close()

if __name__ == "__main__":
    seed()