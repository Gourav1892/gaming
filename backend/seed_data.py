import asyncio
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
import os
from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

async def seed_data():
    await db.users.delete_many({})
    await db.products.delete_many({})
    
    admin_password = pwd_context.hash("admin123")
    user_password = pwd_context.hash("user123")
    
    admin_user = {
        "id": "admin-001",
        "email": "admin@consolehub.com",
        "password": admin_password,
        "name": "Admin User",
        "phone": "9876543210",
        "is_admin": True,
        "created_at": "2025-01-01T00:00:00Z"
    }
    
    normal_user = {
        "id": "user-001",
        "email": "user@example.com",
        "password": user_password,
        "name": "John Gamer",
        "phone": "9876543211",
        "is_admin": False,
        "created_at": "2025-01-01T00:00:00Z"
    }
    
    await db.users.insert_many([admin_user, normal_user])
    
    products = [
        {
            "id": "prod-001",
            "name": "PlayStation 5 Console",
            "description": "Experience lightning-fast loading with an ultra-high speed SSD, deeper immersion with support for haptic feedback, adaptive triggers and 3D Audio, and an all-new generation of incredible PlayStation games.",
            "price": 49990.00,
            "category": "consoles",
            "platform": "PlayStation 5",
            "genre": None,
            "image": "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800",
            "stock": 15,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-002",
            "name": "Xbox Series X Console",
            "description": "The fastest, most powerful Xbox ever. Experience next-gen speed and performance with the Xbox Velocity Architecture, powered by a custom SSD.",
            "price": 49990.00,
            "category": "consoles",
            "platform": "Xbox Series X",
            "genre": None,
            "image": "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800",
            "stock": 12,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-003",
            "name": "Nintendo Switch OLED",
            "description": "Meet the newest member of the Nintendo Switch family with a vibrant 7-inch OLED screen, a wide adjustable stand, and enhanced audio.",
            "price": 34990.00,
            "category": "consoles",
            "platform": "Nintendo Switch",
            "genre": None,
            "image": "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=800",
            "stock": 20,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-004",
            "name": "Spider-Man 2 PS5",
            "description": "The incredible power of the symbiote forces Peter Parker and Miles Morales into a desperate fight as they balance their lives, friendships, and their duty to protect.",
            "price": 4999.00,
            "category": "games",
            "platform": "PlayStation 5",
            "genre": "Action",
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
            "stock": 50,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-005",
            "name": "Elden Ring",
            "description": "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
            "price": 3999.00,
            "category": "games",
            "platform": "PlayStation 5",
            "genre": "RPG",
            "image": "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800",
            "stock": 30,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-006",
            "name": "God of War Ragnarök",
            "description": "Kratos and Atreus embark on a mythic journey for answers before Ragnarök arrives in this stunning action-adventure game.",
            "price": 4499.00,
            "category": "games",
            "platform": "PlayStation 5",
            "genre": "Action",
            "image": "https://images.unsplash.com/photo-1580234797602-22cfc45c6e50?w=800",
            "stock": 25,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-007",
            "name": "FIFA 24",
            "description": "Feel closer to the game with three cutting-edge technologies powering unparalleled realism in every match.",
            "price": 3999.00,
            "category": "games",
            "platform": "Xbox Series X",
            "genre": "Sports",
            "image": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800",
            "stock": 40,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-008",
            "name": "The Legend of Zelda: Tears of the Kingdom",
            "description": "An epic adventure across the land and skies of Hyrule awaits in The Legend of Zelda: Tears of the Kingdom.",
            "price": 4999.00,
            "category": "games",
            "platform": "Nintendo Switch",
            "genre": "Adventure",
            "image": "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800",
            "stock": 35,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-009",
            "name": "DualSense Wireless Controller",
            "description": "The DualSense wireless controller for PS5 offers immersive haptic feedback, dynamic adaptive triggers and a built-in microphone.",
            "price": 5990.00,
            "category": "accessories",
            "platform": "PlayStation 5",
            "genre": None,
            "image": "https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=800",
            "stock": 100,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-010",
            "name": "Xbox Wireless Headset",
            "description": "Surround yourself with spatial sound technologies including Windows Sonic, Dolby Atmos, and DTS Headphone:X.",
            "price": 8990.00,
            "category": "accessories",
            "platform": "Xbox Series X",
            "genre": None,
            "image": "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800",
            "stock": 60,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-011",
            "name": "Cyberpunk 2077 (Pre-Owned)",
            "description": "An open-world, action-adventure story set in Night City. Pre-owned in excellent condition.",
            "price": 1999.00,
            "category": "games",
            "platform": "PlayStation 5",
            "genre": "RPG",
            "image": "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800",
            "stock": 8,
            "is_preowned": True,
            "condition": "Like New",
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        },
        {
            "id": "prod-012",
            "name": "Call of Duty: Modern Warfare III",
            "description": "The direct sequel to the record-breaking Modern Warfare II. Experience the ultimate thrill of battle.",
            "price": 4999.00,
            "category": "games",
            "platform": "PlayStation 5",
            "genre": "Action",
            "image": "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800",
            "stock": 45,
            "is_preowned": False,
            "condition": None,
            "trailer_url": None,
            "created_at": "2025-01-01T00:00:00Z"
        }
    ]
    
    await db.products.insert_many(products)
    
    print("✅ Database seeded successfully!")
    print("📧 Admin credentials: admin@consolehub.com / admin123")
    print("📧 User credentials: user@example.com / user123")

if __name__ == "__main__":
    asyncio.run(seed_data())
