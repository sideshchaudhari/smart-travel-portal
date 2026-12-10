import os
from datetime import date, datetime
from decimal import Decimal
from functools import wraps

import click
from dotenv import load_dotenv
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, get_jwt_identity, jwt_required
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import func
from werkzeug.security import check_password_hash, generate_password_hash

load_dotenv()
db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(160), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False, default="customer")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(80), unique=True, nullable=False)

class Destination(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(140), nullable=False)
    country = db.Column(db.String(100), nullable=False, default="India")
    category_id = db.Column(db.Integer, db.ForeignKey("category.id"), nullable=True)
    description = db.Column(db.Text, nullable=False, default="")
    image_url = db.Column(db.String(1000), nullable=False, default="")
    price_from = db.Column(db.Numeric(10, 2), nullable=False, default=0)
    status = db.Column(db.String(20), nullable=False, default="Active")
    category = db.relationship("Category")

class TourPackage(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(160), nullable=False)
    destination_id = db.Column(db.Integer, db.ForeignKey("destination.id"), nullable=False)
    description = db.Column(db.Text, nullable=False, default="")
    duration = db.Column(db.String(60), nullable=False, default="")
    price = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.String(20), nullable=False, default="Available")
    destination = db.relationship("Destination")

class Favorite(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    destination_id = db.Column(db.Integer, db.ForeignKey("destination.id"), nullable=False)
    __table_args__ = (db.UniqueConstraint("user_id", "destination_id"),)

class Booking(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    booking_code = db.Column(db.String(24), unique=True, nullable=False, index=True)
    user_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    destination_id = db.Column(db.Integer, db.ForeignKey("destination.id"), nullable=True)
    package_id = db.Column(db.Integer, db.ForeignKey("tour_package.id"), nullable=True)
    travel_date = db.Column(db.Date, nullable=False)
    travellers = db.Column(db.Integer, nullable=False)
    total_amount = db.Column(db.Numeric(10, 2), nullable=False)
    status = db.Column(db.String(20), nullable=False, default="Pending")
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)
    customer = db.relationship("User")
    destination = db.relationship("Destination")
    package = db.relationship("TourPackage")

def user_json(user):
    return {"id": user.id, "name": user.name, "email": user.email, "role": user.role,
            "created_at": user.created_at.isoformat()}

def destination_json(item):
    return {"id": item.id, "name": item.name, "country": item.country,
            "category": item.category.name if item.category else None,
            "category_id": item.category_id, "description": item.description,
            "image_url": item.image_url, "price_from": float(item.price_from), "status": item.status}

def package_json(item):
    return {"id": item.id, "name": item.name, "destination_id": item.destination_id,
            "destination": item.destination.name if item.destination else None,
            "description": item.description, "duration": item.duration,
            "price": float(item.price), "status": item.status}

def booking_json(item):
    return {"id": item.id, "booking_code": item.booking_code, "user_id": item.user_id,
            "customer_name": item.customer.name, "customer_email": item.customer.email,
            "destination": item.destination.name if item.destination else None,
            "package": item.package.name if item.package else None,
            "travel_date": item.travel_date.isoformat(), "travellers": item.travellers,
            "total_amount": float(item.total_amount), "status": item.status,
            "created_at": item.created_at.isoformat()}

def create_app():
    app = Flask(__name__)
    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "development-only-change-me")
    app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "development-jwt-change-me")
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL", "mysql+pymysql://root:@127.0.0.1:3306/smart_travel_db")
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    db.init_app(app)
    JWTManager(app)
    CORS(app, resources={r"/api/*": {"origins": os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")}})

    def admin_required(fn):
        @wraps(fn)
        @jwt_required()
        def wrapped(*args, **kwargs):
            user = db.session.get(User, int(get_jwt_identity()))
            if not user or user.role != "admin":
                return jsonify({"error": "Administrator access required"}), 403
            return fn(*args, **kwargs)
        return wrapped

    @app.get("/api/health")
    def health():
        return jsonify({"status": "ok", "service": "Smart Travel API"})

    @app.post("/api/auth/register")
    def register():
        data = request.get_json(silent=True) or {}
        name, email, password = (str(data.get(k, "")).strip() for k in ("name", "email", "password"))
        if not name or not email or len(password) < 8:
            return jsonify({"error": "Name, valid email and password (at least 8 characters) are required"}), 400
        if User.query.filter(func.lower(User.email) == email.lower()).first():
            return jsonify({"error": "An account with this email already exists"}), 409
        # Public registration always creates a customer. Role is never accepted from the client.
        user = User(name=name, email=email.lower(), password_hash=generate_password_hash(password), role="customer")
        db.session.add(user)
        db.session.commit()
        token = create_access_token(identity=str(user.id))
        return jsonify({"user": user_json(user), "access_token": token}), 201

    @app.post("/api/auth/login")
    def login():
        data = request.get_json(silent=True) or {}
        email, password = str(data.get("email", "")).strip().lower(), str(data.get("password", ""))
        user = User.query.filter_by(email=email).first()
        if not user or not check_password_hash(user.password_hash, password):
            return jsonify({"error": "Invalid email or password"}), 401
        return jsonify({"user": user_json(user), "access_token": create_access_token(identity=str(user.id))})

    @app.get("/api/auth/me")
    @jwt_required()
    def me():
        user = db.session.get(User, int(get_jwt_identity()))
        if not user:
            return jsonify({"error": "Account not found"}), 404
        return jsonify({"user": user_json(user)})

    @app.get("/api/destinations")
    def destinations():
        query = Destination.query.filter_by(status="Active")
        search = request.args.get("search", "").strip()
        category = request.args.get("category", "").strip()
        if search:
            query = query.filter(Destination.name.ilike(f"%{search}%"))
        if category:
            query = query.join(Category).filter(Category.name == category)
        return jsonify([destination_json(x) for x in query.order_by(Destination.name).all()])

    @app.get("/api/destinations/<int:item_id>")
    def destination_detail(item_id):
        item = db.session.get(Destination, item_id)
        if not item or item.status != "Active":
            return jsonify({"error": "Destination not found"}), 404
        return jsonify(destination_json(item))

    @app.get("/api/packages")
    def packages():
        return jsonify([package_json(x) for x in TourPackage.query.filter_by(status="Available").all()])

    @app.get("/api/categories")
    def categories():
        return jsonify([{"id": x.id, "name": x.name} for x in Category.query.order_by(Category.name).all()])

    @app.get("/api/favorites")
    @jwt_required()
    def favorites():
        uid = int(get_jwt_identity())
        rows = Favorite.query.filter_by(user_id=uid).all()
        return jsonify([destination_json(db.session.get(Destination, x.destination_id))
                        for x in rows if db.session.get(Destination, x.destination_id)])

    @app.post("/api/favorites/<int:destination_id>")
    @jwt_required()
    def add_favorite(destination_id):
        uid = int(get_jwt_identity())
        if not db.session.get(Destination, destination_id):
            return jsonify({"error": "Destination not found"}), 404
        row = Favorite.query.filter_by(user_id=uid, destination_id=destination_id).first()
        if not row:
            db.session.add(Favorite(user_id=uid, destination_id=destination_id))
            db.session.commit()
        return jsonify({"message": "Added to favourites"}), 201

    @app.delete("/api/favorites/<int:destination_id>")
    @jwt_required()
    def remove_favorite(destination_id):
        uid = int(get_jwt_identity())
        row = Favorite.query.filter_by(user_id=uid, destination_id=destination_id).first()
        if row:
            db.session.delete(row)
            db.session.commit()
        return jsonify({"message": "Removed from favourites"})

    @app.post("/api/bookings")
    @jwt_required()
    def create_booking():
        data = request.get_json(silent=True) or {}
        try:
            travel_date = date.fromisoformat(str(data.get("travel_date", "")))
            travellers = int(data.get("travellers", 0))
        except (ValueError, TypeError):
            return jsonify({"error": "Enter a valid travel date and traveller count"}), 400
        if travel_date <= date.today() or not 1 <= travellers <= 20:
            return jsonify({"error": "Travel date must be in the future and travellers must be 1–20"}), 400
        destination = db.session.get(Destination, data.get("destination_id")) if data.get("destination_id") else None
        package = db.session.get(TourPackage, data.get("package_id")) if data.get("package_id") else None
        if bool(destination) == bool(package):
            return jsonify({"error": "Choose exactly one destination or package"}), 400
        if destination and destination.status != "Active":
            return jsonify({"error": "Destination is unavailable"}), 400
        if package and package.status != "Available":
            return jsonify({"error": "Package is unavailable"}), 400
        unit_price = Decimal(package.price if package else destination.price_from)
        if unit_price <= 0:
            return jsonify({"error": "This item is not bookable yet; ask the administrator to set a price"}), 400
        import secrets
        booking = Booking(booking_code="ST" + secrets.token_hex(5).upper(),
            user_id=int(get_jwt_identity()), destination_id=destination.id if destination else None,
            package_id=package.id if package else None, travel_date=travel_date,
            travellers=travellers, total_amount=unit_price * travellers)
        db.session.add(booking)
        db.session.commit()
        return jsonify({"booking": booking_json(booking)}), 201

    @app.get("/api/bookings/mine")
    @jwt_required()
    def my_bookings():
        rows = Booking.query.filter_by(user_id=int(get_jwt_identity())).order_by(Booking.created_at.desc()).all()
        return jsonify([booking_json(x) for x in rows])

    @app.patch("/api/bookings/<int:booking_id>/cancel")
    @jwt_required()
    def cancel_booking(booking_id):
        booking = db.session.get(Booking, booking_id)
        if not booking or booking.user_id != int(get_jwt_identity()):
            return jsonify({"error": "Booking not found"}), 404
        if booking.status not in ("Pending", "Confirmed"):
            return jsonify({"error": "This booking can no longer be cancelled"}), 409
        if booking.travel_date <= date.today():
            return jsonify({"error": "Past or same-day bookings cannot be cancelled here"}), 409
        booking.status = "Cancelled"
        db.session.commit()
        return jsonify({"booking": booking_json(booking)})

    @app.get("/api/admin/overview")
    @admin_required
    def admin_overview():
        return jsonify({"users": User.query.filter_by(role="customer").count(),
            "destinations": Destination.query.count(), "packages": TourPackage.query.count(),
            "bookings": Booking.query.count(),
            "revenue": float(db.session.query(func.coalesce(func.sum(Booking.total_amount), 0))
                             .filter(Booking.status == "Confirmed").scalar())})

    @app.get("/api/admin/destinations")
    @admin_required
    def admin_destinations():
        return jsonify([destination_json(x) for x in Destination.query.order_by(Destination.id.desc()).all()])

    @app.get("/api/admin/packages")
    @admin_required
    def admin_packages():
        return jsonify([package_json(x) for x in TourPackage.query.order_by(TourPackage.id.desc()).all()])

    @app.get("/api/admin/users")
    @admin_required
    def admin_users():
        return jsonify([user_json(x) for x in User.query.order_by(User.created_at.desc()).all()])

    @app.get("/api/admin/bookings")
    @admin_required
    def admin_bookings():
        return jsonify([booking_json(x) for x in Booking.query.order_by(Booking.created_at.desc()).all()])

    @app.patch("/api/admin/bookings/<int:booking_id>")
    @admin_required
    def admin_update_booking(booking_id):
        booking = db.session.get(Booking, booking_id)
        if not booking:
            return jsonify({"error": "Booking not found"}), 404
        status = (request.get_json(silent=True) or {}).get("status")
        if status not in ("Pending", "Confirmed", "Rejected", "Cancelled", "Completed"):
            return jsonify({"error": "Invalid booking status"}), 400
        booking.status = status
        db.session.commit()
        return jsonify({"booking": booking_json(booking)})

    @app.post("/api/admin/destinations")
    @admin_required
    def admin_create_destination():
        data = request.get_json(silent=True) or {}
        name = str(data.get("name", "")).strip()
        if not name:
            return jsonify({"error": "Destination name is required"}), 400
        item = Destination(name=name, country=str(data.get("country", "India")),
            category_id=data.get("category_id"), description=str(data.get("description", "")),
            image_url=str(data.get("image_url", "")), price_from=Decimal(str(data.get("price_from", 0))),
            status=str(data.get("status", "Active")))
        db.session.add(item); db.session.commit()
        return jsonify(destination_json(item)), 201

    @app.patch("/api/admin/destinations/<int:item_id>")
    @admin_required
    def admin_edit_destination(item_id):
        item = db.session.get(Destination, item_id)
        if not item: return jsonify({"error": "Destination not found"}), 404
        data = request.get_json(silent=True) or {}
        for key in ("name", "country", "description", "image_url", "status", "category_id", "price_from"):
            if key in data: setattr(item, key, data[key])
        db.session.commit()
        return jsonify(destination_json(item))

    @app.delete("/api/admin/destinations/<int:item_id>")
    @admin_required
    def admin_delete_destination(item_id):
        item = db.session.get(Destination, item_id)
        if not item: return jsonify({"error": "Destination not found"}), 404
        if Booking.query.filter_by(destination_id=item_id).first() or TourPackage.query.filter_by(destination_id=item_id).first():
            item.status = "Inactive"
        else:
            Favorite.query.filter_by(destination_id=item_id).delete()
            db.session.delete(item)
        db.session.commit()
        return jsonify({"message": "Destination removed or archived"})

    @app.post("/api/admin/packages")
    @admin_required
    def admin_create_package():
        data = request.get_json(silent=True) or {}
        try: price = Decimal(str(data.get("price", "")))
        except Exception: return jsonify({"error": "A valid package price is required"}), 400
        if not data.get("name") or not data.get("destination_id") or price <= 0:
            return jsonify({"error": "Name, destination and positive price are required"}), 400
        item = TourPackage(name=data["name"], destination_id=data["destination_id"],
            description=str(data.get("description", "")), duration=str(data.get("duration", "")), price=price)
        db.session.add(item); db.session.commit()
        return jsonify(package_json(item)), 201

    @app.patch("/api/admin/packages/<int:item_id>")
    @admin_required
    def admin_edit_package(item_id):
        item = db.session.get(TourPackage, item_id)
        if not item: return jsonify({"error": "Package not found"}), 404
        data = request.get_json(silent=True) or {}
        for key in ("name", "destination_id", "description", "duration", "status"):
            if key in data: setattr(item, key, data[key])
        if "price" in data: item.price = Decimal(str(data["price"]))
        db.session.commit()
        return jsonify(package_json(item))

    @app.delete("/api/admin/packages/<int:item_id>")
    @admin_required
    def admin_delete_package(item_id):
        item = db.session.get(TourPackage, item_id)
        if not item: return jsonify({"error": "Package not found"}), 404
        if Booking.query.filter_by(package_id=item_id).first(): item.status = "Unavailable"
        else: db.session.delete(item)
        db.session.commit()
        return jsonify({"message": "Package removed or archived"})

    @app.post("/api/admin/categories")
    @admin_required
    def admin_create_category():
        name = str((request.get_json(silent=True) or {}).get("name", "")).strip()
        if not name: return jsonify({"error": "Category name is required"}), 400
        if Category.query.filter(func.lower(Category.name) == name.lower()).first():
            return jsonify({"error": "Category already exists"}), 409
        item = Category(name=name); db.session.add(item); db.session.commit()
        return jsonify({"id": item.id, "name": item.name}), 201

    @app.cli.command("init-db")
    def init_db():
        """Create tables and starter categories."""
        db.create_all()
        for name in ("Beach", "Mountain", "Heritage", "Nature", "Adventure"):
            if not Category.query.filter_by(name=name).first(): db.session.add(Category(name=name))
        db.session.commit()
        click.echo("Database tables and starter categories are ready.")

 
    @app.cli.command("seed-demo")
    def seed_demo():
        """Insert the original portal's starter destinations and packages if the tables are empty."""
        if Destination.query.count() == 0:
            starter = [
                ("Goa", "India", "Beach", "Goa is famous for its beautiful beaches, nightlife and Portuguese architecture.", "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2", 12000),
                ("Manali", "India", "Mountain", "Manali is a beautiful hill station known for snow-covered mountains and adventure.", "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23", 15000),
                ("Jaipur", "India", "Heritage", "Jaipur is known as the Pink City and is famous for royal palaces and forts.", "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a", 9000),
            ]
            for name, country, category_name, description, image_url, price in starter:
                category = Category.query.filter_by(name=category_name).first()
                db.session.add(Destination(name=name, country=country, category=category,
                    description=description, image_url=image_url, price_from=price))
            db.session.commit()
        if TourPackage.query.count() == 0:
            destinations_by_name = {d.name: d for d in Destination.query.all()}
            for name, place, description, duration, price in [
                ("Goa Holiday Package", "Goa", "Enjoy beaches and beautiful sunsets in Goa.", "4 Days", 9999),
                ("Manali Adventure Package", "Manali", "Explore mountains and adventure activities.", "5 Days", 14999),
                ("Jaipur Heritage Package", "Jaipur", "Explore forts, palaces and historical places.", "3 Days", 7999),
            ]:
                if place in destinations_by_name:
                    db.session.add(TourPackage(name=name, destination=destinations_by_name[place],
                        description=description, duration=duration, price=price))
            db.session.commit()
        click.echo("Starter destinations and packages are ready.")

    @app.cli.command("create-admin")
    @click.option("--name", prompt=True)
    @click.option("--email", prompt=True)
    @click.password_option()
    def create_admin(name, email, password):
        """Create an administrator; public registration cannot grant admin access."""
        email = email.strip().lower()
        if User.query.filter_by(email=email).first():
            raise click.ClickException("An account with this email already exists.")
        user = User(name=name.strip(), email=email, password_hash=generate_password_hash(password), role="admin")
        db.session.add(user); db.session.commit()
        click.echo(f"Administrator {email} created.")

    return app

app = create_app()
